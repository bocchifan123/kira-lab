"use client";

import React, { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useOS } from "@/components/os/OSProvider";

const SECTION_THEMES = [
  // 0: Accueil — Bright Frutiger Aero Sky + Soft Clouds
  {
    bg: "radial-gradient(circle at 76% 16%, rgba(255,255,255,0.96) 0%, rgba(224,242,254,0.72) 18%, rgba(56,189,248,0) 46%), radial-gradient(ellipse 85% 60% at 14% 14%, rgba(255,214,232,0.52) 0%, transparent 56%), linear-gradient(180deg, #38BDF8 0%, #86DAFF 38%, #CBEFFF 72%, #EEF8FF 100%)",
    coord: "X:0000 // HOME",
  },
  // 1: Services — Glacier Cyan-Aqua Tech Sheen
  {
    bg: "radial-gradient(circle at 22% 20%, rgba(255,255,255,0.9) 0%, rgba(165,243,252,0.58) 26%, transparent 56%), radial-gradient(ellipse 72% 55% at 86% 78%, rgba(196,181,253,0.62) 0%, transparent 62%), linear-gradient(160deg, #7DD3FC 0%, #CFFAFE 42%, #E0E7FF 80%, #F0F9FF 100%)",
    coord: "X:1000 // LAB_SVC",
  },
  // 2: Process — Pearlescent Mint-Aqua
  {
    bg: "radial-gradient(circle at 68% 18%, rgba(255,255,255,0.92) 0%, rgba(186,230,253,0.62) 24%, transparent 54%), radial-gradient(ellipse 75% 60% at 18% 82%, rgba(167,243,208,0.68) 0%, transparent 62%), linear-gradient(165deg, #BAE6FD 0%, #D1FAE5 48%, #E0F2FE 84%, #F5F3FF 100%)",
    coord: "X:2000 // WORKFLOW",
  },
  // 3: Galerie — Pastel Néo-Vaporwave (Sakura, Lilas, Cyan)
  {
    bg: "radial-gradient(ellipse 80% 58% at 18% 22%, rgba(255,155,203,0.66) 0%, rgba(255,214,232,0) 60%), radial-gradient(ellipse 74% 58% at 84% 26%, rgba(196,181,253,0.72) 0%, transparent 60%), radial-gradient(circle at 54% 84%, rgba(125,211,252,0.62) 0%, transparent 55%), linear-gradient(160deg, #FFE4F1 0%, #EDE9FE 46%, #CFFAFE 88%, #F0F9FF 100%)",
    coord: "X:3000 // ARCHIVE",
  },
  // 4: Contact — Pearlescent White, Powder Pink, Lavender & Glacier
  {
    bg: "radial-gradient(ellipse 74% 56% at 80% 18%, rgba(255,184,218,0.62) 0%, transparent 58%), radial-gradient(ellipse 68% 54% at 18% 76%, rgba(186,230,253,0.68) 0%, transparent 62%), radial-gradient(circle at 50% 45%, rgba(255,255,255,0.82) 0%, transparent 54%), linear-gradient(180deg, #EFF6FF 0%, #F5ECFF 48%, #FFEBF4 100%)",
    coord: "X:4000 // COMMS",
  },
] as const;

const LENS_FLARES = [
  { top: "14%", left: "14%", size: 30, color: "#FFFFFF", delay: "0s" },
  { top: "24%", left: "84%", size: 36, color: "#FFD6E8", delay: "1.1s" },
  { top: "64%", left: "8%", size: 26, color: "#BAE6FD", delay: "2.2s" },
  { top: "76%", left: "90%", size: 28, color: "#C4B5FD", delay: "0.7s" },
  { top: "18%", left: "58%", size: 22, color: "#A7F3D0", delay: "1.8s" },
];

function LensFlareStar({
  size,
  color,
}: {
  size: number;
  color: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
    >
      <circle cx="20" cy="20" r="8" fill={color} opacity="0.28" />
      <path
        d="M20 0 L21.8 16.5 L40 20 L21.8 23.5 L20 40 L18.2 23.5 L0 20 L18.2 16.5 Z"
        fill="#FFFFFF"
      />
      <path
        d="M9 9 L20 18.4 L31 9 L21.6 20 L31 31 L20 21.6 L9 31 L18.4 20 Z"
        fill={color}
        opacity="0.72"
      />
      <circle cx="20" cy="20" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}

function GlassPrismSvg({ className = "h-28 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 120" className={className} fill="none" aria-hidden="true">
      <polygon
        points="55,8 100,48 55,112 10,48"
        fill="rgba(255,255,255,0.28)"
        stroke="rgba(255,255,255,0.88)"
        strokeWidth="1.6"
      />
      <polygon
        points="55,8 100,48 55,58"
        fill="rgba(125,211,252,0.34)"
      />
      <polygon
        points="55,8 10,48 55,58"
        fill="rgba(255,184,218,0.34)"
      />
      <polygon
        points="55,58 100,48 55,112"
        fill="rgba(196,181,253,0.26)"
      />
      <line x1="55" y1="8" x2="55" y2="112" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" />
      <line x1="10" y1="48" x2="100" y2="48" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
    </svg>
  );
}

export function DynamicAeroBackground() {
  const { crtEnabled, activeSectionIndex } = useOS();
  const shouldReduceMotion = useReducedMotion();

  // Pointer parallax (GPU MotionValues — zero React re-renders on mouse move)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 75, damping: 24, mass: 0.7 });
  const smoothY = useSpring(rawY, { stiffness: 75, damping: 24, mass: 0.7 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      rawX.set(nx);
      rawY.set(ny);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY, shouldReduceMotion]);

  // Multi-depth transform mappings
  const farX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const farY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const midX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const nearX = useTransform(smoothX, [-0.5, 0.5], [36, -36]);
  const nearY = useTransform(smoothY, [-0.5, 0.5], [24, -24]);

  const sectionShiftX = -activeSectionIndex * 34;
  const theme = SECTION_THEMES[activeSectionIndex] ?? SECTION_THEMES[0];

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Evolving Atmospheric Gradient Layers */}
        {SECTION_THEMES.map((t, idx) => (
          <div
            key={t.coord}
            className="absolute inset-0 transition-opacity duration-700 ease-out"
            style={{
              backgroundImage: t.bg,
              opacity: idx === activeSectionIndex ? 1 : 0,
            }}
          />
        ))}

        {/* Soft Frutiger Aero Clouds & Light Horizon Arcs (strongest on Hero/Process) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: farX, y: farY }}
          animate={{ translateX: sectionShiftX * 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-[-10%] inset-y-0"
        >
          <div className="absolute top-[11%] left-[6%] h-24 w-72 rounded-full bg-white/58 blur-2xl" />
          <div className="absolute top-[8%] left-[16%] h-20 w-56 rounded-full bg-white/72 blur-xl" />
          <div className="absolute top-[18%] right-[8%] h-28 w-80 rounded-full bg-white/52 blur-2xl" />
          <div className="absolute top-[34%] left-[40%] h-24 w-96 rounded-full bg-white/36 blur-3xl" />

          {/* Sweeping Aero light ribbons */}
          <svg
            viewBox="0 0 1440 420"
            className="absolute bottom-0 left-0 h-72 w-full opacity-55"
            preserveAspectRatio="none"
          >
            <path
              d="M0 320 C320 200, 620 390, 1020 210 C1220 120, 1360 155, 1440 110 L1440 420 L0 420 Z"
              fill="rgba(255,255,255,0.42)"
            />
            <path
              d="M0 280 C380 120, 740 330, 1140 170 C1280 118, 1380 128, 1440 85"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2.8"
            />
            <path
              d="M0 308 C420 175, 760 355, 1180 200 C1310 152, 1400 158, 1440 124"
              fill="none"
              stroke="rgba(255,184,218,0.65)"
              strokeWidth="1.6"
            />
          </svg>
        </motion.div>

        {/* Subtle Y2K Perspective Grid (shifts horizontally per section) */}
        <motion.div
          animate={{ x: sectionShiftX * 1.15 }}
          transition={{ type: "spring", stiffness: 120, damping: 26 }}
          className="pointer-events-none absolute inset-x-[-24%] bottom-[-14%] h-[44vh] overflow-hidden opacity-48"
        >
          <div className="bg-y2k-perspective-grid h-full w-full [mask-image:linear-gradient(to_top,rgba(0,0,0,0.88)_0%,transparent_86%)]" />
        </motion.div>

        {/* Discrete Y2K Dithering / Print Dot Micro-Texture */}
        <div className="aero-dither-overlay absolute inset-0 opacity-[0.045]" />

        {/* Luminous PCB Circuit Midground (desktop lg+) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: midX, y: midY }}
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          <svg
            viewBox="0 0 1440 900"
            className="h-full w-full opacity-55"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <g stroke="rgba(255,255,255,0.8)" strokeWidth="1.6" strokeLinecap="round">
              <path d="M0 150 H110 L146 186 V340 L102 384 H0" />
              <path d="M0 540 H96 L138 582 V720 L104 754 H0" />
              <path d="M1440 210 H1320 L1284 246 V410 L1328 454 H1440" />
              <path d="M1440 580 H1310 L1268 622 V760 L1308 800 H1440" />
            </g>
            <g stroke="rgba(244,114,182,0.52)" strokeWidth="1.4" strokeLinecap="round">
              <path d="M40 420 V480 L76 516 H148" />
              <path d="M1400 320 V380 L1362 418 H1290" />
            </g>
            {/* Pads & vias */}
            {[
              [146, 186, "#BAE6FD"],
              [102, 384, "#FFD6E8"],
              [138, 582, "#DDD6FE"],
              [1284, 246, "#DDD6FE"],
              [1328, 454, "#FFFFFF"],
              [1268, 622, "#BAE6FD"],
            ].map(([cx, cy, fill], i) => (
              <g key={i}>
                <circle
                  cx={cx as number}
                  cy={cy as number}
                  r="5.5"
                  fill={fill as string}
                  stroke="rgba(30,64,175,0.28)"
                  strokeWidth="1.3"
                />
                <circle
                  cx={cx as number}
                  cy={cy as number}
                  r="2.1"
                  fill="rgba(255,255,255,0.92)"
                />
              </g>
            ))}
            {!shouldReduceMotion && (
              <>
                <path
                  d="M0 150 H110 L146 186 V340 L102 384 H0"
                  stroke="#38BDF8"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  className="pcb-signal-line"
                />
                <path
                  d="M1440 210 H1320 L1284 246 V410 L1328 454 H1440"
                  stroke="#F472B6"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  className="pcb-signal-line pcb-signal-slow"
                />
                <path
                  d="M0 540 H96 L138 582 V720 L104 754 H0"
                  stroke="#A78BFA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="pcb-signal-line pcb-signal-slow"
                />
              </>
            )}
          </svg>
        </motion.div>

        {/* Rotating Wireframe Globe Y2K (shifts/rotates per active section) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: farX, y: farY }}
          animate={{ rotate: activeSectionIndex * 18 }}
          transition={{ type: "spring", stiffness: 60, damping: 20 }}
          className="pointer-events-none fixed top-[16%] right-[-92px] hidden h-[360px] w-[360px] opacity-32 lg:block"
        >
          <svg viewBox="0 0 260 260" className="h-full w-full" fill="none" aria-hidden="true">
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
              stroke="#FF9BCB"
              strokeWidth="2.8"
            />
          </svg>
        </motion.div>

        {/* Holographic CD / DVD Disc #1 (top-left) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: midX, y: midY }}
          className="pointer-events-none fixed top-[14%] left-[2.5%] hidden lg:block"
        >
          <div
            className={`aero-holo-cd relative flex h-28 w-28 items-center justify-center opacity-70 ${
              shouldReduceMotion ? "" : "aero-slow-spin"
            }`}
          >
            <div className="aero-holo-cd-hole h-8 w-8 rounded-full" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-full border border-white/55"
            />
          </div>
        </motion.div>

        {/* Holographic CD / DVD Disc #2 (bottom-right, xl+) */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: nearX, y: nearY }}
          className="pointer-events-none fixed right-[4%] bottom-[13%] hidden xl:block"
        >
          <div
            className={`aero-holo-cd relative flex h-20 w-20 items-center justify-center opacity-62 ${
              shouldReduceMotion ? "" : "aero-slow-spin-reverse"
            }`}
          >
            <div className="aero-holo-cd-hole h-6 w-6 rounded-full" />
          </div>
        </motion.div>

        {/* Translucent Faceted Prisms */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: nearX, y: farY }}
          className="pointer-events-none fixed bottom-[20%] left-[4%] hidden opacity-70 lg:block"
        >
          <div className={shouldReduceMotion ? "" : "aero-drift-slow"}>
            <GlassPrismSvg className="h-24 w-20" />
          </div>
        </motion.div>
        <motion.div
          style={shouldReduceMotion ? undefined : { x: midX, y: nearY }}
          className="pointer-events-none fixed top-[12%] right-[14%] hidden opacity-60 xl:block"
        >
          <div
            className={shouldReduceMotion ? "" : "aero-drift-slow"}
            style={{ animationDelay: "-5s" }}
          >
            <GlassPrismSvg className="h-18 w-16 rotate-12" />
          </div>
        </motion.div>

        {/* Liquid Chrome Spheres & Iridescent Bubbles */}
        <motion.div
          style={shouldReduceMotion ? undefined : { x: nearX, y: midY }}
          className="pointer-events-none fixed inset-0"
        >
          <div
            className={`aero-chrome-orb absolute top-[32%] left-[2%] hidden h-14 w-14 opacity-80 sm:block ${
              shouldReduceMotion ? "" : "aero-float-orb"
            }`}
          />
          <div
            className={`aero-chrome-orb absolute right-[2.5%] bottom-[34%] hidden h-11 w-11 opacity-78 md:block ${
              shouldReduceMotion ? "" : "aero-float-orb"
            }`}
            style={{ animationDelay: "-3.2s" }}
          />
          <div
            className={`aero-bubble absolute top-[18%] left-[26%] hidden h-20 w-20 sm:block ${
              shouldReduceMotion ? "" : "aero-float-orb"
            }`}
            style={{ animationDelay: "-1.6s" }}
          />
          <div
            className={`aero-bubble absolute right-[18%] bottom-[16%] hidden h-16 w-16 sm:block ${
              shouldReduceMotion ? "" : "aero-float-orb"
            }`}
            style={{ animationDelay: "-4.4s" }}
          />
          <div
            className={`aero-bubble absolute top-[58%] left-[12%] hidden h-12 w-12 md:block ${
              shouldReduceMotion ? "" : "aero-float-orb"
            }`}
            style={{ animationDelay: "-2.5s" }}
          />
        </motion.div>

        {/* Asynchronous Lens Flare Sparkles */}
        {LENS_FLARES.map((f, i) => (
          <div
            key={i}
            className={`pointer-events-none fixed hidden md:block ${
              shouldReduceMotion ? "" : "aero-flare-twinkle"
            }`}
            style={{
              top: f.top,
              left: f.left,
              animationDelay: f.delay,
            }}
          >
            <LensFlareStar size={f.size} color={f.color} />
          </div>
        ))}

        {/* Floating Technical Micro-Metadata (xl+ outer margins only) */}
        <div className="pointer-events-none fixed top-[70px] left-3 hidden flex-col gap-0.5 font-mono text-[8.5px] font-bold tracking-wider text-[#1E40AF]/52 select-none xl:flex">
          <span>SYS // BGA_77</span>
          <span className="text-[#0284C7]/58">
            0{activeSectionIndex + 1}/05 • {theme.coord.split(" // ")[0]}
          </span>
        </div>

        <div className="pointer-events-none fixed top-[70px] right-3 hidden flex-col items-end gap-0.5 font-mono text-[8.5px] font-bold tracking-wider text-[#9D174D]/48 select-none xl:flex">
          <span>48MHz // 01005</span>
          <span className="text-[#4C1D95]/52">KIRA_OS • 60FPS</span>
        </div>

        {/* Discrete vertical Japanese decorative labels */}
        <span className="jp-vertical pointer-events-none fixed top-44 left-3 hidden font-mono text-[10.5px] font-bold text-[#1E40AF]/42 drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] select-none xl:block">
          光る未来・精密修理
        </span>
        <span className="jp-vertical pointer-events-none fixed right-3 bottom-24 hidden font-mono text-[10.5px] font-bold text-[#9D174D]/40 drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] select-none xl:block">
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
