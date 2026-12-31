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
  const pcbParallaxY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const globeRotate = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const globeY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const gridOpacity = useTransform(
    scrollYProgress,
    [0.16, 0.46, 0.82, 1],
    [0.14, 0.42, 0.48, 0.56]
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
              "linear-gradient(180deg, #9ADFFF 0%, #CFF0FF 52%, #E8F6FF 100%)",
          }}
        />

        {/* LAYER 1 — Hero: Luminous Frutiger Aero Sky + Sun Halo + Soft Clouds */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shouldReduceMotion ? 1 : topSkyOpacity,
            backgroundImage:
              "radial-gradient(circle at 76% 14%, rgba(255,255,255,0.94) 0%, rgba(224,242,254,0.72) 20%, rgba(56,189,248,0) 46%), radial-gradient(ellipse 90% 60% at 15% 12%, rgba(255,214,232,0.58) 0%, transparent 58%), linear-gradient(180deg, #38BDF8 0%, #7DD3FC 34%, #BAE6FD 68%, #EBF7FF 100%)",
          }}
        >
          {/* Soft stylized clouds */}
          <motion.div
            style={shouldReduceMotion ? undefined : { y: cloudDriftY }}
            className="absolute inset-0"
          >
            <div className="absolute top-[14%] left-[4%] h-24 w-72 rounded-full bg-white/60 blur-2xl" />
            <div className="absolute top-[9%] left-[12%] h-20 w-52 rounded-full bg-white/75 blur-xl" />
            <div className="absolute top-[22%] right-[6%] h-28 w-80 rounded-full bg-white/55 blur-2xl" />
            <div className="absolute top-[36%] left-[38%] h-24 w-96 rounded-full bg-white/42 blur-3xl" />
            {/* Aero light arcs */}
            <svg
              viewBox="0 0 1440 420"
              className="absolute bottom-0 left-0 h-72 w-full opacity-50"
              preserveAspectRatio="none"
            >
              <path
                d="M0 320 C320 200, 620 400, 1020 220 C1220 130, 1360 160, 1440 120 L1440 420 L0 420 Z"
                fill="rgba(255,255,255,0.46)"
              />
              <path
                d="M0 280 C380 120, 740 340, 1140 180 C1280 124, 1380 130, 1440 90"
                fill="none"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="3"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* LAYER 2 — Services / Process: Expressive Japanese Pastel (Sakura + Lilac + Pearlescent Ice) */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shouldReduceMotion ? 0 : midPastelOpacity,
            backgroundImage:
              "radial-gradient(ellipse 80% 58% at 14% 22%, rgba(255,155,203,0.62) 0%, rgba(255,214,232,0) 62%), radial-gradient(ellipse 70% 55% at 86% 28%, rgba(196,181,253,0.72) 0%, rgba(196,181,253,0) 62%), radial-gradient(ellipse 75% 58% at 52% 88%, rgba(186,230,253,0.68) 0%, rgba(186,230,253,0) 64%), linear-gradient(180deg, #FFE7F2 0%, #EDE9FE 52%, #E0F4FF 100%)",
          }}
        >
          <div className="bg-halftone-pink absolute inset-0 opacity-50" />
          <div className="bg-halftone absolute top-0 right-0 h-[55vh] w-[55vw] opacity-32 [mask-image:radial-gradient(circle_at_top_right,black_0%,transparent_72%)]" />
        </motion.div>

        {/* LAYER 3 — Galerie / Contact: Bright Glacier Blue, Lavender & Pearlescent White (WCAG AA+ dark ink contrast) */}
        <motion.div
          className="absolute inset-0"
          style={{
            opacity: shouldReduceMotion ? 0 : bottomBlueOpacity,
            backgroundImage:
              "radial-gradient(ellipse 72% 55% at 18% 18%, rgba(255,214,232,0.58) 0%, transparent 62%), radial-gradient(ellipse 68% 54% at 82% 76%, rgba(196,181,253,0.62) 0%, transparent 62%), radial-gradient(circle at 52% 0%, rgba(255,255,255,0.78) 0%, transparent 52%), linear-gradient(180deg, #BAE6FD 0%, #A5D4FE 36%, #DDD6FE 74%, #E8F6FF 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(255,255,255,0.85)_1.2px,transparent_1.2px)] [background-size:20px_20px]" />
        </motion.div>

        {/* Midground PCB Blueprint Traces on wide desktop margins */}
        <motion.div
          style={shouldReduceMotion ? undefined : { y: pcbParallaxY }}
          className="pointer-events-none absolute inset-0 hidden xl:block"
        >
          {/* Left margin PCB traces */}
          <svg
            viewBox="0 0 180 900"
            className="absolute top-0 left-0 h-[115vh] w-44 opacity-55"
            fill="none"
            preserveAspectRatio="xMinYMin slice"
          >
            <g stroke="rgba(255,255,255,0.78)" strokeWidth="1.6" strokeLinecap="round">
              <path d="M0 110 H58 L84 136 V260 L54 290 H0" />
              <path d="M0 142 H42 L68 168 V246" />
              <path d="M0 440 H72 L106 474 V610 L82 634 H28" />
              <path d="M0 710 H52 L78 736 V840" />
            </g>
            <g stroke="rgba(249,168,212,0.55)" strokeWidth="1.4" strokeLinecap="round">
              <path d="M18 320 V384 L48 414 H104" />
              <path d="M0 536 H46 L68 558" />
            </g>
            {/* Pads & vias */}
            {[
              [84, 136, "#BAE6FD"],
              [54, 290, "#FFD6E8"],
              [68, 246, "#FFFFFF"],
              [106, 474, "#DDD6FE"],
              [28, 634, "#BAE6FD"],
              [68, 558, "#FFD6E8"],
              [78, 736, "#FFFFFF"],
            ].map(([cx, cy, fill], idx) => (
              <g key={idx}>
                <circle cx={cx as number} cy={cy as number} r="5.2" fill={fill as string} stroke="rgba(30,64,175,0.28)" strokeWidth="1.3" />
                <circle cx={cx as number} cy={cy as number} r="2" fill="rgba(255,255,255,0.9)" />
              </g>
            ))}
            {!shouldReduceMotion && (
              <>
                <path
                  d="M0 110 H58 L84 136 V260 L54 290 H0"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  className="pcb-signal-line"
                />
                <path
                  d="M0 440 H72 L106 474 V610 L82 634 H28"
                  stroke="#F472B6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="pcb-signal-line pcb-signal-slow"
                />
              </>
            )}
          </svg>

          {/* Right margin PCB traces */}
          <svg
            viewBox="0 0 180 900"
            className="absolute top-0 right-0 h-[115vh] w-44 opacity-55"
            fill="none"
            preserveAspectRatio="xMaxYMin slice"
          >
            <g stroke="rgba(255,255,255,0.78)" strokeWidth="1.6" strokeLinecap="round">
              <path d="M180 180 H116 L88 208 V340 L124 376 H180" />
              <path d="M180 480 H122 L92 510 V650 L132 690 H180" />
              <path d="M180 760 H134 L106 788 V860" />
            </g>
            <g stroke="rgba(167,139,250,0.48)" strokeWidth="1.4" strokeLinecap="round">
              <path d="M180 280 H136 L112 304" />
              <path d="M180 600 H130 L108 578" />
            </g>
            {/* Subtle BGA corner pad array */}
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={138 + c * 13}
                  cy={84 + r * 13}
                  r="3"
                  fill="rgba(255,255,255,0.75)"
                  stroke="rgba(124,58,237,0.22)"
                  strokeWidth="1"
                />
              ))
            )}
            {[
              [88, 208, "#DDD6FE"],
              [124, 376, "#FFFFFF"],
              [92, 510, "#BAE6FD"],
              [132, 690, "#FFD6E8"],
              [106, 788, "#FFFFFF"],
            ].map(([cx, cy, fill], idx) => (
              <g key={idx}>
                <circle cx={cx as number} cy={cy as number} r="5.2" fill={fill as string} stroke="rgba(30,64,175,0.25)" strokeWidth="1.3" />
                <circle cx={cx as number} cy={cy as number} r="2" fill="rgba(255,255,255,0.9)" />
              </g>
            ))}
            {!shouldReduceMotion && (
              <path
                d="M180 480 H122 L92 510 V650 L132 690 H180"
                stroke="#A78BFA"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="pcb-signal-line pcb-signal-slow"
              />
            )}
          </svg>
        </motion.div>

        {/* Subtle Iridescent Frutiger Aero glass rings (depth planes) */}
        <div
          className={`pointer-events-none fixed top-[12%] left-[18%] hidden h-56 w-56 rounded-full border border-white/55 opacity-35 blur-[1px] lg:block ${
            shouldReduceMotion ? "" : "aero-drift-slow"
          }`}
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.45), rgba(196,181,253,0.08) 55%, transparent 72%)",
          }}
        />
        <div
          className={`pointer-events-none fixed bottom-[18%] left-[-48px] hidden h-72 w-72 rounded-full border-2 border-white/50 opacity-30 lg:block ${
            shouldReduceMotion ? "" : "aero-aura-breath"
          }`}
          style={{
            background:
              "radial-gradient(circle at 65% 35%, rgba(255,214,232,0.34), rgba(56,189,248,0.06) 60%, transparent 75%)",
          }}
        />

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
        <span className="jp-vertical font-mono fixed top-28 left-3 hidden text-[11px] font-bold text-[#1E40AF]/45 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] select-none xl:block">
          光る未来・精密修理
        </span>
        <span className="jp-vertical font-mono fixed right-3 bottom-28 hidden text-[11px] font-bold text-[#9D174D]/42 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] select-none xl:block">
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
