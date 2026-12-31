"use client";

import React, { useId } from "react";
import type { GalleryProject } from "@/lib/site-config";

export function ProjectVisual({
  visualType,
  className = "h-44 w-full",
}: {
  visualType: GalleryProject["visualType"];
  className?: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `${uid}-${visualType}`;
  const sheenId = `${uid}-sheen`;

  const glassOverlay = (
    <>
      <defs>
        <linearGradient id={sheenId} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
          <stop offset="38%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <rect width="360" height="200" fill={`url(#${sheenId})`} pointerEvents="none" />
    </>
  );

  switch (visualType) {
    case "ps5-hdmi":
      return (
        <svg viewBox="0 0 360 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0C4A6E" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill={`url(#${gradId})`} />
          {/* PCB traces */}
          <g stroke="#38BDF8" strokeWidth="2" opacity="0.45" fill="none">
            <path d="M0 40H90L110 60H170" />
            <path d="M0 64H72L92 84H160" />
            <path d="M210 140H270L290 120H360" />
            <path d="M220 162H300L318 144H360" />
          </g>
          {/* Slow decorative signal pulses */}
          <g fill="none" strokeLinecap="round">
            <path d="M0 40H90L110 60H170" stroke="#BAE6FD" strokeWidth="2.2" className="pcb-signal-line" />
            <path d="M220 162H300L318 144H360" stroke="#F9A8D4" strokeWidth="2.2" className="pcb-signal-line pcb-signal-slow" />
          </g>
          {/* HDMI Port Housing */}
          <rect x="112" y="54" width="136" height="92" rx="10" fill="#E2E8F0" stroke="#0F172A" strokeWidth="3" />
          <rect x="128" y="70" width="104" height="50" rx="6" fill="#1E293B" />
          {/* Gold HDMI pins */}
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={136 + i * 9} y="128" width="4" height="14" rx="1" fill="#FCD34D" />
          ))}
          {/* UV Mask highlight */}
          <path d="M126 144C144 156 172 156 190 146" stroke="#86EFAC" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Magnifier ring */}
          <circle cx="180" cy="100" r="80" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeDasharray="6 6" className="aero-aura-breath" />
          <text x="16" y="184" fontSize="11" fill="#E0F2FE" fontFamily="monospace" fontWeight="700">
            MICROSCOPE // 4K120 HDMI
          </text>
          {glassOverlay}
        </svg>
      );

    case "bga-stencil":
      return (
        <svg viewBox="0 0 360 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4C1D95" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill={`url(#${gradId})`} />
          <rect x="92" y="24" width="176" height="148" rx="12" fill="#EDE9FE" stroke="#1E1B4B" strokeWidth="3" />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => (
              <circle
                key={`${r}-${c}`}
                cx={118 + c * 18}
                cy={48 + r * 20}
                r="5.5"
                fill={(r + c) % 3 === 0 ? "#FFFFFF" : "#C4B5FD"}
                stroke="#4C1D95"
                strokeWidth="1.2"
              />
            ))
          )}
          <rect x="86" y="18" width="188" height="160" rx="16" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          <path d="M0 100 H84 M276 100 H360" stroke="#E9D5FF" strokeWidth="2" fill="none" className="pcb-signal-line pcb-signal-slow" />
          <text x="16" y="186" fontSize="11" fill="#EDE9FE" fontFamily="monospace" fontWeight="700">
            STATION IR // BGA STENCIL
          </text>
          {glassOverlay}
        </svg>
      );

    case "nand-swap":
      return (
        <svg viewBox="0 0 360 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="100%" stopColor="#16A34A" />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill={`url(#${gradId})`} />
          {/* Donor & target chips */}
          <rect x="48" y="54" width="96" height="92" rx="10" fill="#DCFCE7" stroke="#064E3B" strokeWidth="3" />
          <rect x="64" y="70" width="64" height="60" rx="5" fill="#0F172A" />
          <text x="96" y="104" textAnchor="middle" fontSize="12" fill="#86EFAC" fontFamily="monospace" fontWeight="700">
            NAND
          </text>
          {/* Transfer arrows */}
          <path d="M154 90H202M190 78L204 90L190 102" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M154 114H202" stroke="#A7F3D0" strokeWidth="2.5" strokeDasharray="5 5" className="pcb-signal-line" />
          <rect x="216" y="54" width="96" height="92" rx="10" fill="#FFFFFF" stroke="#064E3B" strokeWidth="3" />
          <rect x="232" y="70" width="64" height="60" rx="5" fill="#1E3A8A" />
          <text x="264" y="104" textAnchor="middle" fontSize="11" fill="#E0F2FE" fontFamily="monospace" fontWeight="700">
            OK 100%
          </text>
          <text x="16" y="184" fontSize="11" fill="#DCFCE7" fontFamily="monospace" fontWeight="700">
            DATA RECOVERY // SWAP
          </text>
          {glassOverlay}
        </svg>
      );

    case "gba-ips":
      return (
        <svg viewBox="0 0 360 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE4F1" />
              <stop offset="100%" stopColor="#FF85C0" />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill={`url(#${gradId})`} />
          {/* Translucent GBA silhouette */}
          <rect x="64" y="42" width="232" height="118" rx="34" fill="rgba(255,255,255,0.68)" stroke="#9D174D" strokeWidth="3" />
          <rect x="122" y="58" width="116" height="80" rx="8" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="132" y="66" width="96" height="64" rx="4" fill="#38BDF8" />
          <path d="M134 68 L184 68 L152 128 L134 128 Z" fill="rgba(255,255,255,0.32)" />
          <text x="180" y="102" textAnchor="middle" fontSize="12" fill="#FFFFFF" fontFamily="monospace" fontWeight="700">
            IPS V5
          </text>
          {/* D-pad */}
          <path d="M94 82v28M80 96h28" stroke="#831843" strokeWidth="8" strokeLinecap="round" />
          {/* Buttons */}
          <circle cx="264" cy="100" r="9" fill="#0077FF" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="280" cy="84" r="9" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />
          <text x="16" y="184" fontSize="11" fill="#831843" fontFamily="monospace" fontWeight="700">
            MODDING // GBA SAKURA IPS
          </text>
          {glassOverlay}
        </svg>
      );

    case "microscope-trace":
      return (
        <svg viewBox="0 0 360 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill={`url(#${gradId})`} />
          {/* Grid */}
          <g stroke="rgba(224,242,254,0.16)" strokeWidth="1">
            <line x1="60" y1="0" x2="60" y2="200" />
            <line x1="120" y1="0" x2="120" y2="200" />
            <line x1="180" y1="0" x2="180" y2="200" />
            <line x1="240" y1="0" x2="240" y2="200" />
            <line x1="300" y1="0" x2="300" y2="200" />
            <line x1="0" y1="50" x2="360" y2="50" />
            <line x1="0" y1="100" x2="360" y2="100" />
            <line x1="0" y1="150" x2="360" y2="150" />
          </g>
          {/* Power rails */}
          <path d="M0 100 H136 M224 100 H360" stroke="#7DD3FC" strokeWidth="2.4" opacity="0.7" fill="none" className="pcb-signal-line" />
          {/* IC Controller */}
          <rect x="136" y="56" width="88" height="88" rx="8" fill="#0F172A" stroke="#7DD3FC" strokeWidth="2.5" />
          <text x="180" y="96" textAnchor="middle" fontSize="11" fill="#7DD3FC" fontFamily="monospace" fontWeight="700">
            USB-C
          </text>
          <text x="180" y="114" textAnchor="middle" fontSize="10" fill="#86EFAC" fontFamily="monospace" fontWeight="700">
            20V OK
          </text>
          {/* SMD caps */}
          {[70, 96, 122].map((y) => (
            <rect key={y} x="82" y={y} width="26" height="12" rx="3" fill="#FDE68A" stroke="#92400E" strokeWidth="1.5" />
          ))}
          <text x="16" y="184" fontSize="11" fill="#E0F2FE" fontFamily="monospace" fontWeight="700">
            CMS 01005 // PPBUS 20V
          </text>
          {glassOverlay}
        </svg>
      );

    case "dreamcast-ode":
      return (
        <svg viewBox="0 0 360 200" className={className} aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F8FAFC" />
              <stop offset="100%" stopColor="#BFDBFE" />
            </linearGradient>
          </defs>
          <rect width="360" height="200" fill={`url(#${gradId})`} />
          {/* Console body */}
          <rect x="86" y="34" width="188" height="132" rx="18" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="3" />
          <circle cx="180" cy="96" r="46" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="2" />
          {/* Swirl icon */}
          <path
            d="M180 68C198 68 208 82 204 98C200 112 184 118 172 112C162 106 160 94 166 86C172 78 184 78 188 86"
            stroke="#FF85C0"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* SD Slot pill */}
          <rect x="148" y="148" width="64" height="10" rx="5" fill="#1E40AF" />
          <text x="16" y="186" fontSize="11" fill="#1E40AF" fontFamily="monospace" fontWeight="700">
            RETRO // ODE + RECAP
          </text>
          {glassOverlay}
        </svg>
      );
  }
}
