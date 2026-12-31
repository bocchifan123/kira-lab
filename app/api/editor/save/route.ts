import { NextRequest, NextResponse } from "next/server";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const MAX_PAYLOAD_BYTES = 200 * 1024;
const TARGET_FILE = path.join(process.cwd(), "data", "site-content.json");

function isValidContentShape(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object") return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.brand === "object" &&
    obj.brand !== null &&
    typeof obj.location === "object" &&
    obj.location !== null &&
    typeof obj.contact === "object" &&
    obj.contact !== null &&
    typeof obj.hero === "object" &&
    obj.hero !== null &&
    typeof obj.sections === "object" &&
    obj.sections !== null &&
    Array.isArray(obj.services) &&
    Array.isArray(obj.processSteps) &&
    Array.isArray(obj.galleryProjects)
  );
}

export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      {
        ok: false,
        message: "L'éditeur local est désactivé en production.",
      },
      { status: 403 }
    );
  }

  try {
    const rawText = await req.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Le fichier de contenu est trop volumineux." },
        { status: 413 }
      );
    }

    const parsed: unknown = JSON.parse(rawText);
    if (!isValidContentShape(parsed)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Structure JSON invalide : champs requis manquants.",
        },
        { status: 400 }
      );
    }

    const formatted = `${JSON.stringify(parsed, null, 2)}\n`;
    await writeFile(TARGET_FILE, formatted, "utf8");

    return NextResponse.json({
      ok: true,
      message: "Enregistré dans data/site-content.json !",
    });
  } catch (err) {
    console.error("[KIRA LAB /api/editor/save]", err);
    return NextResponse.json(
      {
        ok: false,
        message: "Impossible d'écrire data/site-content.json.",
      },
      { status: 500 }
    );
  }
}
