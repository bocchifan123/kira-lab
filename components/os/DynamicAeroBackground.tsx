"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useOS } from "@/components/os/OSProvider";

const BUBBLES = [
  { size: 112, top: "6%", left: "4%", speed: -90, delay: 0, dur: 9 },
  { size: 60, top: "16%", left: "89%", speed: -140, delay: 1.1, dur: 7.5 },
  { size: 84, top: "40%", left: "92%", speed: -110, delay: 0.4, dur: 10 },
  { size: 52, top: "58%", left: "2.5%", speed: -130, delay: 1.5, dur: 8.5 },
  { size: 98, top: "74%", left: "84%", speed: -85, delay: 0.7, dur: 11 },
  { size: 46, top: "28%", left: "14%", speed: -165, delay: 2.0, dur: 8 },
];

const PIXEL_STARS = [
  { top: "14%", left: "12%", size: 22, color: "#86EFAC", stroke: "#15803D" },
  { top: "22%", left: "82%", size: 26, color: "#FF85C0", stroke: "#9D174D" },
  { top: "52%", left: "6%", size: 20, color: "#FDE047", stroke: "#A16207" },
  { top: "68%", left: "91%", size: 24, color: "#86EFAC", stroke: "#15803D" },
  { top: "84%", left: "16%", size: 18, color: "#FFD6E8", stroke: "#BE185D" },
];

function PixelStarSvg({
  size,
  color,
  stroke,
}: {
  size: number;
  color: string;
  stroke: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="pixelated drop-shadow-[0_2px_6px_rgba(15,23,42,0.18)]"
    >
      <path
        d="M7 1h2v3h1v2h4v2h-2v2h1v4h-2v-1H9v1H7v-1H5v1H3v-4h1V8H2V6h4V4h1V1Z"
        fill={color}
        stroke={stroke}
        strokeWidth="0.9"
      />
      <rect x="6" y="5" width="2" height="2" fill="rgba(255,255,255,0.85)" />
    </svg>
  );
}

export function DynamicAeroBackground() {
  const { crtEnabled } = useOS();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // 3 scroll-reactive sky layers:
  // Top (Hero): Vivid Frutiger Aero sky + cyan clouds + sun halo
  const topSkyOpacity = useTransform(scrollYProgress, [0, 0.34, 0.52], [1, 0.8, 0]);
  // Middle (Services / Process): Japanese pastel sakura / lilac / mint sweep
  const midPastelOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.4, 0.66, 0.88],
    [0, 1, 1, 0.25]
  );
  // Bottom (Galerie / Contact): Deep electric aero blue so light windows pop
  const bottomBlueOpacity = useTransform(
    scrollYProgress,
    [0.54, 0.78, 1],
    [0, 0.92, 1]
  );

  // Subtle GPU parallax transforms
  const cloudDriftY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const globeRotate = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const globeY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const gridOpacity = useTransform(
    scrollYProgress,
    [0.16, 0.46, 0.82, 1],
    [0.14, 0.48, 0.55, 0.65]
  );

  const bubbleTransforms = [
    useTransform(scrollYProgress, [0, 1], [0, BUBBLES[0].speed]),
    useTransform(scrollYProgress, [0, 1], [0, BUBBLES[1].speed]),
    useTransform(scrollYProgress, [0, 1], [0, BUBBLES[2].speed]),
    useTransform(scrollYProgress, [0, 1], [0, BUBBLES[3].speed]),
    useTransform(scrollYProgress, [0, 1], [0, BUBBLES[4].speed]),
    useTransform(scrollYProgress, [0, 1], [0, BUBBLES[5].speed]),
  ];

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Base safe canvas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #38BDF8 0%, #BAE6FD 52%, #E0F4FF 100%)",
          }}
        />

        {/* LAYER 1 — Hero: Vivid Frutiger Aero Sky + Sun Halo + Soft Clouds */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shouldReduceMotion ? 1 : topSkyOpacity,
            backgroundImage:
              "radial-gradient(circle at 76% 14%, rgba(255,255,255,0.92) 0%, rgba(224,242,254,0.68) 18%, rgba(56,189,248,0) 44%), radial-gradient(ellipse 90% 60% at 15% 12%, rgba(255,214,232,0.52) 0%, transparent 56%), linear-gradient(180deg, #0EA5E9 0%, #38BDF8 34%, #93E2FF 68%, #E0F4FF 100%)",
          }}
        >
          {/* Soft stylized clouds */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: cloudDriftY }}
            className="absolute inset-0"
          >
            <div className="absolute top-[14%] left-[4%] h-24 w-72 rounded-full bg-white/55 blur-2xl" />
            <div className="absolute top-[9%] left-[12%] h-20 w-52 rounded-full bg-white/70 blur-xl" />
            <div className="absolute top-[22%] right-[6%] h-28 w-80 rounded-full bg-white/50 blur-2xl" />
            <div className="absolute top-[36%] left-[38%] h-24 w-96 rounded-full bg-white/38 blur-3xl" />
            {/* Aero light arcs */}
            <svg
              viewBox="0 0 1440 420"
              className="absolute bottom-0 left-0 h-72 w-full opacity-45"
              preserveAspectRatio="none"
            >
              <path
                d="M0 320 C320 200, 620 400, 1020 220 C1220 130, 1360 160, 1440 120 L1440 420 L0 420 Z"
                fill="rgba(255,255,255,0.42)"
              />
              <path
                d="M0 280 C380 120, 740 340, 1140 180 C1280 124, 1380 130, 1440 90"
                fill="none"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="3"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* LAYER 2 — Services / Process: Expressive Japanese Pastel (Sakura + Lilac + Mint) */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shouldReduceMotion ? 0 : midPastelOpacity,
            backgroundImage:
              "radial-gradient(ellipse 80% 58% at 14% 22%, rgba(255,133,192,0.72) 0%, rgba(255,214,232,0) 62%), radial-gradient(ellipse 70% 55% at 86% 28%, rgba(196,181,253,0.78) 0%, rgba(196,181,253,0) 62%), radial-gradient(ellipse 75% 58% at 52% 88%, rgba(134,239,172,0.72) 0%, rgba(134,239,172,0) 64%), linear-gradient(180deg, #FFE4F1 0%, #EDE9FE 52%, #DCFCE7 100%)",
          }}
        >
          <div className="bg-halftone-pink absolute inset-0 opacity-65" />
          <div className="bg-halftone absolute top-0 right-0 h-[55vh] w-[55vw] opacity-40 [mask-image:radial-gradient(circle_at_top_right,black_0%,transparent_72%)]" />
        </motion.div>

        {/* LAYER 3 — Galerie / Contact: Deep Electric Frutiger Aero Blue */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shouldReduceMotion ? 0 : bottomBlueOpacity,
            backgroundImage:
              "radial-gradient(ellipse 70% 55% at 20% 20%, rgba(56,189,248,0.58) 0%, transparent 62%), radial-gradient(ellipse 65% 52% at 84% 72%, rgba(255,133,192,0.34) 0%, transparent 62%), radial-gradient(circle at 50% 0%, rgba(125,211,252,0.45) 0%, transparent 50%), linear-gradient(180deg, #0284C7 0%, #1D4ED8 55%, #1E3A8A 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.65)_1px,transparent_1px)] [background-size:18px_18px]" />
        </motion.div>

        {/* Subtle Y2K Perspective Grid (floor horizon) */}
        <motion.div
          style={{ opacity: shouldReduceMotion ? 0.2 : gridOpacity }}
          className="pointer-events-none absolute inset-x-[-18%] bottom-[-14%] h-[46vh] overflow-hidden"
        >
          <div className="bg-y2k-perspective-grid h-full w-full [mask-image:linear-gradient(to_top,rgba(0,0,0,0.85)_0%,transparent_88%)]" />
        </motion.div>

        {/* Large subtle rotating wireframe globe in parallax */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { rotate: globeRotate, y: globeY }
          }
          className="pointer-events-none fixed top-[20%] right-[-95px] hidden h-[360px] w-[360px] opacity-28 lg:block"
        >
          <svg
            viewBox="0 0 260 260"
            className="h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#FFFFFF" strokeWidth="1.6">
              <circle cx="130" cy="130" r="112" />
              <ellipse cx="130" cy="130" rx="76" ry="112" />
              <ellipse cx="130" cy="130" rx="38" ry="112" />
              <line x1="130" y1="18" x2="130" y2="242" />
              <ellipse cx="130" cy="130" rx="112" ry="30" />
              <ellipse cx="130" cy="80" rx="100" ry="22" />
              <ellipse cx="130" cy="180" rx="100" ry="22" />
            </g>
            <ellipse
              cx="130"
              cy="130"
              rx="126"
              ry="34"
              transform="rotate(-22 130 130)"
              stroke="#FFD6E8"
              strokeWidth="2.5"
            />
          </svg>
        </motion.div>

        {/* Glossy iridescent bubbles with scroll parallax */}
        {BUBBLES.map((b, i) => (
          <motion.div
            key={i}
            className="aero-bubble absolute hidden sm:block"
            style={{
              width: b.size,
              height: b.size,
              top: b.top,
              left: b.left,
              y: shouldReduceMotion ? 0 : bubbleTransforms[i],
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, i % 2 === 0 ? 10 : -10, 0] }
            }
            transition={{
              duration: b.dur,
              delay: b.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Crisp Y2K pixel stars & sparkles */}
        {PIXEL_STARS.map((s, i) => (
          <motion.div
            key={i}
            className="absolute hidden md:block"
            style={{ top: s.top, left: s.left }}
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.22, 1], rotate: [0, i % 2 === 0 ? 8 : -8, 0] }
            }
            transition={{
              duration: 3.2 + i * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <PixelStarSvg size={s.size} color={s.color} stroke={s.stroke} />
          </motion.div>
        ))}

        {/* Discrete vertical Japanese decorative labels */}
        <span className="jp-vertical font-mono fixed top-28 left-3 hidden text-[11px] font-bold text-white/65 drop-shadow-[0_1px_2px_rgba(15,23,42,0.35)] select-none xl:block">
          光る未来・精密修理
        </span>
        <span className="jp-vertical font-mono fixed right-3 bottom-28 hidden text-[11px] font-bold text-white/65 drop-shadow-[0_1px_2px_rgba(15,23,42,0.35)] select-none xl:block">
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
