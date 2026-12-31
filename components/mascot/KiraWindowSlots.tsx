"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { WindowAnchorId } from "@/components/os/OSProvider";
import type { KiraEdge } from "./kira-types";
import { KiraChanRig } from "./KiraChanRig";
import { useKiraMascot } from "./KiraMascotProvider";

const TRANSITION_SPRING = {
  type: "spring" as const,
  stiffness: 220,
  damping: 22,
  mass: 0.9,
};

function getWrapperClasses(
  anchorId: WindowAnchorId,
  edge: KiraEdge,
  isSide: boolean,
  editorOpen: boolean
): string {
  if (isSide) {
    return "pointer-events-none absolute top-10 -right-[115px] h-[176px] w-[141px] select-none";
  }

  // Keep Kira clear of left-aligned window title, right-aligned control orbs, and dev edit pill buttons
  let horiz = "right-[42px] md:right-[108px]";
  if (edge === "top-center-right") {
    horiz = "right-[42px] md:right-[236px]";
  } else if (editorOpen && anchorId !== "modal-contact" && anchorId !== "modal-project") {
    horiz = "right-[42px] md:right-[34%]";
  } else if (anchorId === "contact-main" || anchorId === "gallery-main") {
    horiz = "right-[42px] md:right-[192px]";
  } else if (anchorId === "modal-contact" || anchorId === "modal-project" || anchorId === "modal-fish") {
    horiz = "right-[42px] md:right-[96px]";
  }

  return `pointer-events-none absolute -top-[81px] h-[121px] w-[132px] select-none md:-top-[118px] md:h-[176px] md:w-[192px] ${horiz}`;
}

export function KiraWindowBackSlot({ anchorId }: { anchorId: WindowAnchorId }) {
  const { state, activeOnPage, isDesktop, editorOpen } = useKiraMascot();
  const shouldReduceMotion = useReducedMotion();

  if (!activeOnPage || state.anchorId !== anchorId) return null;

  const isSide = state.edge === "side-right" && isDesktop;
  const isExiting = state.phase === "exiting";
  const isHidden = state.phase === "hidden";

  const hiddenOffset = isSide ? { x: -48, y: 0 } : { x: 0, y: 68 };
  const activeOffset = { x: 0, y: 0 };

  return (
    <div
      aria-hidden="true"
      className={`${getWrapperClasses(anchorId, state.edge, isSide, editorOpen)} z-0`}
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { ...hiddenOffset, opacity: 0 }}
        animate={
          isExiting || isHidden
            ? shouldReduceMotion
              ? { opacity: 0 }
              : { ...hiddenOffset, opacity: 0 }
            : shouldReduceMotion
              ? { opacity: 1 }
              : { ...activeOffset, opacity: 1 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.18 }
            : isExiting
              ? { duration: 0.3, ease: [0.4, 0, 1, 1] }
              : TRANSITION_SPRING
        }
        className="h-full w-full"
      >
        <KiraChanRig
          pose={state.pose}
          mood={state.mood}
          plane="back"
          isSide={isSide}
          className="h-full w-full"
        />
      </motion.div>
    </div>
  );
}

export function KiraWindowFrontSlot({ anchorId }: { anchorId: WindowAnchorId }) {
  const { state, activeOnPage, isDesktop, editorOpen, petKira } = useKiraMascot();
  const shouldReduceMotion = useReducedMotion();

  if (!activeOnPage || state.anchorId !== anchorId) return null;

  const isSide = state.edge === "side-right" && isDesktop;
  const isExiting = state.phase === "exiting";
  const isHidden = state.phase === "hidden";

  const hiddenOffset = isSide ? { x: -48, y: 0 } : { x: 0, y: 68 };
  const activeOffset = { x: 0, y: 0 };

  return (
    <div
      className={`${getWrapperClasses(anchorId, state.edge, isSide, editorOpen)} z-20`}
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0 } : { ...hiddenOffset, opacity: 0 }}
        animate={
          isExiting || isHidden
            ? shouldReduceMotion
              ? { opacity: 0 }
              : { ...hiddenOffset, opacity: 0 }
            : shouldReduceMotion
              ? { opacity: 1 }
              : { ...activeOffset, opacity: 1 }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.18 }
            : isExiting
              ? { duration: 0.3, ease: [0.4, 0, 1, 1] }
              : TRANSITION_SPRING
        }
        className="relative h-full w-full"
      >
        <KiraChanRig
          pose={state.pose}
          mood={state.mood}
          plane="front"
          isSide={isSide}
          className="h-full w-full"
        />

        {/* Subtle interactive hit-zone strictly over Kira's head above the window edge */}
        {!isExiting && !isHidden && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              petKira();
            }}
            title="Dire bonjour à Kira-Chan"
            aria-label="Saluer Kira-Chan"
            className={
              isSide
                ? "pointer-events-auto absolute top-[26px] left-[32px] h-[68px] w-[72px] cursor-pointer rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-[#FF85C0]"
                : "pointer-events-auto absolute top-[18px] left-[28%] h-[42px] w-[44%] cursor-pointer rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-[#FF85C0] md:top-[22px] md:h-[64px]"
            }
          />
        )}

        {/* Discreet pastel whisper bubble outside the window */}
        <AnimatePresence mode="wait">
          {state.whisper && !isExiting && !isHidden && (
            <motion.div
              key={state.whisperId}
              role="status"
              aria-live="polite"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.94 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -4, scale: 0.96 }
              }
              transition={{ duration: 0.22, ease: "easeOut" }}
              className={`pointer-events-none absolute hidden max-w-[196px] rounded-2xl border border-[#FF85C0]/65 bg-white/95 px-3 py-1.5 text-[11px] leading-snug font-semibold text-[#0F172A] shadow-[0_8px_20px_-8px_rgba(30,64,175,0.28),inset_0_1px_0_white] backdrop-blur-sm sm:block ${
                isSide
                  ? "top-[4px] left-[118px] w-[178px]"
                  : "top-[16px] -left-[172px] w-[184px] md:top-[26px] md:-left-[188px]"
              }`}
            >
              <span>{state.whisper}</span>
              <span
                aria-hidden="true"
                className={`absolute h-2.5 w-2.5 rotate-45 border-[#FF85C0]/65 bg-white/95 ${
                  isSide
                    ? "top-5 -left-[6px] border-b border-l"
                    : "top-4 -right-[6px] border-t border-r"
                }`}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
