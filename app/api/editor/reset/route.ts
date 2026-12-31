import { NextResponse } from "next/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DEFAULT_FILE = path.join(
  process.cwd(),
  "data",
  "site-content.default.json"
);
const TARGET_FILE = path.join(process.cwd(), "data", "site-content.json");

export async function POST() {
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
    const raw = await readFile(DEFAULT_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    await writeFile(TARGET_FILE, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");

    return NextResponse.json({
      ok: true,
      message: "Textes d'origine restaurés.",
      content: parsed,
    });
  } catch (err) {
    console.error("[KIRA LAB /api/editor/reset]", err);
    return NextResponse.json(
      {
        ok: false,
        message: "Impossible de restaurer les textes d'origine.",
      },
      { status: 500 }
    );
  }
}
