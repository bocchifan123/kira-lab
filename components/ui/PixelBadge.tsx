import React from "react";

type BadgeTone = "sky" | "sakura" | "mint" | "lilac" | "navy" | "white";

interface PixelBadgeProps {
  tone?: BadgeTone;
  jp?: string;
  className?: string;
  children: React.ReactNode;
}

const TONE_MAP: Record<BadgeTone, string> = {
  sky: "border-[#0284C7]/40 bg-[#E0F2FE] text-[#0C4A6E]",
  sakura: "border-[#DB2777]/35 bg-[#FFD6E8] text-[#831843]",
  mint: "border-[#16A34A]/35 bg-[#DCFCE7] text-[#14532D]",
  lilac: "border-[#7C3AED]/35 bg-[#EDE9FE] text-[#4C1D95]",
  navy: "border-[#0F172A] bg-[#1E40AF] text-white",
  white: "border-[#CBD5E1] bg-white/95 text-[#0F172A]",
};

export function PixelBadge({
  tone = "sky",
  jp,
  className = "",
  children,
}: PixelBadgeProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] ${TONE_MAP[tone]} ${className}`}
    >
      <span className="font-mono uppercase">{children}</span>
      {jp && (
        <span
          aria-hidden="true"
          className="border-l border-current/25 pl-1.5 text-[10px] font-semibold opacity-85"
        >
          {jp}
        </span>
      )}
    </span>
  );
}
