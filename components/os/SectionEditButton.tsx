"use client";

import React from "react";
import { Pencil } from "lucide-react";
import {
  useSiteContent,
  type EditorTab,
} from "@/components/os/SiteContentProvider";

export function SectionEditButton({
  tab,
  label = "Éditer",
}: {
  tab: EditorTab;
  label?: string;
}) {
  const { canEdit, openEditor } = useSiteContent();
  if (!canEdit) return null;

  return (
    <button
      type="button"
      onClick={() => openEditor(tab)}
      title={`Modifier les textes de cette section (${tab})`}
      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#1E40AF]/35 bg-white/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#1E40AF] shadow-sm transition-colors hover:border-[#0077FF] hover:bg-[#E0F2FE]"
    >
      <Pencil className="h-3 w-3" />
      {label}
    </button>
  );
}
