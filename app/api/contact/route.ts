import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site-config";

// Simple in-memory rate limiter (5 requests / 10 min per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Trop de demandes envoyées récemment. Veuillez patienter quelques minutes avant de réessayer.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          ok: false,
          message: "Requête invalide. Merci de vérifier les champs du formulaire.",
        },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          message: "Veuillez corriger les champs signalés dans le formulaire.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, category, device, message, website } = parsed.data;

    // Silent drop if honeypot is filled (bot)
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Message transmis avec succès ! Réponse sous 24h ouvrées.",
      });
    }

    const targetEmail =
      process.env.CONTACT_EMAIL?.trim() || siteConfig.contact.email;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "KIRA LAB <onboarding@resend.dev>";
    const resendKey = process.env.RESEND_API_KEY?.trim();

    const safeDeviceLabel = device || "Non précisé";
    const subject = `[KIRA LAB - ${category}] ${safeDeviceLabel}`;

    const textBody = [
      `Nouvelle demande de contact — ${siteConfig.brand.name}`,
      `--------------------------------------------------`,
      `Nom / Pseudo : ${name}`,
      `E-mail       : ${email}`,
      `Catégorie    : ${category}`,
      `Appareil     : ${safeDeviceLabel}`,
      ``,
      `Message :`,
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color:#0F172A; background:#E0F4FF; padding:24px;">
        <div style="max-width:600px; margin:0 auto; background:#F5FAFF; border:2px solid #1E40AF; border-radius:12px; overflow:hidden;">
          <div style="background:linear-gradient(180deg,#3B82F6,#1E40AF); color:#FFFFFF; padding:14px 20px; font-weight:700;">
            KIRA LAB — Nouvelle demande (${escapeHtml(category)})
          </div>
          <div style="padding:20px; line-height:1.6;">
            <p style="margin:0 0 8px;"><strong>Nom / Pseudo :</strong> ${escapeHtml(name)}</p>
            <p style="margin:0 0 8px;"><strong>E-mail :</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <p style="margin:0 0 8px;"><strong>Catégorie :</strong> ${escapeHtml(category)}</p>
            <p style="margin:0 0 16px;"><strong>Appareil / Modèle :</strong> ${escapeHtml(safeDeviceLabel)}</p>
            <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; padding:14px; white-space:pre-wrap;">${escapeHtml(message)}</div>
          </div>
        </div>
      </div>
    `;

    // Preview mode when RESEND_API_KEY is missing or still placeholder
    if (!resendKey || resendKey.includes("votre_cle_resend")) {
      console.info("[KIRA LAB /api/contact — PREVIEW MODE]", {
        to: targetEmail,
        subject,
        replyTo: email,
        name,
        category,
        device: safeDeviceLabel,
      });

      return NextResponse.json({
        ok: true,
        mode: "preview",
        message:
          "Message transmis avec succès ! Réponse sous 24h ouvrées.",
      });
    }

    const resend = new Resend(resendKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [targetEmail],
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    if (error) {
      console.error("[KIRA LAB /api/contact — Resend error]", error);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Le service d'envoi d'e-mail a rencontré une erreur. Merci de réessayer ou d'écrire directement à " +
            targetEmail,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "sent",
      message: "Message transmis avec succès ! Réponse sous 24h ouvrées.",
    });
  } catch (err) {
    console.error("[KIRA LAB /api/contact — Unexpected error]", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Erreur interne lors du traitement de votre demande. Veuillez réessayer.",
      },
      { status: 500 }
    );
  }
}
