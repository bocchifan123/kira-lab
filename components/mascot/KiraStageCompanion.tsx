"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Sparkles } from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { KiraChanRig } from "./KiraChanRig";
import { useKiraMascot } from "./KiraMascotProvider";
import type { KiraPlacement } from "./kira-types";

const BURST_PARTICLES = [
  { x: "-46px", y: "-42px", color: "#FF85C0", size: 12 },
  { x: "44px", y: "-48px", color: "#38BDF8", size: 14 },
  { x: "-58px", y: "6px", color: "#C4B5FD", size: 10 },
  { x: "58px", y: "-4px", color: "#86EFAC", size: 11 },
  { x: "-22px", y: "-62px", color: "#FFFFFF", size: 9 },
  { x: "24px", y: "-66px", color: "#FDE047", size: 10 },
  { x: "48px", y: "34px", color: "#FF9BCB", size: 9 },
  { x: "-44px", y: "32px", color: "#7DD3FC", size: 9 },
];

interface PlacementConfig {
  containerClass: string;
  zClass: string;
  rigVariant: "float" | "top_peek";
  rigClass: string;
  initial: { x?: number; y?: number; opacity: number; scale?: number };
  exit: { x?: number; y?: number; opacity: number; scale?: number };
  dialogueClass: string;
  isRow?: boolean;
}

const DESKTOP_CONFIGS: Record<KiraPlacement, PlacementConfig> = {
  "right-float": {
    containerClass: "bottom-12 right-2 xl:right-3",
    zClass: "z-50",
    rigVariant: "float",
    rigClass: "h-[158px] w-[128px] xl:h-[178px] xl:w-[144px]",
    initial: { x: 80, y: 12, opacity: 0, scale: 0.92 },
    exit: { x: 70, opacity: 0, scale: 0.94 },
    dialogueClass: "mb-1.5 w-[172px] xl:w-[176px]",
  },
  "bottom-left-inspect": {
    containerClass: "bottom-12 left-2 xl:left-3",
    zClass: "z-50",
    rigVariant: "float",
    rigClass: "h-[156px] w-[126px] xl:h-[174px] xl:w-[140px]",
    initial: { x: -80, y: 40, opacity: 0, scale: 0.92 },
    exit: { x: -70, y: 30, opacity: 0, scale: 0.94 },
    dialogueClass: "mb-1.5 w-[172px] xl:w-[176px]",
  },
  "top-bar-peek": {
    containerClass: "top-[55px] right-4 xl:right-8",
    zClass: "z-[950]",
    rigVariant: "top_peek",
    rigClass: "h-[88px] w-[158px] xl:h-[96px] xl:w-[172px]",
    initial: { y: -96, opacity: 0 },
    exit: { y: -96, opacity: 0 },
    dialogueClass: "mt-2 mr-1.5 w-[200px]",
    isRow: true,
  },
  "bottom-right-gallery": {
    containerClass: "bottom-12 right-2 xl:right-3",
    zClass: "z-50",
    rigVariant: "float",
    rigClass: "h-[156px] w-[126px] xl:h-[172px] xl:w-[138px]",
    initial: { y: 80, opacity: 0, scale: 0.9 },
    exit: { y: 70, opacity: 0, scale: 0.92 },
    dialogueClass: "mb-1.5 w-[172px] xl:w-[176px]",
  },
  "contact-side": {
    containerClass: "bottom-12 right-2 xl:right-3",
    zClass: "z-50",
    rigVariant: "float",
    rigClass: "h-[156px] w-[126px] xl:h-[172px] xl:w-[138px]",
    initial: { x: 64, y: 24, opacity: 0, scale: 0.92 },
    exit: { x: 64, opacity: 0, scale: 0.94 },
    dialogueClass: "mb-1.5 w-[172px] xl:w-[176px]",
  },
};

export function KiraStageCompanion() {
  const { toggleMascot } = useOS();
  const {
    state,
    activeOnPage,
    isDesktop,
    overlaysOpen,
    dialogueIndex,
    dialogueTotal,
    currentDialogue,
    sparkleNonce,
    cycleDialogue,
  } = useKiraMascot();
  const shouldReduceMotion = useReducedMotion();
  const [mobileBubbleOpen, setMobileBubbleOpen] = React.useState(false);

  if (!activeOnPage || overlaysOpen) {
    return null;
  }

  // Mobile / tablet compact avatar pill (tap to open/cycle JRPG helper, never blocks reading)
  if (!isDesktop) {
    const mascotSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/mascot-kira.png`;
    return (
      <aside
        aria-label="Assistant Kira-Chan"
        className="pointer-events-none fixed right-2.5 bottom-14 z-50 flex max-w-[calc(100vw-1.25rem)] items-end gap-2"
      >
        <AnimatePresence>
          {mobileBubbleOpen && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 10, scale: 0.95 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-auto flex max-w-[232px] flex-col rounded-2xl border border-white/90 bg-white/92 px-2.5 py-2 shadow-[0_10px_24px_-8px_rgba(30,64,175,0.34),inset_0_1px_0_white] backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#BAE6FD]/80 pb-1">
                <span className="font-mono text-[8.5px] font-bold tracking-wider text-[#9D174D] uppercase">
                  KIRA-CHAN
                </span>
                <div className="flex items-center gap-1">
                  {dialogueTotal > 1 && (
                    <span className="font-mono text-[8px] font-bold text-[#64748B]">
                      {dialogueIndex + 1}/{dialogueTotal}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setMobileBubbleOpen(false)}
                    aria-label="Fermer la bulle de Kira-Chan"
                    className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#475569] hover:border-[#DB2777] hover:text-[#DB2777]"
                  >
                    <Minus className="h-2.5 w-2.5 stroke-[3]" />
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={cycleDialogue}
                className="mt-1 cursor-pointer text-left text-[10.5px] leading-snug font-semibold text-[#0F172A]"
              >
                <span>{currentDialogue}</span>
                {dialogueTotal > 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-1 inline-block text-[9px] text-[#EC4899]"
                  >
                    ▶
                  </span>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => {
            if (mobileBubbleOpen) {
              cycleDialogue();
            } else {
              setMobileBubbleOpen(true);
            }
          }}
          aria-expanded={mobileBubbleOpen}
          aria-label={
            mobileBubbleOpen
              ? "Afficher le conseil suivant de Kira-Chan"
              : "Ouvrir l'assistant Kira-Chan"
          }
          className="pointer-events-auto relative h-11 w-11 shrink-0 cursor-pointer rounded-full border-2 border-white bg-gradient-to-b from-[#E0F2FE] to-[#FFD6E8] shadow-[0_8px_18px_-6px_rgba(30,64,175,0.42)]"
        >
          <span className="block h-full w-full overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mascotSrc}
              alt="Kira-Chan"
              className="pixelated h-full w-full object-cover"
            />
          </span>
          {!mobileBubbleOpen && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-white bg-[#EC4899] text-[8px] font-bold text-white shadow-sm"
            >
              ✦
            </span>
          )}
        </button>
      </aside>
    );
  }

  const cfg = DESKTOP_CONFIGS[state.placement];
  const isLeft = state.placement === "bottom-left-inspect";
  const isTopPeek = state.placement === "top-bar-peek";

  const dialogueBox = (
    <motion.div
      layout
      className={`pointer-events-auto rounded-2xl border border-white/95 bg-white/90 shadow-[0_14px_32px_-12px_rgba(30,64,175,0.34),0_0_0_1px_rgba(56,189,248,0.28),inset_0_1px_0_white] backdrop-blur-md ${cfg.dialogueClass}`}
    >
      {/* JRPG / Y2K Dialogue Header */}
      <div className="flex items-center justify-between gap-1.5 rounded-t-2xl border-b border-white/80 bg-gradient-to-r from-[#E0F2FE]/90 via-[#F5ECFF]/90 to-[#FFE4F1]/90 px-2 py-1">
        <span className="flex items-center gap-1 font-mono text-[8.5px] font-bold tracking-wider text-[#1E40AF] uppercase">
          <Sparkles className="h-2.5 w-2.5 text-[#EC4899]" aria-hidden="true" />
          KIRA-CHAN
        </span>
        <div className="flex items-center gap-1">
          {dialogueTotal > 1 && (
            <span className="font-mono text-[8.5px] font-bold text-[#64748B]">
              {dialogueIndex + 1}/{dialogueTotal}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleMascot();
            }}
            title="Réduire Kira-Chan"
            aria-label="Réduire Kira-Chan dans la barre supérieure"
            className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E1] bg-white/95 text-[#334155] transition-colors hover:border-[#DB2777] hover:bg-[#FFE4F1] hover:text-[#9D174D]"
          >
            <Minus className="h-2.5 w-2.5 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* Clickable JRPG text area */}
      <button
        type="button"
        onClick={cycleDialogue}
        title="Cliquer pour le conseil suivant"
        className="group block w-full cursor-pointer rounded-b-2xl px-3 py-2 text-left text-[11px] leading-snug font-semibold text-[#0F172A] transition-colors hover:bg-white/60"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={currentDialogue}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.16 }}
            className="inline"
          >
            {currentDialogue}
          </motion.span>
        </AnimatePresence>
        <span
          aria-hidden="true"
          className="ml-1.5 inline-block font-mono text-[9.5px] font-bold text-[#EC4899] transition-transform group-hover:translate-x-0.5"
        >
          ▶
        </span>
      </button>
    </motion.div>
  );

  return (
    <div
      className={`pointer-events-none fixed ${cfg.containerClass} ${cfg.zClass} select-none`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={state.placement}
          initial={shouldReduceMotion ? { opacity: 0 } : cfg.initial}
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { x: 0, y: 0, opacity: 1, scale: 1 }
          }
          exit={shouldReduceMotion ? { opacity: 0 } : cfg.exit}
          transition={
            shouldReduceMotion
              ? { duration: 0.18 }
              : { type: "spring", stiffness: 210, damping: 22, mass: 0.9 }
          }
          className={`flex ${
            cfg.isRow
              ? "flex-row-reverse items-start gap-1"
              : isLeft
                ? "flex-col items-start"
                : "flex-col items-end"
          }`}
        >
          {/* Dialogue box above Kira when floating, or beside her when peeking under Top OS Bar */}
          {dialogueBox}

          {/* Interactive Kira-Chan figure + star burst particles */}
          <div className={`relative ${isTopPeek ? "-mt-0.5" : ""}`}>
            {sparkleNonce > 0 && !shouldReduceMotion && (
              <div
                key={sparkleNonce}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/3 left-1/2 z-20"
              >
                {BURST_PARTICLES.map((p, idx) => (
                  <span
                    key={idx}
                    className="kira-star-burst absolute font-bold"
                    style={
                      {
                        "--burst-x": p.x,
                        "--burst-y": p.y,
                        color: p.color,
                        fontSize: `${p.size}px`,
                        textShadow: "0 0 6px rgba(255,255,255,0.9)",
                      } as React.CSSProperties
                    }
                  >
                    ✦
                  </span>
                ))}
              </div>
            )}

            <motion.button
              type="button"
              onClick={cycleDialogue}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05, y: isTopPeek ? 3 : -4 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              title="Cliquer sur Kira-Chan pour un autre conseil !"
              aria-label={`Kira-Chan (${state.activityLabel}) — cliquer pour changer de dialogue`}
              className="pointer-events-auto block cursor-pointer rounded-2xl bg-transparent focus-visible:outline-2 focus-visible:outline-[#FF85C0]"
            >
              <KiraChanRig
                pose={state.pose}
                mood={state.mood}
                variant={cfg.rigVariant}
                className={cfg.rigClass}
              />
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
