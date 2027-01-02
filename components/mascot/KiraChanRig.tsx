"use client";

import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { KiraMood, KiraPose } from "./kira-types";

export interface KiraChanRigProps {
  pose: KiraPose;
  mood: KiraMood;
  plane?: "back" | "front";
  variant?: "peek" | "float" | "top_peek";
  isSide?: boolean;
  className?: string;
}

const STROKE_HAIR = "#25447E";
const STROKE_DARK = "#263B7A";
const STROKE_SKIN = "#B06D68";
const STROKE_PLUM = "#6B3A5E";

const EASE_SOFT: [number, number, number, number] = [0.45, 0, 0.55, 1];

export function KiraChanRig({
  pose,
  mood,
  plane = "back",
  variant = "peek",
  isSide = false,
  className = "",
}: KiraChanRigProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const shouldReduceMotion = useReducedMotion();
  const [blinking, setBlinking] = useState(false);

  const shouldBlink = variant === "float" || variant === "top_peek" || plane === "back";

  useEffect(() => {
    if (!shouldBlink || shouldReduceMotion) {
      return;
    }
    let timer: number | undefined;
    let openTimer: number | undefined;
    let cancelled = false;

    const scheduleBlink = () => {
      const wait = 2900 + Math.random() * 2900;
      timer = window.setTimeout(() => {
        if (cancelled) return;
        setBlinking(true);
        openTimer = window.setTimeout(() => {
          if (cancelled) return;
          setBlinking(false);
          scheduleBlink();
        }, 125);
      }, wait);
    };

    scheduleBlink();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      if (openTimer) window.clearTimeout(openTimer);
    };
  }, [shouldBlink, shouldReduceMotion]);

  const gHair = `${uid}-hair`;
  const gHairDark = `${uid}-hair-d`;
  const gIris = `${uid}-iris`;
  const gSkin = `${uid}-skin`;
  const gCoat = `${uid}-coat`;
  const gLens = `${uid}-lens`;
  const gConsole = `${uid}-gb`;
  const gNand = `${uid}-nand`;
  const gHalo = `${uid}-halo`;
  const gShadow = `${uid}-drop`;
  const gClipTop = `${uid}-clip-top`;

  const headTilt =
    pose === "inspect_loupe" || pose === "inspect_bga"
      ? 6
      : pose === "wave_welcome" || pose === "proud_approve"
        ? -4
        : pose === "encourage_contact"
          ? 2
          : mood === "curious"
            ? 5
            : 0;

  const isSmilingClosed =
    mood === "proud" || (!shouldReduceMotion && blinking && mood !== "surprised");
  const isExcited = mood === "excited";
  const isFocused = mood === "focused";
  const isSurprised = mood === "surprised";

  const sharedDefs = (
    <defs>
      <linearGradient id={gHair} x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0%" stopColor="#B8F3FF" />
        <stop offset="42%" stopColor="#66D4F8" />
        <stop offset="82%" stopColor="#2DA6E0" />
        <stop offset="100%" stopColor="#BDB0FA" />
      </linearGradient>
      <linearGradient id={gHairDark} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3DAEE5" />
        <stop offset="70%" stopColor="#2B84C2" />
        <stop offset="100%" stopColor="#868EE0" />
      </linearGradient>
      <linearGradient id={gIris} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1E3A8A" />
        <stop offset="52%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#8BE0FF" />
      </linearGradient>
      <linearGradient id={gSkin} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF2EC" />
        <stop offset="100%" stopColor="#FAD5CB" />
      </linearGradient>
      <linearGradient id={gCoat} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E6F3FF" />
      </linearGradient>
      <radialGradient id={gLens} cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="rgba(255,255,255,0.92)" />
        <stop offset="45%" stopColor="rgba(186,230,253,0.48)" />
        <stop offset="100%" stopColor="rgba(56,189,248,0.28)" />
      </radialGradient>
      <linearGradient id={gConsole} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C4FBE0" />
        <stop offset="55%" stopColor="#86EFAC" />
        <stop offset="100%" stopColor="#60D3B8" />
      </linearGradient>
      <linearGradient id={gNand} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#DCFCE7" />
        <stop offset="50%" stopColor="#6EE7B7" />
        <stop offset="100%" stopColor="#22C55E" />
      </linearGradient>
      <linearGradient id={gHalo} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#F9A8D4" />
        <stop offset="100%" stopColor="#A78BFA" />
      </linearGradient>
      <filter id={gShadow} x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow
          dx="0"
          dy="3"
          stdDeviation="3"
          floodColor="#1E40AF"
          floodOpacity="0.24"
        />
      </filter>
      <clipPath id={gClipTop}>
        <rect x="-20" y="0" width="280" height="190" />
      </clipPath>
    </defs>
  );

  // Shared Head + Face + Hair + Wings renderer
  const renderHead = (tiltDeg: number) => (
    <motion.g
      style={{ transformOrigin: "120px 108px" }}
      animate={
        shouldReduceMotion
          ? { rotate: tiltDeg }
          : { rotate: [tiltDeg - 1.4, tiltDeg + 1.4, tiltDeg - 1.4] }
      }
      transition={{ duration: 5.2, repeat: Infinity, ease: EASE_SOFT }}
    >
      {/* Left Articulated Twintail */}
      <motion.g
        style={{ transformOrigin: "78px 66px" }}
        animate={shouldReduceMotion ? undefined : { rotate: [-2.8, 3.2, -2.8] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: EASE_SOFT }}
      >
        <path
          d="M78 60 C52 58, 34 80, 39 112 C40 122, 47 132, 55 138 C50 122, 55 110, 62 110 C59 119, 63 130, 69 134 C66 118, 70 96, 79 84 Z"
          fill={`url(#${gHair})`}
          stroke={STROKE_HAIR}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M64 68 C52 78, 47 92, 49 106"
          stroke="rgba(255,255,255,0.78)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Right Articulated Twintail */}
      <motion.g
        style={{ transformOrigin: "162px 66px" }}
        animate={shouldReduceMotion ? undefined : { rotate: [3.2, -2.4, 3.2] }}
        transition={{ duration: 4.7, repeat: Infinity, ease: EASE_SOFT, delay: 0.35 }}
      >
        <path
          d="M162 60 C188 58, 206 80, 201 112 C200 122, 193 132, 185 138 C190 122, 185 110, 178 110 C181 119, 177 130, 171 134 C174 118, 170 96, 161 84 Z"
          fill={`url(#${gHair})`}
          stroke={STROKE_HAIR}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M176 68 C188 78, 193 92, 191 106"
          stroke="rgba(255,255,255,0.78)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </motion.g>

      {/* Angel Wing Hairclips + Pastel Ribbons */}
      <g transform="translate(76 54) rotate(-18)">
        <path
          d="M0 4 C-10 -12, -24 -10, -21 2 C-26 6, -21 14, -10 12 C-4 15, 2 11, 0 4 Z"
          fill="#FFFFFF"
          stroke={STROKE_HAIR}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M-4 5 C-11 2, -16 3, -18 5" stroke="#BAE6FD" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="2" cy="8" r="4" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.3" />
      </g>
      <g transform="translate(164 54) rotate(18)">
        <path
          d="M0 4 C10 -12, 24 -10, 21 2 C26 6, 21 14, 10 12 C4 15, -2 11, 0 4 Z"
          fill="#FFFFFF"
          stroke={STROKE_HAIR}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M4 5 C11 2, 16 3, 18 5" stroke="#BAE6FD" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="-2" cy="8" r="4" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.3" />
      </g>

      {/* Hair Crown Back Layer */}
      <path
        d="M75 78 C72 28, 168 28, 165 78 C166 104, 152 118, 120 118 C88 118, 74 104, 75 78 Z"
        fill={`url(#${gHairDark})`}
        stroke={STROKE_HAIR}
        strokeWidth="2.2"
      />

      {/* Ears */}
      <ellipse cx="83" cy="84" rx="5.5" ry="7.5" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.5" />
      <ellipse cx="157" cy="84" rx="5.5" ry="7.5" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.5" />

      {/* Face */}
      <path
        d="M84 74 C84 50, 156 50, 156 74 C156 100, 140 114, 120 114 C100 114, 84 100, 84 74 Z"
        fill={`url(#${gSkin})`}
        stroke={STROKE_SKIN}
        strokeWidth="1.8"
      />

      {/* Expressive Eyebrows */}
      {isFocused ? (
        <>
          <path d="M97 71 Q104 72 110 74" stroke={STROKE_HAIR} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M143 71 Q136 72 130 74" stroke={STROKE_HAIR} strokeWidth="2.1" strokeLinecap="round" />
        </>
      ) : isSurprised ? (
        <>
          <path d="M96 67 Q104 63 111 67" stroke={STROKE_HAIR} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M129 67 Q136 63 144 67" stroke={STROKE_HAIR} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M96 69 Q103 66 110 69" stroke={STROKE_HAIR} strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
          <path d="M130 69 Q137 66 144 69" stroke={STROKE_HAIR} strokeWidth="1.7" strokeLinecap="round" opacity="0.82" />
        </>
      )}

      {/* Eyes */}
      <EyesGroup
        cxLeft={103}
        cxRight={137}
        cy={84}
        blinking={isSmilingClosed}
        excited={isExcited}
        focused={isFocused}
        surprised={isSurprised}
        irisId={gIris}
      />

      {/* Blush */}
      <ellipse cx="94" cy="95" rx="6.5" ry="3.2" fill="#FF9BCB" opacity="0.54" />
      <ellipse cx="146" cy="95" rx="6.5" ry="3.2" fill="#FF9BCB" opacity="0.54" />
      <path d="M119.5 91.5 Q120.5 92.8 119.8 93.4" stroke="#B06D68" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />

      {/* Mouth */}
      <MouthGroup cx={120} cy={100} mood={mood} />

      {/* Bangs */}
      <path
        d="M74 82 C70 28, 170 28, 166 82 L160 112 C156 102, 155 88, 152 74 C146 66, 141 62, 136 74 C132 62, 128 58, 121 75 C115 58, 108 60, 104 75 C98 63, 92 65, 88 76 C85 88, 84 102, 80 112 Z"
        fill={`url(#${gHair})`}
        stroke={STROKE_HAIR}
        strokeWidth="2.1"
        strokeLinejoin="round"
      />

      {/* Ahoge curl */}
      <motion.path
        d="M118 39 C114 24, 128 19, 131 30 C125 28, 122 33, 122 40"
        fill={`url(#${gHair})`}
        stroke={STROKE_HAIR}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transformOrigin: "120px 39px" }}
        animate={shouldReduceMotion ? undefined : { rotate: [-4, 6, -4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: EASE_SOFT }}
      />

      {/* Frutiger Aero glossy hair halo */}
      <path
        d="M90 50 C108 40, 134 40, 150 50"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="102" cy="48" r="2.6" fill="rgba(255,255,255,0.95)" />
      <circle cx="144" cy="54" r="2.1" fill="rgba(255,255,255,0.88)" />
    </motion.g>
  );

  // Shared futuristic lab coat torso + headphones
  const renderLabTorso = () => (
    <g>
      <path
        d="M84 115 L156 115 C166 132, 168 156, 162 178 L78 178 C72 156, 74 132, 84 115 Z"
        fill={`url(#${gCoat})`}
        stroke={STROKE_DARK}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* T-shirt inner with pastel pink collar */}
      <path d="M106 115 L120 129 L134 115 L134 176 L106 176 Z" fill="#FFF7FA" />
      <path d="M107 115 Q120 126 133 115" fill="none" stroke="#FF85C0" strokeWidth="3.2" strokeLinecap="round" />
      {/* Tiny Y2K ribbon bow at collar */}
      <g transform="translate(120 127)">
        <path d="M0 0 L-8 -4 L-7 5 Z" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M0 0 L8 -4 L7 5 Z" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="0" cy="0.5" r="2.6" fill="#FFD6E8" stroke={STROKE_PLUM} strokeWidth="1.1" />
      </g>
      {/* Cobalt blue lapels */}
      <path d="M106 115 L94 130 L108 152 L106 178" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M134 115 L146 130 L132 152 L134 178" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Pocket trim */}
      <rect x="137" y="142" width="15" height="11" rx="2" fill="#FFFFFF" stroke={STROKE_DARK} strokeWidth="1.2" />
      <line x1="137" y1="145" x2="152" y2="145" stroke="#FF85C0" strokeWidth="2.4" />
      <circle cx="93" cy="146" r="2.4" fill="#FF85C0" stroke={STROKE_PLUM} strokeWidth="0.9" />
      {/* Sky-blue over-ear headphones around neck */}
      <path d="M98 118 Q120 132 142 118" stroke={STROKE_DARK} strokeWidth="4.2" strokeLinecap="round" fill="none" />
      <path d="M98 118 Q120 132 142 118" stroke="#7DD3FC" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="96" cy="122" rx="7.5" ry="9.5" transform="rotate(-16 96 122)" fill="#5ECDF6" stroke={STROKE_DARK} strokeWidth="1.9" />
      <ellipse cx="95.5" cy="122" rx="3.5" ry="5" transform="rotate(-16 95.5 122)" fill="#E0F2FE" />
      <ellipse cx="144" cy="122" rx="7.5" ry="9.5" transform="rotate(16 144 122)" fill="#5ECDF6" stroke={STROKE_DARK} strokeWidth="1.9" />
      <ellipse cx="144.5" cy="122" rx="3.5" ry="5" transform="rotate(16 144.5 122)" fill="#E0F2FE" />
      {/* Neck */}
      <rect x="113" y="106" width="14" height="14" rx="4" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.4" />
    </g>
  );

  const renderProps = () => (
    <>
      {pose === "wave_welcome" && (
        <>
          <motion.g
            style={{ transformOrigin: "184px 112px" }}
            animate={shouldReduceMotion ? undefined : { rotate: [-10, 14, -10] }}
            transition={{ duration: 1.45, repeat: Infinity, ease: EASE_SOFT }}
          >
            <path d="M160 124 C172 114, 180 106, 186 100 L194 109 C187 120, 174 134, 162 140 Z" fill={`url(#${gCoat})`} stroke={STROKE_DARK} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M174 106 L193 114 L189 124 L170 116 Z" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.9" strokeLinejoin="round" />
            <path
              d="M175 106 C172 95, 175 84, 180 84 C184 84, 183 92, 185 83 C188 79, 193 80, 191 90 C193 83, 198 84, 196 93 C199 88, 203 91, 199 101 C197 109, 192 114, 185 113 C178 112, 175 109, 175 106 Z"
              fill={`url(#${gSkin})`}
              stroke={STROKE_SKIN}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </motion.g>
          <SparkleBurst x={208} y={70} color="#FF85C0" reduced={Boolean(shouldReduceMotion)} />
          <SparkleBurst x={52} y={74} color="#38BDF8" size={0.75} delay={0.5} reduced={Boolean(shouldReduceMotion)} />
        </>
      )}

      {pose === "inspect_loupe" && (
        <>
          <motion.g
            style={{ transformOrigin: "172px 136px" }}
            animate={
              shouldReduceMotion
                ? undefined
                : { x: [0, -5, 2, 0], y: [0, -3, 2, 0], rotate: [-4, 4, -2, -4] }
            }
            transition={{ duration: 4.8, repeat: Infinity, ease: EASE_SOFT }}
          >
            <line x1="166" y1="146" x2="180" y2="168" stroke="#3B82F6" strokeWidth="8" strokeLinecap="round" />
            <line x1="166" y1="146" x2="180" y2="168" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="154" cy="126" r="21" fill={`url(#${gLens})`} stroke="#1E40AF" strokeWidth="3.8" />
            <circle cx="154" cy="126" r="17" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.9" />
            <path d="M143 121 C146 114, 154 111, 161 114" stroke="rgba(255,255,255,0.92)" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M147 131 H153 L156 127 H162" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
            <circle cx="156" cy="127" r="2.1" fill="#FDE68A" stroke="#D97706" strokeWidth="0.9" />
            <path d="M161 143 C170 140, 178 144, 177 154 C176 161, 167 162, 160 156 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.7" />
          </motion.g>
          <SparkleBurst x={186} y={102} color="#38BDF8" size={0.75} reduced={Boolean(shouldReduceMotion)} />
        </>
      )}

      {pose === "inspect_bga" && (
        <>
          <motion.g
            animate={shouldReduceMotion ? undefined : { y: [0, -3, 0], rotate: [-1.5, 2, -1.5] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: EASE_SOFT }}
            style={{ transformOrigin: "162px 134px" }}
          >
            <path d="M180 152 L156 126" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M186 147 L166 124" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            <path d="M180 152 L188 160" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="146" y="112" width="24" height="24" rx="4" fill="#EDE9FE" stroke="#5B21B6" strokeWidth="1.8" />
            <rect x="151" y="117" width="14" height="14" rx="2" fill="#1E293B" />
            {[150, 155, 160, 165].map((bx) =>
              [116, 132].map((by) => (
                <circle key={`${bx}-${by}`} cx={bx} cy={by} r="1.2" fill="#FDE68A" />
              ))
            )}
            <path d="M168 142 C176 138, 186 142, 184 152 C182 159, 173 160, 167 154 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.7" />
          </motion.g>
          <SparkleBurst x={136} y={104} color="#A78BFA" size={0.78} reduced={Boolean(shouldReduceMotion)} />
        </>
      )}

      {pose === "inspect_data" && (
        <motion.g
          animate={shouldReduceMotion ? undefined : { y: [0, -3.5, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: EASE_SOFT }}
        >
          <rect x="144" y="118" width="28" height="32" rx="4" fill={`url(#${gNand})`} stroke="#166534" strokeWidth="1.9" />
          <rect x="149" y="124" width="18" height="16" rx="2" fill="#0F172A" />
          {[149, 155, 161, 167].map((px) => (
            <rect key={px} x={px - 1} y="114" width="2.6" height="4.5" rx="0.8" fill="#E2E8F0" stroke="#166534" strokeWidth="0.6" />
          ))}
          <circle cx="158" cy="132" r="2.6" fill="#86EFAC" />
          {!shouldReduceMotion && (
            <>
              <motion.circle cx="151" cy="108" r="2.2" fill="#4ADE80" animate={{ y: [0, -14, -22], opacity: [0.9, 0.7, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }} />
              <motion.circle cx="165" cy="110" r="1.8" fill="#7DD3FC" animate={{ y: [0, -16, -24], opacity: [0.9, 0.65, 0] }} transition={{ duration: 2.6, repeat: Infinity, delay: 0.7, ease: "easeOut" }} />
            </>
          )}
          <path d="M140 144 C150 141, 174 141, 177 148 C178 156, 170 159, 146 157 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.7" />
        </motion.g>
      )}

      {pose === "play_console" && (
        <>
          <motion.g
            animate={shouldReduceMotion ? undefined : { y: [0, -2.5, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: EASE_SOFT }}
            style={{ transformOrigin: "120px 146px" }}
          >
            <g transform="translate(96 128) rotate(-6)">
              <rect x="0" y="0" width="48" height="56" rx="7" fill={`url(#${gConsole})`} stroke={STROKE_DARK} strokeWidth="2.1" />
              <rect x="6" y="6" width="36" height="24" rx="3.5" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.4" />
              <rect x="9.5" y="9.5" width="29" height="17" rx="2" fill="#BAE6FD" stroke="#1E40AF" strokeWidth="1" />
              <path d="M11 11 L24 11 L15 24 L11 24 Z" fill="rgba(255,255,255,0.65)" />
              <path d="M15 36 V46 M10 41 H20" stroke="#1E40AF" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="32" cy="43" r="3" fill="#FF85C0" stroke={STROKE_PLUM} strokeWidth="1" />
              <circle cx="39" cy="39" r="3" fill="#FF85C0" stroke={STROKE_PLUM} strokeWidth="1" />
            </g>
            <path d="M84 146 C93 142, 102 146, 101 156 C100 162, 91 163, 84 158 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.7" />
            <path d="M156 146 C147 142, 138 146, 139 156 C140 162, 149 163, 156 158 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.7" />
          </motion.g>
          <SparkleBurst x={166} y={114} color="#FF85C0" size={0.8} reduced={Boolean(shouldReduceMotion)} />
        </>
      )}

      {pose === "proud_approve" && (
        <>
          <motion.g
            style={{ transformOrigin: "180px 118px" }}
            animate={shouldReduceMotion ? undefined : { rotate: [-4, 5, -4], y: [0, -2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: EASE_SOFT }}
          >
            <path d="M172 109 L190 116 L186 125 L168 118 Z" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.8" strokeLinejoin="round" />
            <path
              d="M178 103 L172 83 C171 79, 177 77, 179 82 L183 98 L188 81 C190 76, 196 79, 194 84 L189 104 C190 111, 185 115, 179 113 C174 111, 175 106, 178 103 Z"
              fill={`url(#${gSkin})`}
              stroke={STROKE_SKIN}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </motion.g>
          <SparkleBurst x={202} y={76} color="#FF85C0" reduced={Boolean(shouldReduceMotion)} />
          <SparkleBurst x={66} y={66} color="#86EFAC" size={0.78} delay={0.4} reduced={Boolean(shouldReduceMotion)} />
        </>
      )}

      {pose === "encourage_contact" && (
        <g transform="translate(182 102)">
          <motion.g
            style={{ transformOrigin: "13px 9px" }}
            animate={shouldReduceMotion ? { rotate: 8 } : { y: [0, -5, 0], rotate: [6, 11, 6] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: EASE_SOFT }}
          >
            <rect x="0" y="0" width="28" height="19" rx="3.5" fill="#FFF0F7" stroke="#BE185D" strokeWidth="1.7" />
            <path d="M1.5 2 L14 11.5 L26.5 2" stroke="#EC4899" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
            <circle cx="14" cy="10.5" r="2.2" fill="#FF85C0" />
          </motion.g>
        </g>
      )}
    </>
  );

  // ================== VARIANT 1: TOP-BAR PEEK (hangs under fixed Top OS Bar) ==================
  if (variant === "top_peek") {
    return (
      <svg
        viewBox="0 0 240 132"
        className={`overflow-visible ${className}`}
        aria-hidden="true"
        fill="none"
      >
        {sharedDefs}
        <g clipPath={`url(#${gClipTop})`} filter={`url(#${gShadow})`}>
          <motion.g
            animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: EASE_SOFT }}
          >
            {/* Head emerging directly from under the Top OS Bar */}
            <g transform="translate(0 -34)">{renderHead(headTilt)}</g>
          </motion.g>

          {/* Hands gripping the bottom glowing edge of the Top OS Bar (y = 0..15) */}
          <g transform="translate(64 4)">
            <rect x="-10" y="-6" width="20" height="8" rx="2.5" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.5" />
            <path d="M-11 -1 C-11 -5, 11 -5, 11 -1 C12 7, 8 11, 0 11 C-8 11, -12 7, -11 -1 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.8" />
            <line x1="-4.5" y1="3" x2="-4.5" y2="9.5" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="0" y1="3.5" x2="0" y2="9.8" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="4.5" y1="3" x2="4.5" y2="9.5" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <g transform="translate(176 4)">
            <rect x="-10" y="-6" width="20" height="8" rx="2.5" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.5" />
            <path d="M-11 -1 C-11 -5, 11 -5, 11 -1 C12 7, 8 11, 0 11 C-8 11, -12 7, -11 -1 Z" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.8" />
            <line x1="-4.5" y1="3" x2="-4.5" y2="9.5" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="0" y1="3.5" x2="0" y2="9.8" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="4.5" y1="3" x2="4.5" y2="9.5" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
          </g>

          <SparkleBurst x={204} y={42} color="#FF85C0" size={0.7} reduced={Boolean(shouldReduceMotion)} />
          <SparkleBurst x={36} y={54} color="#38BDF8" size={0.62} delay={0.6} reduced={Boolean(shouldReduceMotion)} />
        </g>
      </svg>
    );
  }

  // ================== VARIANT 2: FULL-BODY LEVITATING Y2K MASCOT ==================
  if (variant === "float") {
    return (
      <svg
        viewBox="0 0 240 296"
        className={`overflow-visible ${className}`}
        aria-hidden="true"
        fill="none"
      >
        {sharedDefs}

        {/* Floating holographic ring under boots */}
        <motion.g
          animate={shouldReduceMotion ? undefined : { scale: [0.94, 1.05, 0.94], opacity: [0.58, 0.85, 0.58] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: EASE_SOFT }}
          style={{ transformOrigin: "120px 268px" }}
        >
          <ellipse cx="120" cy="268" rx="54" ry="12" fill="rgba(56,189,248,0.16)" stroke={`url(#${gHalo})`} strokeWidth="2.4" />
          <ellipse cx="120" cy="268" rx="34" ry="6.5" fill="rgba(255,255,255,0.45)" />
        </motion.g>

        <motion.g
          filter={`url(#${gShadow})`}
          animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: EASE_SOFT }}
        >
          {/* Back hair mass */}
          <path
            d="M78 86 C70 120, 74 152, 86 168 L154 168 C166 152, 170 120, 162 86 Z"
            fill={`url(#${gHairDark})`}
            stroke={STROKE_HAIR}
            strokeWidth="2"
          />

          {/* Legs + chunky Y2K slouch socks & blue-white sneakers (inspired by references) */}
          <motion.g
            style={{ transformOrigin: "102px 198px" }}
            animate={shouldReduceMotion ? undefined : { rotate: [-2.5, 3, -2.5] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: EASE_SOFT }}
          >
            {/* Thigh */}
            <rect x="93" y="192" width="18" height="24" rx="8" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.6" />
            {/* Slouch sock white with cyan cross */}
            <path d="M89 212 C88 228, 86 236, 87 242 L114 242 C115 236, 114 224, 113 212 Z" fill="#FFFFFF" stroke={STROKE_DARK} strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="90" y1="215" x2="112" y2="215" stroke="#38BDF8" strokeWidth="3" />
            <path d="M97 224 H105 M101 220 V228" stroke="#38BDF8" strokeWidth="2.1" strokeLinecap="round" />
            {/* Chunky Y2K sneaker */}
            <path d="M82 242 C81 236, 116 236, 117 244 L117 254 C116 258, 82 258, 81 254 Z" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M83 250 H116" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M90 241 L98 245 M104 241 L110 245" stroke="#E0F2FE" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          <motion.g
            style={{ transformOrigin: "138px 198px" }}
            animate={shouldReduceMotion ? undefined : { rotate: [3, -2.5, 3] }}
            transition={{ duration: 3.6, repeat: Infinity, delay: 0.3, ease: EASE_SOFT }}
          >
            <rect x="129" y="192" width="18" height="24" rx="8" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.6" />
            <path d="M127 212 C126 228, 125 236, 126 242 L153 242 C154 236, 152 224, 151 212 Z" fill="#FFFFFF" stroke={STROKE_DARK} strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="128" y1="215" x2="150" y2="215" stroke="#FF85C0" strokeWidth="3" />
            <path d="M135 224 H143 M139 220 V228" stroke="#38BDF8" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M123 244 C124 236, 159 236, 158 242 L159 254 C158 258, 124 258, 123 254 Z" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M124 250 H157" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M130 245 L136 241 M142 245 L150 241" stroke="#E0F2FE" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          {/* Pleated lavender/cobalt Y2K skirt + glossy ring belt */}
          <path
            d="M84 174 L156 174 L167 201 Q120 207 73 201 Z"
            fill="#93C5FD"
            stroke={STROKE_DARK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M84 174 L156 174 L164 196 Q120 201 76 196 Z" fill="#C4B5FD" opacity="0.55" />
          <line x1="98" y1="176" x2="91" y2="201" stroke="#25447E" strokeWidth="1.3" opacity="0.5" />
          <line x1="112" y1="176" x2="108" y2="203" stroke="#25447E" strokeWidth="1.3" opacity="0.5" />
          <line x1="128" y1="176" x2="132" y2="203" stroke="#25447E" strokeWidth="1.3" opacity="0.5" />
          <line x1="142" y1="176" x2="149" y2="201" stroke="#25447E" strokeWidth="1.3" opacity="0.5" />
          {/* Belt */}
          <rect x="82" y="171" width="76" height="8" rx="4" fill="#1E40AF" stroke="#0B3A8A" strokeWidth="1.2" />
          <circle cx="120" cy="175" r="5" fill="#E0F2FE" stroke="#1E40AF" strokeWidth="1.6" />

          {/* Left resting sleeve/hand */}
          <path d="M80 128 C68 142, 62 158, 66 172 L78 172 C76 160, 80 148, 86 140 Z" fill={`url(#${gCoat})`} stroke={STROKE_DARK} strokeWidth="2" strokeLinejoin="round" />
          <rect x="64" y="167" width="15" height="6" rx="2.5" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.4" />
          <ellipse cx="71.5" cy="179" rx="7" ry="8" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.6" />

          {/* Right sleeve (hidden if waving/approving which draws its own) */}
          {pose !== "wave_welcome" && pose !== "proud_approve" && (
            <>
              <path d="M160 128 C172 142, 178 158, 174 172 L162 172 C164 160, 160 148, 154 140 Z" fill={`url(#${gCoat})`} stroke={STROKE_DARK} strokeWidth="2" strokeLinejoin="round" />
              <rect x="161" y="167" width="15" height="6" rx="2.5" fill="#3B82F6" stroke={STROKE_DARK} strokeWidth="1.4" />
              <ellipse cx="168.5" cy="179" rx="7" ry="8" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.6" />
            </>
          )}

          {/* Futuristic lab coat torso + headphones */}
          {renderLabTorso()}

          {/* Head & expressions */}
          {renderHead(headTilt)}

          {/* Poses & Props */}
          {renderProps()}
        </motion.g>
      </svg>
    );
  }

  // ================== VARIANT 3: LEGACY PEEK FALLBACK (isSide or split plane) ==================
  if (isSide) {
    return (
      <svg
        viewBox="0 0 176 220"
        className={`overflow-visible ${className}`}
        aria-hidden="true"
        fill="none"
      >
        {sharedDefs}
        <g transform="translate(0 16)">{renderHead(12)}</g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 220"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
      fill="none"
    >
      {sharedDefs}
      {plane === "back" ? (
        <g>
          {renderLabTorso()}
          {renderHead(headTilt)}
        </g>
      ) : (
        <g filter={`url(#${gShadow})`}>{renderProps()}</g>
      )}
    </svg>
  );
}

function EyesGroup({
  cxLeft,
  cxRight,
  cy,
  blinking,
  excited,
  focused,
  surprised,
  irisId,
}: {
  cxLeft: number;
  cxRight: number;
  cy: number;
  blinking: boolean;
  excited: boolean;
  focused: boolean;
  surprised: boolean;
  irisId: string;
}) {
  if (blinking) {
    return (
      <>
        <path
          d={`M${cxLeft - 8} ${cy + 2} Q${cxLeft} ${cy - 5.5} ${cxLeft + 8} ${cy + 2}`}
          stroke={STROKE_HAIR}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d={`M${cxRight - 8} ${cy + 2} Q${cxRight} ${cy - 5.5} ${cxRight + 8} ${cy + 2}`}
          stroke={STROKE_HAIR}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </>
    );
  }

  const ry = focused ? 8.2 : surprised ? 10.6 : 9.6;

  return (
    <>
      {[cxLeft, cxRight].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx="8.8" ry={ry} fill="#FFFFFF" stroke={STROKE_HAIR} strokeWidth="1.2" />
          <ellipse cx={cx} cy={cy + 0.8} rx="7.2" ry={ry - 1.3} fill={`url(#${irisId})`} />
          <ellipse cx={cx} cy={cy + 0.8} rx="3.5" ry={ry - 5.1} fill="#0F172A" />
          <path
            d={`M${cx - 4.8} ${cy + 5} Q${cx} ${cy + 8.6} ${cx + 4.8} ${cy + 5}`}
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
          {excited ? (
            <path
              d={`M${cx - 3.2} ${cy - 3.5} L${cx - 1.6} ${cy - 0.8} L${cx + 1.2} ${cy - 0.2} L${cx - 1.6} ${cy + 0.6} L${cx - 3.2} ${cy + 3.2} L${cx - 4.8} ${cy + 0.6} L${cx - 7.4} ${cy - 0.2} L${cx - 4.8} ${cy - 0.8} Z`}
              fill="#FFFFFF"
            />
          ) : (
            <circle cx={cx - 2.6} cy={cy - 3.2} r="2.8" fill="#FFFFFF" />
          )}
          <circle cx={cx + 2.8} cy={cy + 2.6} r="1.4" fill="#FFFFFF" opacity="0.95" />
          <path
            d={`M${cx - 9.4} ${cy - 2.2} Q${cx} ${cy - ry - 2.5} ${cx + 9.4} ${cy - 2.2}`}
            stroke="#1E2B5C"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      ))}
    </>
  );
}

function MouthGroup({
  cx,
  cy,
  mood,
}: {
  cx: number;
  cy: number;
  mood: KiraMood;
}) {
  if (mood === "focused") {
    return (
      <path
        d={`M${cx - 3.5} ${cy} Q${cx} ${cy + 1.2} ${cx + 3.5} ${cy}`}
        stroke="#9D174D"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    );
  }
  if (mood === "surprised") {
    return (
      <ellipse cx={cx} cy={cy + 1} rx="3.2" ry="4.2" fill="#FDA4AF" stroke="#9D174D" strokeWidth="1.6" />
    );
  }
  if (mood === "excited" || mood === "welcoming") {
    return (
      <path
        d={`M${cx - 6.5} ${cy - 1.5} Q${cx} ${cy - 0.5} ${cx + 6.5} ${cy - 1.5} Q${cx + 5.5} ${cy + 6.5} ${cx} ${cy + 6.8} Q${cx - 5.5} ${cy + 6.5} ${cx - 6.5} ${cy - 1.5} Z`}
        fill="#F472B6"
        stroke="#9D174D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    );
  }
  if (mood === "curious") {
    return (
      <path
        d={`M${cx - 4.2} ${cy + 0.5} Q${cx - 1.2} ${cy + 3.2} ${cx + 1.2} ${cy + 0.8} Q${cx + 3.2} ${cy + 3} ${cx + 4.8} ${cy + 0.2}`}
        stroke="#9D174D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    );
  }
  return (
    <path
      d={`M${cx - 5.5} ${cy - 0.5} Q${cx} ${cy + 5.4} ${cx + 5.5} ${cy - 0.5}`}
      stroke="#9D174D"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

function SparkleBurst({
  x,
  y,
  color,
  size = 1,
  delay = 0,
  reduced = false,
}: {
  x: number;
  y: number;
  color: string;
  size?: number;
  delay?: number;
  reduced?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g
        initial={false}
        animate={
          reduced
            ? { scale: size, opacity: 0.9 }
            : { scale: [size * 0.85, size * 1.18, size * 0.85], opacity: [0.7, 1, 0.7] }
        }
        transition={{ duration: 2.3, repeat: Infinity, delay, ease: EASE_SOFT }}
      >
        <path
          d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4 Z"
          fill={color}
        />
        <circle cx="0" cy="0" r="1.8" fill="#FFFFFF" />
      </motion.g>
    </g>
  );
}
