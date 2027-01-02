"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  CONTACT_CATEGORIES,
  contactSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { type ContactCategory } from "@/lib/site-config";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { GlossButton } from "@/components/ui/GlossButton";

interface ContactFormProps {
  defaultCategory?: ContactCategory;
  idPrefix?: string;
  onSuccess?: () => void;
}

type ApiResponse = {
  ok: boolean;
  message?: string;
  mode?: "sent" | "preview";
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
};

export function ContactForm({
  defaultCategory = "Micro-soudure",
  idPrefix = "inline",
  onSuccess,
}: ContactFormProps) {
  const {
    playSound,
    setContactFormFocused,
    setContactFocusedField,
    emitWindowEvent,
  } = useOS();
  const { content: siteConfig } = useSiteContent();
  const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    category: defaultCategory,
    device: "",
    message: "",
    rgpdAccepted: false,
    website: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
    mode?: "sent" | "preview" | "mailto";
    mailtoUrl?: string;
  }>({ type: "idle" });

  useEffect(() => {
    setValues((prev) => ({ ...prev, category: defaultCategory }));
  }, [defaultCategory]);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type === "error") {
      setStatus({ type: "idle" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatus({ type: "idle" });

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      playSound("error");
      return;
    }

    // Static hosting fallback (GitHub Pages): open pre-filled mailto link
    if (isStaticExport) {
      const { name, email, category, device, message } = parsed.data;
      const subject = `[KIRA LAB - ${category}] ${device || "Demande de devis"}`;
      const body = [
        `Bonjour ${siteConfig.brand.name},`,
        "",
        `Nom / Pseudo : ${name}`,
        `E-mail : ${email}`,
        `Catégorie : ${category}`,
        `Appareil / Modèle : ${device || "Non précisé"}`,
        "",
        "Description :",
        message,
      ].join("\n");
      const mailtoUrl = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      try {
        window.location.href = mailtoUrl;
      } catch {
        // User can click the fallback button below
      }

      setStatus({
        type: "success",
        mode: "mailto",
        mailtoUrl,
        message:
          "Votre demande est prête ! Cliquez ci-dessous si votre messagerie ne s'est pas ouverte automatiquement.",
      });
      emitWindowEvent({ type: "contact_submit_success", detail: category });
      playSound("success");
      onSuccess?.();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as ApiResponse;

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setStatus({
          type: "error",
          message:
            data.message ||
            "Une erreur est survenue lors de l'envoi. Veuillez réessayer.",
        });
        playSound("error");
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Message transmis avec succès ! Réponse sous 24h ouvrées.",
        mode: data.mode,
      });
      emitWindowEvent({
        type: "contact_submit_success",
        detail: parsed.data.category,
      });
      playSound("success");
      setValues({
        name: "",
        email: "",
        category: defaultCategory,
        device: "",
        message: "",
        rgpdAccepted: false,
        website: "",
      });
      onSuccess?.();
    } catch {
      setStatus({
        type: "error",
        message:
          "Impossible de contacter le serveur pour le moment. Vérifiez votre connexion et réessayez.",
      });
      playSound("error");
    } finally {
      setSubmitting(false);
    }
  };

  if (status.type === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border-2 border-[#16A34A] bg-gradient-to-b from-[#DCFCE7] to-[#F0FDF4] p-5 text-center shadow-[inset_0_1px_0_white]"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#15803D] bg-white text-[#16A34A] shadow-sm">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-3 text-lg font-extrabold text-[#14532D]">
          Message transmis avec succès !
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]">
          {status.message}
        </p>
        {status.mode === "preview" && (
          <p className="mt-2 rounded-lg border border-[#0284C7]/35 bg-[#E0F2FE] px-3 py-2 font-mono text-[11px] text-[#0C4A6E]">
            Mode aperçu local : ajoutez votre clé RESEND_API_KEY dans{" "}
            <code>.env.local</code> pour activer l&apos;envoi réel par e-mail.
          </p>
        )}
        {status.mode === "mailto" && status.mailtoUrl && (
          <div className="mt-3">
            <GlossButton variant="blue" size="sm" href={status.mailtoUrl}>
              Ouvrir mon application e-mail
            </GlossButton>
          </div>
        )}
        <div className="mt-4">
          <GlossButton
            variant="mint"
            size="sm"
            onClick={() => setStatus({ type: "idle" })}
          >
            Envoyer une autre demande
          </GlossButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => setContactFormFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setContactFormFocused(false);
          setContactFocusedField(null);
        }
      }}
      noValidate
      className="space-y-4"
    >
      {/* Honeypot anti-spam caché */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Ne pas remplir</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {status.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border-2 border-[#E11D48] bg-[#FFF1F2] p-3 text-xs font-semibold text-[#881337]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{status.message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1 block text-xs font-bold text-[#0F172A]"
          >
            Nom ou Pseudo <span className="text-[#DB2777]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            placeholder="Ex : Alex"
            value={values.name}
            onFocus={() => setContactFocusedField("name")}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)] transition-colors placeholder:text-[#94A3B8] focus:border-[#0077FF] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-semibold text-[#BE123C]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="mb-1 block text-xs font-bold text-[#0F172A]"
          >
            Adresse e-mail <span className="text-[#DB2777]">*</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            placeholder="vous@exemple.fr"
            value={values.email}
            onFocus={() => setContactFocusedField("email")}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)] transition-colors placeholder:text-[#94A3B8] focus:border-[#0077FF] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-semibold text-[#BE123C]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-category`}
            className="mb-1 block text-xs font-bold text-[#0F172A]"
          >
            Catégorie de prestation
          </label>
          <select
            id={`${idPrefix}-category`}
            value={values.category}
            onFocus={() => setContactFocusedField("category")}
            onChange={(e) =>
              updateField("category", e.target.value as ContactCategory)
            }
            className="w-full cursor-pointer rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)] transition-colors focus:border-[#0077FF] focus:outline-none"
          >
            {CONTACT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-device`}
            className="mb-1 block text-xs font-bold text-[#0F172A]"
          >
            Appareil &amp; Modèle
          </label>
          <input
            id={`${idPrefix}-device`}
            type="text"
            placeholder="Ex : PS5, Game Boy Advance, iPhone 14..."
            value={values.device}
            onFocus={() => setContactFocusedField("device")}
            onChange={(e) => updateField("device", e.target.value)}
            className="w-full rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)] transition-colors placeholder:text-[#94A3B8] focus:border-[#0077FF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="mb-1 block text-xs font-bold text-[#0F172A]"
        >
          Description rapide du problème ou projet{" "}
          <span className="text-[#DB2777]">*</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          required
          placeholder="Expliquez les symptômes (ex : port HDMI cassé, écran noir, console oxydée) ou les mods souhaités..."
          value={values.message}
          onFocus={() => setContactFocusedField("message")}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="w-full resize-y rounded-xl border-2 border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] shadow-[inset_0_2px_4px_rgba(15,23,42,0.05)] transition-colors placeholder:text-[#94A3B8] focus:border-[#0077FF] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs font-semibold text-[#BE123C]">
            {errors.message}
          </p>
        )}
      </div>

      {/* Mandatory unchecked RGPD checkbox */}
      <div>
        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#CBD5E1] bg-white/85 p-3 text-xs leading-relaxed text-[#334155]">
          <input
            type="checkbox"
            checked={values.rgpdAccepted}
            onChange={(e) => updateField("rgpdAccepted", e.target.checked)}
            aria-invalid={Boolean(errors.rgpdAccepted)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#0077FF]"
          />
          <span>
            J&apos;accepte que mes données soient utilisées uniquement pour
            répondre à ma demande de contact/devis, conformément à la{" "}
            <Link
              href="/politique-confidentialite"
              className="font-bold text-[#1E40AF] underline decoration-[#38BDF8] underline-offset-2 hover:text-[#DB2777]"
            >
              Politique de Confidentialité
            </Link>
            . <span className="text-[#DB2777]">*</span>
          </span>
        </label>
        {errors.rgpdAccepted && (
          <p className="mt-1 text-xs font-semibold text-[#BE123C]">
            {errors.rgpdAccepted}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="font-mono text-[11px] text-[#475569]">
          * Champs obligatoires — zéro spam
        </p>

        <GlossButton
          type="submit"
          variant="sakura"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Envoyer ma demande
            </>
          )}
        </GlossButton>
      </div>
    </form>
  );
}
