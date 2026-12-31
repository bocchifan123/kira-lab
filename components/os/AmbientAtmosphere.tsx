"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useOS } from "@/components/os/OSProvider";

const BUBBLES = [
  { size: 96, top: "8%", left: "5%", duration: 9, delay: 0 },
  { size: 52, top: "18%", left: "88%", duration: 7.5, delay: 1.2 },
  { size: 68, top: "44%", left: "93%", duration: 10.5, delay: 0.4 },
  { size: 42, top: "64%", left: "3%", duration: 8, delay: 1.8 },
  { size: 80, top: "82%", left: "86%", duration: 11, delay: 0.8 },
];

const SPARKLES = [
  { top: "12%", left: "16%", size: "text-xl", color: "text-[#0077FF]/60" },
  { top: "24%", left: "82%", size: "text-2xl", color: "text-[#FF85C0]/75" },
  { top: "48%", left: "6%", size: "text-lg", color: "text-[#7C3AED]/55" },
  { top: "70%", left: "91%", size: "text-xl", color: "text-[#0077FF]/55" },
];

export function AmbientAtmosphere() {
  const { crtEnabled } = useOS();
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {/* Subtle halftone bands */}
        <div className="bg-halftone absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_18%,transparent_72%)]" />
        <div className="bg-pixel-grid absolute inset-0 opacity-50" />
        <div className="bg-halftone-pink absolute right-0 bottom-0 h-[45vh] w-[45vw] opacity-55 [mask-image:radial-gradient(circle_at_bottom_right,black_0%,transparent_70%)]" />

        {/* Soft glossy orbs in sky background */}
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#FFD6E8]/70 blur-3xl" />
        <div className="absolute top-12 right-[-60px] h-96 w-96 rounded-full bg-[#38BDF8]/30 blur-3xl" />
        <div className="absolute bottom-16 left-[12%] h-72 w-72 rounded-full bg-[#86EFAC]/35 blur-3xl" />

        {/* Floating iridescent Frutiger bubbles */}
        {BUBBLES.map((b, i) => (
          <motion.div
            key={i}
            className="aero-bubble absolute hidden sm:block"
            style={{
              width: b.size,
              height: b.size,
              top: b.top,
              left: b.left,
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -14, 0],
                    x: [0, i % 2 === 0 ? 6 : -6, 0],
                  }
            }
            transition={{
              duration: b.duration,
              delay: b.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Y2K Four-point sparkles */}
        {SPARKLES.map((s, i) => (
          <motion.span
            key={i}
            className={`absolute hidden select-none md:inline-block ${s.size} ${s.color}`}
            style={{ top: s.top, left: s.left }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [1, 1.28, 1],
                    opacity: [0.55, 1, 0.55],
                  }
            }
            transition={{
              duration: 3.4 + i * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            ✦
          </motion.span>
        ))}

        {/* Discrete vertical Japanese decorative labels */}
        <span className="jp-vertical font-mono fixed top-28 left-3 hidden text-[11px] font-bold text-[#1E40AF]/28 select-none xl:block">
          光る未来・精密修理
        </span>
        <span className="jp-vertical font-mono fixed right-3 bottom-28 hidden text-[11px] font-bold text-[#BE185D]/28 select-none xl:block">
          マイクロはんだ付け
        </span>
      </div>

      {/* Toggleable ultra-light CRT / RGB scanlines overlay */}
      {crtEnabled && (
        <div
          aria-hidden="true"
          className="crt-overlay transition-opacity duration-200"
        />
      )}
    </>
  );
}
