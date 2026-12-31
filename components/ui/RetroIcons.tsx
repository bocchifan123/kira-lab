"use client";

import React from "react";

export function KiraOrbIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <radialGradient id="orbBase" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#7DD3FC" />
          <stop offset="68%" stopColor="#0077FF" />
          <stop offset="100%" stopColor="#1E40AF" />
        </radialGradient>
        <linearGradient id="orbRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD6E8" />
          <stop offset="50%" stopColor="#86EFAC" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="14" fill="url(#orbBase)" stroke="#0B3A8A" strokeWidth="1.5" />
      <ellipse
        cx="16"
        cy="10"
        rx="8.5"
        ry="4.2"
        fill="rgba(255,255,255,0.58)"
      />
      <path
        d="M6.5 18.5C9.5 13 22.5 13 25.5 18.5"
        stroke="url(#orbRing)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M16 8.5L17.6 13.4L22.5 15L17.6 16.6L16 21.5L14.4 16.6L9.5 15L14.4 13.4L16 8.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function SolderIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
      <path d="M7 17L11 13M11 13L15.5 8.5M11 13L13 15" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.5 7.5L16.5 9.5L18.5 5.5L14.5 7.5Z" fill="#38BDF8" stroke="#1E40AF" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="7" cy="17" r="1.5" fill="#FF85C0" />
    </svg>
  );
}

export function BgaChipIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect x="5" y="5" width="14" height="14" rx="2.5" fill="#EDE9FE" stroke="#5B21B6" strokeWidth="1.6" />
      <rect x="8.5" y="8.5" width="7" height="7" rx="1.2" fill="#C4B5FD" stroke="#5B21B6" strokeWidth="1.2" />
      {[8, 12, 16].map((p) => (
        <React.Fragment key={p}>
          <circle cx={p} cy="2.8" r="1" fill="#7C3AED" />
          <circle cx={p} cy="21.2" r="1" fill="#7C3AED" />
          <circle cx="2.8" cy={p} r="1" fill="#7C3AED" />
          <circle cx="21.2" cy={p} r="1" fill="#7C3AED" />
        </React.Fragment>
      ))}
    </svg>
  );
}

export function DataDiskIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M4 5.5A1.5 1.5 0 0 1 5.5 4h10.4L20 8.1v10.4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13Z"
        fill="#DCFCE7"
        stroke="#15803D"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <rect x="7.5" y="4" width="7.5" height="5" rx="0.8" fill="#FFFFFF" stroke="#15803D" strokeWidth="1.2" />
      <rect x="6.5" y="12.5" width="11" height="5.5" rx="1" fill="#86EFAC" stroke="#15803D" strokeWidth="1.2" />
      <circle cx="12" cy="15.25" r="1" fill="#14532D" />
    </svg>
  );
}

export function ConsoleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect x="5" y="3" width="14" height="18" rx="3" fill="#FFD6E8" stroke="#9D174D" strokeWidth="1.6" />
      <rect x="7.5" y="5.5" width="9" height="6.5" rx="1" fill="#38BDF8" stroke="#1E40AF" strokeWidth="1.2" />
      <path d="M9.5 15v3M8 16.5h3" stroke="#831843" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="14.5" cy="17.2" r="1.1" fill="#EC4899" />
      <circle cx="16.5" cy="15.6" r="1.1" fill="#0077FF" />
    </svg>
  );
}

export function WireframeGlobeChip({ className = "h-52 w-52" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <radialGradient id="globeAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(56,189,248,0.42)" />
          <stop offset="55%" stopColor="rgba(255,133,192,0.18)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <linearGradient id="chipBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#BFDBFE" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1E40AF" />
        </linearGradient>
        <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0077FF" />
          <stop offset="50%" stopColor="#FF85C0" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Soft aura */}
      <circle cx="110" cy="110" r="102" fill="url(#globeAura)" />

      {/* Wireframe globe */}
      <g className="opacity-70" stroke="#1E40AF" strokeWidth="1.2">
        <circle cx="110" cy="110" r="76" fill="rgba(240,249,255,0.45)" />
        <ellipse cx="110" cy="110" rx="52" ry="76" />
        <ellipse cx="110" cy="110" rx="26" ry="76" />
        <line x1="110" y1="34" x2="110" y2="186" />
        <ellipse cx="110" cy="110" rx="76" ry="20" />
        <ellipse cx="110" cy="75" rx="67" ry="15" />
        <ellipse cx="110" cy="145" rx="67" ry="15" />
      </g>

      {/* Diagonal Y2K orbit ring */}
      <ellipse
        cx="110"
        cy="110"
        rx="96"
        ry="28"
        transform="rotate(-24 110 110)"
        stroke="url(#orbitStroke)"
        strokeWidth="2.6"
        fill="none"
      />

      {/* Levitating chrome BGA chip */}
      <g transform="translate(72 72)">
        {/* Solder pins */}
        {[12, 24, 36, 48, 60].map((pos) => (
          <g key={pos}>
            <rect x={pos} y="-7" width="4" height="8" rx="1" fill="#94A3B8" stroke="#1E40AF" strokeWidth="0.7" />
            <rect x={pos} y="75" width="4" height="8" rx="1" fill="#94A3B8" stroke="#1E40AF" strokeWidth="0.7" />
            <rect x="-7" y={pos} width="8" height="4" rx="1" fill="#94A3B8" stroke="#1E40AF" strokeWidth="0.7" />
            <rect x="75" y={pos} width="8" height="4" rx="1" fill="#94A3B8" stroke="#1E40AF" strokeWidth="0.7" />
          </g>
        ))}

        {/* Package */}
        <rect
          x="0"
          y="0"
          width="76"
          height="76"
          rx="12"
          fill="url(#chipBody)"
          stroke="#1E40AF"
          strokeWidth="2"
        />
        {/* Gloss top reflection */}
        <path
          d="M10 4H66C70 4 72 7 72 11V28C54 36 22 36 4 28V11C4 7 6 4 10 4Z"
          fill="rgba(255,255,255,0.48)"
        />
        {/* Silicon die */}
        <rect
          x="18"
          y="18"
          width="40"
          height="40"
          rx="6"
          fill="#0F172A"
          stroke="#E0F4FF"
          strokeWidth="1.5"
        />
        <rect
          x="23"
          y="23"
          width="30"
          height="30"
          rx="3"
          fill="#1E3A8A"
        />
        <text
          x="38"
          y="42"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#E0F4FF"
          fontFamily="monospace"
        >
          KL-77
        </text>
        <circle cx="11" cy="65" r="3" fill="#FF85C0" stroke="#FFFFFF" strokeWidth="1" />
      </g>

      {/* Sparkles */}
      <path d="M182 40L185 49L194 52L185 55L182 64L179 55L170 52L179 49L182 40Z" fill="#FF85C0" />
      <path d="M38 158L40 164L46 166L40 168L38 174L36 168L30 166L36 164L38 158Z" fill="#0077FF" />
      <circle cx="188" cy="148" r="6" fill="#86EFAC" stroke="#15803D" strokeWidth="1.2" />
    </svg>
  );
}

export function ClownfishSvg({ className = "h-24 w-32" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 90" className={className} aria-hidden="true" fill="none">
      {/* Water bubbles */}
      <circle cx="18" cy="22" r="5" fill="rgba(255,255,255,0.75)" stroke="#0284C7" strokeWidth="1" />
      <circle cx="30" cy="12" r="3.2" fill="rgba(255,255,255,0.8)" stroke="#0284C7" strokeWidth="0.9" />
      <circle cx="122" cy="18" r="4" fill="rgba(255,255,255,0.7)" stroke="#0284C7" strokeWidth="0.9" />

      {/* Tail fin */}
      <path
        d="M96 46C110 28 124 24 128 32C131 38 125 46 125 46C125 46 131 54 128 60C124 68 110 64 96 46Z"
        fill="#FB923C"
        stroke="#0F172A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Top & bottom fins */}
      <path
        d="M52 24C58 10 78 12 86 26"
        fill="#F97316"
        stroke="#0F172A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M56 66C64 78 78 78 84 65"
        fill="#F97316"
        stroke="#0F172A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Body */}
      <ellipse cx="64" cy="46" rx="38" ry="23" fill="#FB923C" stroke="#0F172A" strokeWidth="2.6" />
      {/* White stripes */}
      <path d="M46 25C41 37 41 55 46 67L55 68C50 55 50 37 55 24Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <path d="M72 24C67 37 67 55 72 68L82 65C77 54 77 38 82 27Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
      <path d="M94 34C91 41 91 51 94 58L100 54C98 48 98 44 100 38Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" />
      {/* Gloss reflection */}
      <ellipse cx="58" cy="33" rx="22" ry="6" fill="rgba(255,255,255,0.42)" />
      {/* Eye */}
      <circle cx="38" cy="41" r="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
      <circle cx="37" cy="41" r="2.7" fill="#0F172A" />
      <circle cx="36" cy="39.6" r="1" fill="#FFFFFF" />
      {/* Happy mouth */}
      <path d="M27 49C29 52 33 52 35 49.5" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
