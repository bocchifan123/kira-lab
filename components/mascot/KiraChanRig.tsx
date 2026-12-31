"use client";

import React, { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { KiraMood, KiraPose } from "./kira-types";

export interface KiraChanRigProps {
  pose: KiraPose;
  mood: KiraMood;
  plane: "back" | "front";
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
  plane,
  isSide = false,
  className = "",
}: KiraChanRigProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const shouldReduceMotion = useReducedMotion();
  const [blinking, setBlinking] = useState(false);

  // Natural randomized blinking (only needed on back plane where eyes live)
  useEffect(() => {
    if (plane !== "back" || shouldReduceMotion) {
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
  }, [plane, shouldReduceMotion]);

  const gHair = `${uid}-hair`;
  const gHairDark = `${uid}-hair-d`;
  const gIris = `${uid}-iris`;
  const gSkin = `${uid}-skin`;
  const gCoat = `${uid}-coat`;
  const gLens = `${uid}-lens`;
  const gConsole = `${uid}-gb`;
  const gNand = `${uid}-nand`;
  const gShadow = `${uid}-drop`;
  const gClipBack = `${uid}-clip-back`;
  const gClipSide = `${uid}-clip-side`;

  const headTilt =
    pose === "inspect_loupe" || pose === "inspect_bga"
      ? 6
      : pose === "curious_side"
        ? 11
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

  // Dedicated side-edge peeking rig (desktop modals)
  if (isSide) {
    return (
      <svg
        viewBox="0 0 176 220"
        className={`overflow-visible ${className}`}
        aria-hidden="true"
        fill="none"
      >
        <defs>
          <linearGradient id={gHair} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#B8F3FF" />
            <stop offset="48%" stopColor="#5ECDF6" />
            <stop offset="86%" stopColor="#2EA8E2" />
            <stop offset="100%" stopColor="#B8A9F9" />
          </linearGradient>
          <linearGradient id={gHairDark} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#359DD6" />
            <stop offset="100%" stopColor="#7C85E0" />
          </linearGradient>
          <linearGradient id={gIris} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="52%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>
          <linearGradient id={gSkin} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0E9" />
            <stop offset="100%" stopColor="#FCD8CE" />
          </linearGradient>
          <linearGradient id={gCoat} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6F3FF" />
          </linearGradient>
          <filter id={gShadow} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx="-2"
              dy="2"
              stdDeviation="2.2"
              floodColor="#1E40AF"
              floodOpacity="0.22"
            />
          </filter>
          <clipPath id={gClipSide}>
            {/* Keep body clipped behind window edge x = 32 */}
            <rect x="28" y="-20" width="160" height="260" />
          </clipPath>
        </defs>

        {plane === "back" ? (
          <g clipPath={`url(#${gClipSide})`}>
            <motion.g
              style={{ transformOrigin: "30px 116px" }}
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: [20, 23, 20], x: [0, 2, 0] }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: EASE_SOFT }}
            >
              {/* Shoulder/coat emerging from window right edge */}
              <g transform="translate(8, 22)">
                <path
                  d="M28 118 C48 118, 68 126, 74 144 C64 152, 46 156, 28 156 Z"
                  fill={`url(#${gCoat})`}
                  stroke={STROKE_DARK}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M28 122 L46 138 L38 148 L28 140 Z"
                  fill="#3B82F6"
                  stroke={STROKE_DARK}
                  strokeWidth="1.6"
                />
                {/* Headphones on neck */}
                <ellipse cx="48" cy="120" rx="9" ry="7" fill="#7DD3FC" stroke={STROKE_DARK} strokeWidth="1.8" />
                <ellipse cx="48" cy="120" rx="4.5" ry="3.5" fill="#E0F2FE" />
                {/* Twintails */}
                <path
                  d="M24 68 C2 64, -8 92, 2 118 C12 108, 18 100, 24 98 Z"
                  fill={`url(#${gHairDark})`}
                  stroke={STROKE_HAIR}
                  strokeWidth="2"
                />
                <path
                  d="M84 62 C108 58, 120 88, 108 116 C98 104, 92 94, 84 90 Z"
                  fill={`url(#${gHair})`}
                  stroke={STROKE_HAIR}
                  strokeWidth="2"
                />
                {/* Hair back */}
                <path
                  d="M20 74 C18 32, 92 26, 94 74 C96 106, 82 118, 56 118 C32 118, 18 106, 20 74 Z"
                  fill={`url(#${gHairDark})`}
                  stroke={STROKE_HAIR}
                  strokeWidth="2.2"
                />
                {/* Angel wing hairclip */}
                <path
                  d="M82 52 C92 40, 104 42, 101 52 C106 54, 103 61, 93 60 C86 62, 81 58, 82 52 Z"
                  fill="#FFFFFF"
                  stroke={STROKE_HAIR}
                  strokeWidth="1.8"
                />
                {/* Pastel bow */}
                <circle cx="80" cy="56" r="3" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.2" />
                {/* Face */}
                <path
                  d="M31 74 C31 54, 83 54, 83 74 C83 99, 71 111, 57 111 C43 111, 31 99, 31 74 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                />
                {/* Eyes */}
                <EyesGroup
                  cxLeft={46}
                  cxRight={69}
                  cy={84}
                  blinking={isSmilingClosed}
                  excited={isExcited}
                  focused={isFocused}
                  surprised={isSurprised}
                  irisId={gIris}
                />
                {/* Blush */}
                <ellipse cx="40" cy="94" rx="5" ry="2.6" fill="#FF9BCB" opacity="0.55" />
                <ellipse cx="75" cy="94" rx="5" ry="2.6" fill="#FF9BCB" opacity="0.55" />
                {/* Mouth */}
                <MouthGroup cx={57} cy={98} mood={mood} />
                {/* Bangs */}
                <path
                  d="M20 74 C20 34, 92 30, 94 74 C88 64, 80 57, 74 72 C70 60, 62 56, 57 74 C52 57, 44 58, 38 73 C34 61, 26 62, 20 74 Z"
                  fill={`url(#${gHair})`}
                  stroke={STROKE_HAIR}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                {/* Aero halo highlight */}
                <path
                  d="M36 47 C48 40, 68 40, 79 48"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              </g>
            </motion.g>
          </g>
        ) : (
          <g filter={`url(#${gShadow})`}>
            {/* Hands gripping vertical right frame edge at x = 32 */}
            <path
              d="M25 82 C36 80, 44 86, 43 96 C42 103, 34 106, 25 103 Z"
              fill={`url(#${gSkin})`}
              stroke={STROKE_SKIN}
              strokeWidth="1.8"
            />
            <path d="M35 84 C37 89, 37 94, 34 99" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
            <path
              d="M25 138 C36 136, 44 142, 43 152 C42 159, 34 162, 25 159 Z"
              fill={`url(#${gSkin})`}
              stroke={STROKE_SKIN}
              strokeWidth="1.8"
            />
            <path d="M35 140 C37 145, 37 150, 34 155" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
            {/* Small curious sparkle */}
            <motion.path
              d="M126 56 L128.5 62.5 L135 65 L128.5 67.5 L126 74 L123.5 67.5 L117 65 L123.5 62.5 Z"
              fill="#FF85C0"
              animate={shouldReduceMotion ? undefined : { scale: [0.85, 1.15, 0.85], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: EASE_SOFT }}
              style={{ transformOrigin: "126px 65px" }}
            />
          </g>
        )}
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
        <filter id={gShadow} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="2.5"
            stdDeviation="2.2"
            floodColor="#1E40AF"
            floodOpacity="0.24"
          />
        </filter>
        <clipPath id={gClipBack}>
          {/* Clip strictly behind the window top edge at y = 148 (+3px overlap under border) */}
          <rect x="-20" y="-40" width="280" height="191" />
        </clipPath>
      </defs>

      {plane === "back" ? (
        <g clipPath={`url(#${gClipBack})`}>
          <motion.g
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -2.5, 0] }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: EASE_SOFT }}
          >
            {/* Torso & Futuristic Lab Coat */}
            <g transform={pose === "sit_perch" ? "translate(0 -12)" : undefined}>
              {/* Back hair mass behind neck */}
              <path
                d="M78 86 C72 118, 76 144, 86 154 L154 154 C164 144, 168 118, 162 86 Z"
                fill={`url(#${gHairDark})`}
                stroke={STROKE_HAIR}
                strokeWidth="2"
              />

              {/* Lab Coat shoulders / body */}
              <path
                d="M78 156 C80 130, 92 118, 108 115 L132 115 C148 118, 160 130, 162 156 Z"
                fill={`url(#${gCoat})`}
                stroke={STROKE_DARK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* T-shirt inner with pastel pink collar */}
              <path
                d="M107 115 L120 129 L133 115 L133 156 L107 156 Z"
                fill="#FFF7FA"
              />
              <path
                d="M108 115 Q120 126 132 115"
                fill="none"
                stroke="#FF85C0"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Little Jirai pastel ribbon bow at collar */}
              <g transform="translate(120 127)">
                <path d="M0 0 L-8 -4 L-7 5 Z" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M0 0 L8 -4 L7 5 Z" fill="#FF9BCB" stroke={STROKE_PLUM} strokeWidth="1.2" strokeLinejoin="round" />
                <circle cx="0" cy="0.5" r="2.6" fill="#FFD6E8" stroke={STROKE_PLUM} strokeWidth="1.1" />
              </g>
              {/* Cobalt blue lapels */}
              <path
                d="M107 115 L96 128 L108 148 L107 156"
                fill="#3B82F6"
                stroke={STROKE_DARK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M133 115 L144 128 L132 148 L133 156"
                fill="#3B82F6"
                stroke={STROKE_DARK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Pocket trim + tiny star pin */}
              <rect x="137" y="137" width="14" height="10" rx="2" fill="#FFFFFF" stroke={STROKE_DARK} strokeWidth="1.2" />
              <line x1="137" y1="139.5" x2="151" y2="139.5" stroke="#FF85C0" strokeWidth="2.4" />
              <circle cx="94" cy="142" r="2.2" fill="#FF85C0" stroke={STROKE_PLUM} strokeWidth="0.9" />

              {/* Raised sleeve behind waving/approving arm */}
              {(pose === "wave_welcome" || pose === "proud_approve") && (
                <path
                  d="M150 124 C162 114, 174 106, 179 98 L190 105 C184 118, 170 132, 156 142 Z"
                  fill={`url(#${gCoat})`}
                  stroke={STROKE_DARK}
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              )}

              {/* Sky-blue over-ear headphones resting around neck */}
              <g>
                <path
                  d="M98 118 Q120 132 142 118"
                  stroke={STROKE_DARK}
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M98 118 Q120 132 142 118"
                  stroke="#7DD3FC"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Left earcup */}
                <ellipse cx="96" cy="122" rx="7.5" ry="9.5" transform="rotate(-16 96 122)" fill="#5ECDF6" stroke={STROKE_DARK} strokeWidth="1.9" />
                <ellipse cx="95.5" cy="122" rx="3.5" ry="5" transform="rotate(-16 95.5 122)" fill="#E0F2FE" />
                {/* Right earcup */}
                <ellipse cx="144" cy="122" rx="7.5" ry="9.5" transform="rotate(16 144 122)" fill="#5ECDF6" stroke={STROKE_DARK} strokeWidth="1.9" />
                <ellipse cx="144.5" cy="122" rx="3.5" ry="5" transform="rotate(16 144.5 122)" fill="#E0F2FE" />
              </g>

              {/* Neck */}
              <rect x="113" y="106" width="14" height="14" rx="4" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.4" />

              {/* Head Group (with organic tilt & gentle breathing sway) */}
              <motion.g
                style={{ transformOrigin: "120px 108px" }}
                animate={
                  shouldReduceMotion
                    ? { rotate: headTilt }
                    : { rotate: [headTilt - 1.2, headTilt + 1.4, headTilt - 1.2] }
                }
                transition={{ duration: 5.2, repeat: Infinity, ease: EASE_SOFT }}
              >
                {/* Left Articulated Twintail */}
                <motion.g
                  style={{ transformOrigin: "78px 66px" }}
                  animate={shouldReduceMotion ? undefined : { rotate: [-2.5, 2.8, -2.5] }}
                  transition={{ duration: 4.4, repeat: Infinity, ease: EASE_SOFT }}
                >
                  <path
                    d="M78 60 C54 58, 38 78, 42 108 C43 116, 49 124, 56 128 C51 114, 55 104, 62 104 C59 112, 62 122, 68 126 C66 112, 70 94, 79 84 Z"
                    fill={`url(#${gHair})`}
                    stroke={STROKE_HAIR}
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  {/* Twintail highlight */}
                  <path
                    d="M64 68 C53 76, 48 88, 50 100"
                    stroke="rgba(255,255,255,0.72)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Right Articulated Twintail */}
                <motion.g
                  style={{ transformOrigin: "162px 66px" }}
                  animate={shouldReduceMotion ? undefined : { rotate: [2.8, -2.2, 2.8] }}
                  transition={{ duration: 4.7, repeat: Infinity, ease: EASE_SOFT, delay: 0.35 }}
                >
                  <path
                    d="M162 60 C186 58, 202 78, 198 108 C197 116, 191 124, 184 128 C189 114, 185 104, 178 104 C181 112, 178 122, 172 126 C174 112, 170 94, 161 84 Z"
                    fill={`url(#${gHair})`}
                    stroke={STROKE_HAIR}
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M176 68 C187 76, 192 88, 190 100"
                    stroke="rgba(255,255,255,0.72)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </motion.g>

                {/* Angel Wing Hairclips + Subtle Pastel Jirai Ribbons */}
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

                {/* Cute Ears */}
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

                {/* Soft rosy blush */}
                <ellipse cx="94" cy="95" rx="6.5" ry="3.2" fill="#FF9BCB" opacity="0.52" />
                <ellipse cx="146" cy="95" rx="6.5" ry="3.2" fill="#FF9BCB" opacity="0.52" />
                <line x1="91" y1="95.5" x2="93.5" y2="93.5" stroke="#EC4899" strokeWidth="1" opacity="0.45" strokeLinecap="round" />
                <line x1="95" y1="95.8" x2="97.5" y2="93.8" stroke="#EC4899" strokeWidth="1" opacity="0.45" strokeLinecap="round" />
                <line x1="143" y1="95.5" x2="145.5" y2="93.5" stroke="#EC4899" strokeWidth="1" opacity="0.45" strokeLinecap="round" />
                <line x1="147" y1="95.8" x2="149.5" y2="93.8" stroke="#EC4899" strokeWidth="1" opacity="0.45" strokeLinecap="round" />

                {/* Tiny cute nose */}
                <path d="M119.5 91.5 Q120.5 92.8 119.8 93.4" stroke="#B06D68" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />

                {/* Mouth */}
                <MouthGroup cx={120} cy={100} mood={mood} />

                {/* Front Hair Bangs & Cheek-Framing Side Locks */}
                <path
                  d="M74 82 C70 28, 170 28, 166 82 L160 112 C156 102, 155 88, 152 74 C146 66, 141 62, 136 74 C132 62, 128 58, 121 75 C115 58, 108 60, 104 75 C98 63, 92 65, 88 76 C85 88, 84 102, 80 112 Z"
                  fill={`url(#${gHair})`}
                  stroke={STROKE_HAIR}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                {/* Top cute ahoge hair curl */}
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
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <circle cx="102" cy="48" r="2.6" fill="rgba(255,255,255,0.92)" />
                <circle cx="144" cy="54" r="2.1" fill="rgba(255,255,255,0.85)" />
              </motion.g>
            </g>
          </motion.g>
        </g>
      ) : (
        /* ================= FRONT PLANE (hands gripping, props, dangling legs) ================= */
        <g filter={`url(#${gShadow})`}>
          {pose === "peek_grip" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              <GrippingHand x={156} y={146} side="right" skinId={gSkin} />
            </>
          )}

          {pose === "wave_welcome" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              {/* Waving right hand */}
              <motion.g
                style={{ transformOrigin: "184px 112px" }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { rotate: [-10, 14, -10] }
                }
                transition={{ duration: 1.45, repeat: Infinity, ease: EASE_SOFT }}
              >
                {/* Cuff */}
                <path
                  d="M174 106 L193 114 L189 124 L170 116 Z"
                  fill="#3B82F6"
                  stroke={STROKE_DARK}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                {/* Open waving palm + fingers */}
                <path
                  d="M175 106 C172 95, 175 84, 180 84 C184 84, 183 92, 185 83 C188 79, 193 80, 191 90 C193 83, 198 84, 196 93 C199 88, 203 91, 199 101 C197 109, 192 114, 185 113 C178 112, 175 109, 175 106 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="187" cy="102" r="2.2" fill="#FF9BCB" opacity="0.35" />
              </motion.g>
              <SparkleBurst x={208} y={72} color="#FF85C0" reduced={Boolean(shouldReduceMotion)} />
              <SparkleBurst x={170} y={64} color="#38BDF8" size={0.75} delay={0.5} reduced={Boolean(shouldReduceMotion)} />
            </>
          )}

          {pose === "inspect_loupe" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              <motion.g
                style={{ transformOrigin: "172px 136px" }}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { x: [0, -5, 2, 0], y: [0, -3, 2, 0], rotate: [-4, 4, -2, -4] }
                }
                transition={{ duration: 4.8, repeat: Infinity, ease: EASE_SOFT }}
              >
                {/* Handle */}
                <line
                  x1="166"
                  y1="146"
                  x2="180"
                  y2="168"
                  stroke="#3B82F6"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <line
                  x1="166"
                  y1="146"
                  x2="180"
                  y2="168"
                  stroke="#BAE6FD"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Glossy lens ring */}
                <circle
                  cx="154"
                  cy="126"
                  r="20"
                  fill={`url(#${gLens})`}
                  stroke="#1E40AF"
                  strokeWidth="3.8"
                />
                <circle
                  cx="154"
                  cy="126"
                  r="16.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity="0.9"
                />
                {/* Curved Aero reflection */}
                <path
                  d="M143 121 C146 114, 154 111, 161 114"
                  stroke="rgba(255,255,255,0.92)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Tiny golden solder pad glimpse inside lens */}
                <path d="M147 131 H153 L156 127 H162" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
                <circle cx="156" cy="127" r="2" fill="#FDE68A" stroke="#D97706" strokeWidth="0.9" opacity="0.8" />
                {/* Right hand gripping loupe handle */}
                <path
                  d="M161 143 C170 140, 178 144, 177 154 C176 161, 167 162, 160 156 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                />
              </motion.g>
              <SparkleBurst x={182} y={108} color="#38BDF8" size={0.7} reduced={Boolean(shouldReduceMotion)} />
            </>
          )}

          {pose === "inspect_bga" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              <motion.g
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -3, 0], rotate: [-1.5, 2, -1.5] }
                }
                transition={{ duration: 3.8, repeat: Infinity, ease: EASE_SOFT }}
                style={{ transformOrigin: "162px 134px" }}
              >
                {/* ESD precision tweezers */}
                <path d="M180 152 L156 126" stroke="#94A3B8" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M186 147 L166 124" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
                <path d="M180 152 L188 160" stroke="#7C3AED" strokeWidth="4.5" strokeLinecap="round" />
                {/* Miniature BGA chip held between tips */}
                <rect
                  x="146"
                  y="112"
                  width="24"
                  height="24"
                  rx="4"
                  fill="#EDE9FE"
                  stroke="#5B21B6"
                  strokeWidth="1.8"
                />
                <rect x="151" y="117" width="14" height="14" rx="2" fill="#1E293B" />
                {[150, 155, 160, 165].map((bx) =>
                  [116, 132].map((by) => (
                    <circle key={`${bx}-${by}`} cx={bx} cy={by} r="1.2" fill="#FDE68A" />
                  ))
                )}
                {/* Right hand holding tweezers */}
                <path
                  d="M168 142 C176 138, 186 142, 184 152 C182 159, 173 160, 167 154 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                />
              </motion.g>
              <SparkleBurst x={138} y={106} color="#A78BFA" size={0.75} reduced={Boolean(shouldReduceMotion)} />
            </>
          )}

          {pose === "inspect_data" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              <motion.g
                animate={shouldReduceMotion ? undefined : { y: [0, -3.5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: EASE_SOFT }}
              >
                {/* Glowing mint NAND memory chip */}
                <rect
                  x="144"
                  y="118"
                  width="28"
                  height="32"
                  rx="4"
                  fill={`url(#${gNand})`}
                  stroke="#166534"
                  strokeWidth="1.9"
                />
                <rect x="149" y="124" width="18" height="16" rx="2" fill="#0F172A" />
                {/* Pins */}
                {[149, 155, 161, 167].map((px) => (
                  <rect key={px} x={px - 1} y="114" width="2.6" height="4.5" rx="0.8" fill="#E2E8F0" stroke="#166534" strokeWidth="0.6" />
                ))}
                <circle cx="158" cy="132" r="2.6" fill="#86EFAC" />
                {/* Rising pastel data sparkles */}
                {!shouldReduceMotion && (
                  <>
                    <motion.circle
                      cx="151"
                      cy="108"
                      r="2.2"
                      fill="#4ADE80"
                      animate={{ y: [0, -14, -22], opacity: [0.9, 0.7, 0] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                    />
                    <motion.circle
                      cx="165"
                      cy="110"
                      r="1.8"
                      fill="#7DD3FC"
                      animate={{ y: [0, -16, -24], opacity: [0.9, 0.65, 0] }}
                      transition={{ duration: 2.6, repeat: Infinity, delay: 0.7, ease: "easeOut" }}
                    />
                  </>
                )}
                {/* Right hand holding NAND */}
                <path
                  d="M140 144 C150 141, 174 141, 177 148 C178 156, 170 159, 146 157 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                />
              </motion.g>
            </>
          )}

          {pose === "play_console" && (
            <>
              <motion.g
                animate={shouldReduceMotion ? undefined : { y: [0, -2.5, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: EASE_SOFT }}
                style={{ transformOrigin: "120px 146px" }}
              >
                {/* Homage to mascot-kira.png: pastel mint & sakura Game Boy! */}
                <g transform="translate(96 122) rotate(-6)">
                  <rect
                    x="0"
                    y="0"
                    width="48"
                    height="56"
                    rx="7"
                    fill={`url(#${gConsole})`}
                    stroke={STROKE_DARK}
                    strokeWidth="2.1"
                  />
                  {/* Screen bezel sakura */}
                  <rect
                    x="6"
                    y="6"
                    width="36"
                    height="24"
                    rx="3.5"
                    fill="#FF9BCB"
                    stroke={STROKE_PLUM}
                    strokeWidth="1.4"
                  />
                  {/* Backlit IPS screen */}
                  <rect x="9.5" y="9.5" width="29" height="17" rx="2" fill="#BAE6FD" stroke="#1E40AF" strokeWidth="1" />
                  {/* Gloss shine */}
                  <path d="M11 11 L24 11 L15 24 L11 24 Z" fill="rgba(255,255,255,0.65)" />
                  {/* D-pad */}
                  <path d="M15 36 V46 M10 41 H20" stroke="#1E40AF" strokeWidth="3.2" strokeLinecap="round" />
                  {/* A/B buttons */}
                  <circle cx="32" cy="43" r="3" fill="#FF85C0" stroke={STROKE_PLUM} strokeWidth="1" />
                  <circle cx="39" cy="39" r="3" fill="#FF85C0" stroke={STROKE_PLUM} strokeWidth="1" />
                </g>
                {/* Both hands holding the handheld */}
                <path
                  d="M84 140 C93 136, 102 140, 101 150 C100 156, 91 157, 84 152 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                />
                <path
                  d="M156 140 C147 136, 138 140, 139 150 C140 156, 149 157, 156 152 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                />
              </motion.g>
              <SparkleBurst x={158} y={114} color="#FF85C0" size={0.75} reduced={Boolean(shouldReduceMotion)} />
            </>
          )}

          {pose === "sit_perch" && (
            <>
              {/* Soft contact shadow on window titlebar under skirt */}
              <ellipse cx="120" cy="153" rx="34" ry="4" fill="rgba(15,23,42,0.16)" />
              {/* Subtle pleated lavender skirt hem sitting on frame edge */}
              <path
                d="M86 141 Q120 137 154 141 L160 153 Q120 157 80 153 Z"
                fill="#C4B5FD"
                stroke="#5B21B6"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              <line x1="100" y1="142" x2="97" y2="153" stroke="#7C3AED" strokeWidth="1.1" opacity="0.55" />
              <line x1="114" y1="141" x2="112" y2="154" stroke="#7C3AED" strokeWidth="1.1" opacity="0.55" />
              <line x1="126" y1="141" x2="128" y2="154" stroke="#7C3AED" strokeWidth="1.1" opacity="0.55" />
              <line x1="140" y1="142" x2="143" y2="153" stroke="#7C3AED" strokeWidth="1.1" opacity="0.55" />

              {/* Left dangling leg (short overhang ~22px on desktop titlebar) */}
              <motion.g
                style={{ transformOrigin: "105px 150px" }}
                animate={shouldReduceMotion ? undefined : { rotate: [-6, 7, -6] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: EASE_SOFT }}
              >
                <rect x="99" y="149" width="11" height="14" rx="4" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.5" />
                <rect x="99" y="157" width="11" height="11" rx="3" fill="#FFFFFF" stroke={STROKE_DARK} strokeWidth="1.5" />
                <line x1="99" y1="159" x2="110" y2="159" stroke="#FF85C0" strokeWidth="2" />
                <ellipse cx="104.5" cy="170" rx="7.2" ry="4.6" fill="#25447E" stroke="#1E3A8A" strokeWidth="1.4" />
                <circle cx="102" cy="169" r="1.4" fill="#FFFFFF" opacity="0.55" />
              </motion.g>

              {/* Right dangling leg (out of phase) */}
              <motion.g
                style={{ transformOrigin: "135px 150px" }}
                animate={shouldReduceMotion ? undefined : { rotate: [7, -6, 7] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: 0.3, ease: EASE_SOFT }}
              >
                <rect x="130" y="149" width="11" height="14" rx="4" fill={`url(#${gSkin})`} stroke={STROKE_SKIN} strokeWidth="1.5" />
                <rect x="130" y="157" width="11" height="11" rx="3" fill="#FFFFFF" stroke={STROKE_DARK} strokeWidth="1.5" />
                <line x1="130" y1="159" x2="141" y2="159" stroke="#FF85C0" strokeWidth="2" />
                <ellipse cx="135.5" cy="170" rx="7.2" ry="4.6" fill="#25447E" stroke="#1E3A8A" strokeWidth="1.4" />
                <circle cx="133" cy="169" r="1.4" fill="#FFFFFF" opacity="0.55" />
              </motion.g>

              {/* Hands resting lightly beside hips */}
              <GrippingHand x={79} y={145} side="left" skinId={gSkin} />
              <GrippingHand x={161} y={145} side="right" skinId={gSkin} />
            </>
          )}

          {pose === "proud_approve" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              {/* Cute V-sign approval hand (matches mascot-kira.png peace sign!) */}
              <motion.g
                style={{ transformOrigin: "180px 118px" }}
                animate={shouldReduceMotion ? undefined : { rotate: [-4, 5, -4], y: [0, -2, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: EASE_SOFT }}
              >
                <path
                  d="M172 109 L190 116 L186 125 L168 118 Z"
                  fill="#3B82F6"
                  stroke={STROKE_DARK}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* V fingers */}
                <path
                  d="M178 103 L172 83 C171 79, 177 77, 179 82 L183 98 L188 81 C190 76, 196 79, 194 84 L189 104 C190 111, 185 115, 179 113 C174 111, 175 106, 178 103 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </motion.g>
              <SparkleBurst x={202} y={76} color="#FF85C0" reduced={Boolean(shouldReduceMotion)} />
              <SparkleBurst x={74} y={66} color="#86EFAC" size={0.75} delay={0.4} reduced={Boolean(shouldReduceMotion)} />
            </>
          )}

          {pose === "encourage_contact" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              {/* Right hand gently pointing downward toward the form */}
              <motion.g
                animate={shouldReduceMotion ? undefined : { y: [0, 3.5, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: EASE_SOFT }}
              >
                <path
                  d="M150 144 C150 137, 165 137, 166 145 L165 154 C164 157, 160 157, 159 154 L158 164 C158 168, 152 168, 152 164 L152 152 Z"
                  fill={`url(#${gSkin})`}
                  stroke={STROKE_SKIN}
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </motion.g>
              {/* Small floating pastel envelope */}
              <g transform="translate(182 104)">
                <motion.g
                  style={{ transformOrigin: "13px 9px" }}
                  animate={shouldReduceMotion ? { rotate: 8 } : { y: [0, -5, 0], rotate: [6, 11, 6] }}
                  transition={{ duration: 3.1, repeat: Infinity, ease: EASE_SOFT }}
                >
                  <rect
                    x="0"
                    y="0"
                    width="26"
                    height="18"
                    rx="3.5"
                    fill="#FFF0F7"
                    stroke="#BE185D"
                    strokeWidth="1.7"
                  />
                  <path d="M1.5 2 L13 11 L24.5 2" stroke="#EC4899" strokeWidth="1.7" strokeLinejoin="round" fill="none" />
                  <circle cx="13" cy="10" r="2.2" fill="#FF85C0" />
                </motion.g>
              </g>
            </>
          )}

          {pose === "curious_side" && (
            <>
              <GrippingHand x={84} y={146} side="left" skinId={gSkin} />
              <GrippingHand x={156} y={146} side="right" skinId={gSkin} />
            </>
          )}
        </g>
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
          {/* Sclera */}
          <ellipse cx={cx} cy={cy} rx="8.8" ry={ry} fill="#FFFFFF" stroke={STROKE_HAIR} strokeWidth="1.2" />
          {/* Iris gradient */}
          <ellipse cx={cx} cy={cy + 0.8} rx="7.2" ry={ry - 1.3} fill={`url(#${irisId})`} />
          {/* Deep pupil */}
          <ellipse cx={cx} cy={cy + 0.8} rx="3.5" ry={ry - 5.1} fill="#0F172A" />
          {/* Lower aqua crescent glow */}
          <path
            d={`M${cx - 4.8} ${cy + 5} Q${cx} ${cy + 8.6} ${cx + 4.8} ${cy + 5}`}
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
          {/* Crisp anime catchlights */}
          {excited ? (
            <path
              d={`M${cx - 3.2} ${cy - 3.5} L${cx - 1.6} ${cy - 0.8} L${cx + 1.2} ${cy - 0.2} L${cx - 1.6} ${cy + 0.6} L${cx - 3.2} ${cy + 3.2} L${cx - 4.8} ${cy + 0.6} L${cx - 7.4} ${cy - 0.2} L${cx - 4.8} ${cy - 0.8} Z`}
              fill="#FFFFFF"
            />
          ) : (
            <circle cx={cx - 2.6} cy={cy - 3.2} r="2.8" fill="#FFFFFF" />
          )}
          <circle cx={cx + 2.8} cy={cy + 2.6} r="1.4" fill="#FFFFFF" opacity="0.95" />
          {/* Thick upper lashline */}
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
      <ellipse
        cx={cx}
        cy={cy + 1}
        rx="3.2"
        ry="4.2"
        fill="#FDA4AF"
        stroke="#9D174D"
        strokeWidth="1.6"
      />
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
  // Happy / proud smile
  return (
    <path
      d={`M${cx - 5.5} ${cy - 0.5} Q${cx} ${cy + 5.4} ${cx + 5.5} ${cy - 0.5}`}
      stroke="#9D174D"
      strokeWidth="2"
      strokeLinecap="round"
    />
  );
}

function GrippingHand({
  x,
  y,
  side,
  skinId,
}: {
  x: number;
  y: number;
  side: "left" | "right";
  skinId: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Tiny sleeve cuff peeking behind the gripping fingers */}
      <rect
        x={side === "left" ? -10 : -8}
        y="-7"
        width="18"
        height="7"
        rx="2.5"
        fill="#3B82F6"
        stroke={STROKE_DARK}
        strokeWidth="1.5"
      />
      {/* Hand curling over the window top frame */}
      <path
        d="M-11 -1 C-11 -5, 11 -5, 11 -1 C12 6, 8 10, 0 10 C-8 10, -12 6, -11 -1 Z"
        fill={`url(#${skinId})`}
        stroke={STROKE_SKIN}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Finger separation lines */}
      <line x1="-4.5" y1="3" x2="-4.5" y2="8.8" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="0" y1="3.5" x2="0" y2="9.2" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
      <line x1="4.5" y1="3" x2="4.5" y2="8.8" stroke={STROKE_SKIN} strokeWidth="1.2" strokeLinecap="round" />
    </g>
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
