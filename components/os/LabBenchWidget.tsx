"use client";

import React, { useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cpu, Flame, Microscope } from "lucide-react";
import { useOS, type LabWidgetTab } from "@/components/os/OSProvider";
import { AeroWindow } from "@/components/ui/AeroWindow";

const TABS: { id: LabWidgetTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "pcb", label: "PCB", icon: Cpu },
  { id: "station", label: "STATION", icon: Flame },
  { id: "scope", label: "SCOPE", icon: Microscope },
];

export function LabBenchWidget() {
  const { labWidgetTab, setLabWidgetTab, playSound } = useOS();
  const shouldReduceMotion = useReducedMotion();
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <AeroWindow
      title="Atelier_Bench.sim"
      theme="lilac"
      compact
      draggable
      anchorId="hero-lab-station"
      icon={<Cpu className="h-3.5 w-3.5" />}
      headerBadge={
        <span className="ml-1 shrink-0 rounded-full border border-white/60 bg-white/25 px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-wide text-white uppercase">
          DÉCOR
        </span>
      }
      bodyClassName="p-3"
    >
      {/* Mini selector tabs */}
      <div
        role="tablist"
        aria-label="Schémas décoratifs de l'atelier"
        className="grid grid-cols-3 gap-1 rounded-lg border border-[#CBD5E1] bg-white/85 p-1"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = labWidgetTab === id;
          return (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setLabWidgetTab(id);
                playSound("click");
              }}
              className={`flex cursor-pointer items-center justify-center gap-1 rounded-md px-1.5 py-1 font-mono text-[9.5px] font-bold transition-all ${
                active
                  ? "bg-gradient-to-b from-[#DDD6FE] to-[#A78BFA] text-[#2E1065] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                  : "text-[#475569] hover:bg-[#EDE9FE]/60 hover:text-[#4C1D95]"
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Decorative schematic viewport */}
      <div className="relative mt-2.5 overflow-hidden rounded-xl border border-[#A78BFA]/55 bg-gradient-to-br from-[#F0F9FF] via-[#F5F3FF] to-[#FFF1F7] shadow-[inset_0_2px_6px_rgba(76,29,149,0.08)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={labWidgetTab}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {labWidgetTab === "pcb" && <PcbSchematic uid={uid} reduced={Boolean(shouldReduceMotion)} />}
            {labWidgetTab === "station" && <StationSchematic uid={uid} reduced={Boolean(shouldReduceMotion)} />}
            {labWidgetTab === "scope" && <ScopeSchematic uid={uid} reduced={Boolean(shouldReduceMotion)} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="mt-2 text-center font-mono text-[9px] font-semibold text-[#64748B]">
        Ambiance atelier • schémas illustratifs
      </p>
    </AeroWindow>
  );
}

function PcbSchematic({ uid, reduced }: { uid: string; reduced: boolean }) {
  const gBoard = `${uid}-pcb-bg`;
  const gChip = `${uid}-pcb-chip`;

  return (
    <svg viewBox="0 0 240 112" className="block h-[108px] w-full" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={gBoard} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E0F7FF" />
          <stop offset="55%" stopColor="#EDE9FE" />
          <stop offset="100%" stopColor="#FFE4F1" />
        </linearGradient>
        <linearGradient id={gChip} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="240" height="112" fill={`url(#${gBoard})`} />
      {/* Copper/cyan PCB traces */}
      <g stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.55">
        <path d="M0 24 H48 L62 38 H92" />
        <path d="M0 44 H42 L56 58 H92" />
        <path d="M148 38 H178 L194 22 H240" />
        <path d="M148 64 H182 L198 80 H240" />
        <path d="M120 84 V100 H176" />
        <path d="M62 84 V98 H18" />
      </g>
      {/* Slow animated signal pulses */}
      {!reduced && (
        <g strokeLinecap="round" fill="none">
          <path
            d="M0 24 H48 L62 38 H92"
            stroke="#0284C7"
            strokeWidth="2.1"
            className="pcb-signal-line"
          />
          <path
            d="M148 64 H182 L198 80 H240"
            stroke="#EC4899"
            strokeWidth="2.1"
            className="pcb-signal-line pcb-signal-slow"
          />
        </g>
      )}
      {/* SMD 01005 micro capacitors */}
      <rect x="30" y="70" width="12" height="6" rx="1.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
      <rect x="48" y="70" width="12" height="6" rx="1.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
      <rect x="180" y="42" width="12" height="6" rx="1.5" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
      {/* Connectors edge labels (decorative) */}
      <rect x="4" y="16" width="18" height="36" rx="3" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.2" />
      <text x="13" y="37" textAnchor="middle" fontSize="5.5" fontFamily="monospace" fontWeight="700" fill="#1E40AF">
        HDMI
      </text>
      <rect x="218" y="54" width="18" height="30" rx="3" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.2" />
      <text x="227" y="72" textAnchor="middle" fontSize="5" fontFamily="monospace" fontWeight="700" fill="#5B21B6">
        USB-C
      </text>
      {/* Central BGA IC */}
      {[98, 110, 122, 134].map((x) => (
        <React.Fragment key={x}>
          <rect x={x} y="24" width="4" height="6" rx="1" fill="#CBD5E1" />
          <rect x={x} y="82" width="4" height="6" rx="1" fill="#CBD5E1" />
        </React.Fragment>
      ))}
      <rect x="92" y="29" width="56" height="54" rx="7" fill={`url(#${gChip})`} stroke="#7DD3FC" strokeWidth="1.6" />
      <rect x="100" y="37" width="40" height="38" rx="4" fill="#1E3A8A" stroke="#93C5FD" strokeWidth="0.9" />
      <text x="120" y="59" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#E0F2FE">
        BGA
      </text>
      <circle cx="100" cy="75" r="2.2" fill="#FF85C0" />
      <text x="10" y="106" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#4C1D95" opacity="0.8">
        SCHÉMA PCB // CMS 01005
      </text>
    </svg>
  );
}

function StationSchematic({ uid, reduced }: { uid: string; reduced: boolean }) {
  const gBg = `${uid}-st-bg`;
  const gCurve = `${uid}-st-curve`;

  return (
    <svg viewBox="0 0 240 112" className="block h-[108px] w-full" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={gBg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF0F7" />
          <stop offset="100%" stopColor="#E0F2FE" />
        </linearGradient>
        <linearGradient id={gCurve} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#A78BFA" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      <rect width="240" height="112" fill={`url(#${gBg})`} />
      {/* Subtle curve grid */}
      <g stroke="rgba(124,58,237,0.12)" strokeWidth="1">
        <line x1="88" y1="24" x2="226" y2="24" />
        <line x1="88" y1="46" x2="226" y2="46" />
        <line x1="88" y1="68" x2="226" y2="68" />
        <line x1="88" y1="88" x2="226" y2="88" />
      </g>
      {/* Stylized soldering station housing */}
      <rect x="14" y="22" width="60" height="62" rx="8" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="1.6" />
      <rect x="22" y="30" width="44" height="20" rx="4" fill="#0F172A" />
      <text x="44" y="43.5" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#7DD3FC">
        REFLOW
      </text>
      <circle cx="32" cy="64" r="6" fill="#E0F2FE" stroke="#1E40AF" strokeWidth="1.3" />
      <circle cx="54" cy="64" r="6" fill="#FFD6E8" stroke="#9D174D" strokeWidth="1.3" />
      {/* Soldering pen icon */}
      <path d="M62 78 L78 58 L83 62 L67 82 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="1.1" />
      <circle cx="82" cy="56" r="2.2" fill="#F472B6" className={reduced ? undefined : "aero-aura-breath"} />
      {/* Stylized thermal profile curve (no fabricated numeric measurements) */}
      <rect x="86" y="18" width="142" height="72" rx="7" fill="rgba(255,255,255,0.78)" stroke="#C4B5FD" strokeWidth="1.2" />
      <path
        d="M94 82 C110 80, 120 56, 138 54 C156 52, 168 30, 184 30 C198 30, 206 60, 222 80"
        stroke={`url(#${gCurve})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      {!reduced && (
        <path
          d="M94 82 C110 80, 120 56, 138 54 C156 52, 168 30, 184 30 C198 30, 206 60, 222 80"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          className="pcb-signal-line pcb-signal-slow"
          opacity="0.85"
        />
      )}
      <text x="94" y="29" fontSize="6" fontFamily="monospace" fontWeight="700" fill="#6D28D9">
        PROFIL THERMIQUE ILLUSTRATIF
      </text>
      <text x="14" y="104" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#4C1D95" opacity="0.8">
        STATION AIR CHAUD &amp; MICRO-SOUDURE
      </text>
    </svg>
  );
}

function ScopeSchematic({ uid, reduced }: { uid: string; reduced: boolean }) {
  const gLens = `${uid}-sc-lens`;

  return (
    <svg viewBox="0 0 240 112" className="block h-[108px] w-full" aria-hidden="true" fill="none">
      <defs>
        <radialGradient id={gLens} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#E0F7FF" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </radialGradient>
      </defs>
      <rect width="240" height="112" fill="#E6F4FF" />
      {/* Background blurred traces */}
      <g stroke="#93C5FD" strokeWidth="3" opacity="0.35">
        <path d="M0 32 H70 M170 32 H240 M0 74 H64 M176 74 H240" />
      </g>
      {/* Circular optical microscope viewport */}
      <circle cx="120" cy="54" r="42" fill={`url(#${gLens})`} stroke="#1E40AF" strokeWidth="3" />
      <circle cx="120" cy="54" r="37" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
      {/* Copper jumper trace + UV mask dot inside scope */}
      <path d="M84 62 H108 L120 48 H156" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="108" y="42" width="24" height="14" rx="2.5" fill="#FDE68A" stroke="#92400E" strokeWidth="1.3" />
      <rect x="114" y="44" width="12" height="10" rx="1" fill="#475569" />
      <circle cx="120" cy="49" r="3" fill="#86EFAC" opacity="0.7" />
      {/* Precision reticle */}
      <g stroke="#0284C7" strokeWidth="0.9" opacity="0.75">
        <line x1="120" y1="16" x2="120" y2="92" strokeDasharray="3 3" />
        <line x1="82" y1="54" x2="158" y2="54" strokeDasharray="3 3" />
        <circle cx="120" cy="54" r="14" className={reduced ? undefined : "aero-aura-breath"} />
      </g>
      {/* Aero glass highlight arc */}
      <path d="M95 36 C103 25, 118 20, 134 24" stroke="rgba(255,255,255,0.92)" strokeWidth="3.5" strokeLinecap="round" />
      <text x="10" y="106" fontSize="6.5" fontFamily="monospace" fontWeight="700" fill="#0C4A6E" opacity="0.8">
        MICROSCOPE OPTIQUE // VUE ILLUSTRATIVE
      </text>
    </svg>
  );
}
