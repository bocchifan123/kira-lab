"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Sparkles } from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";

interface MascotMood {
  bubble: string;
  side: "left" | "right";
  label: string;
}

const SECTION_MOODS: Record<string, MascotMood> = {
  accueil: {
    bubble: "Bienvenue à l'atelier ! Besoin d'un sauvetage ? ✦",
    side: "right",
    label: "ACCUEIL",
  },
  services: {
    bubble: "Micro-soudure, BGA, données ou modding : clique un onglet !",
    side: "left",
    label: "SERVICES",
  },
  process: {
    bubble: "4 étapes simples, devis clair avant toute soudure.",
    side: "right",
    label: "PROCESS",
  },
  galerie: {
    bubble: "Ouvre une fiche .raw pour voir la panne et le résultat !",
    side: "left",
    label: "GALERIE",
  },
  contact: {
    bubble: "Écris-nous ici : réponse sous 24h ouvrées !",
    side: "left",
    label: "CONTACT",
  },
};

function FallbackPixelMascot({ className = "h-20 w-20" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} pixelated`}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <rect width="24" height="24" fill="#FFD6E8" />
      <rect x="0" y="0" width="6" height="6" fill="#E0F2FE" />
      <rect x="12" y="0" width="6" height="6" fill="#E0F2FE" />
      <rect x="6" y="6" width="6" height="6" fill="#E0F2FE" />
      <rect x="18" y="6" width="6" height="6" fill="#E0F2FE" />
      <rect x="0" y="12" width="6" height="6" fill="#E0F2FE" />
      <rect x="12" y="12" width="6" height="6" fill="#E0F2FE" />
      <rect x="6" y="18" width="6" height="6" fill="#E0F2FE" />
      <rect x="18" y="18" width="6" height="6" fill="#E0F2FE" />
      {/* Wing hairclips */}
      <rect x="3" y="6" width="3" height="2" fill="#FFFFFF" />
      <rect x="18" y="6" width="3" height="2" fill="#FFFFFF" />
      {/* Hair back */}
      <rect x="4" y="8" width="16" height="10" fill="#0284C7" />
      <rect x="6" y="4" width="12" height="5" fill="#38BDF8" />
      <rect x="5" y="6" width="14" height="4" fill="#38BDF8" />
      {/* Face */}
      <rect x="7" y="8" width="10" height="8" fill="#FFE4D6" />
      {/* Bangs */}
      <rect x="6" y="7" width="4" height="3" fill="#7DD3FC" />
      <rect x="14" y="7" width="4" height="3" fill="#7DD3FC" />
      <rect x="10" y="7" width="4" height="2" fill="#38BDF8" />
      {/* Eyes */}
      <rect x="8" y="11" width="2" height="3" fill="#1E40AF" />
      <rect x="14" y="11" width="2" height="3" fill="#1E40AF" />
      <rect x="8" y="11" width="1" height="1" fill="#FFFFFF" />
      <rect x="14" y="11" width="1" height="1" fill="#FFFFFF" />
      {/* Blush + smile */}
      <rect x="7" y="14" width="2" height="1" fill="#FF85C0" />
      <rect x="15" y="14" width="2" height="1" fill="#FF85C0" />
      <rect x="11" y="14" width="2" height="1" fill="#9D174D" />
      {/* Lab jacket */}
      <rect x="7" y="16" width="10" height="8" fill="#FFFFFF" />
      <rect x="10" y="16" width="4" height="8" fill="#0077FF" />
      <rect x="11" y="17" width="2" height="2" fill="#FF85C0" />
    </svg>
  );
}

export function LabMascotWindow() {
  const { activeSection, playSound } = useOS();
  const { editorOpen } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(false);
  const [collapsed, setCollapsed] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setIsDesktop(mq.matches);
      setCollapsed(!mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setBounceKey((k) => k + 1);
  }, [activeSection]);

  const mood = SECTION_MOODS[activeSection] ?? SECTION_MOODS.accueil;
  // Always keep mascot on the left when the right-side text editor drawer is open
  const targetSide: "left" | "right" = editorOpen ? "left" : mood.side;
  const mascotSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/mascot-kira.png`;

  // Collapsed pill view (default on mobile, minimized on desktop)
  if (collapsed) {
    return (
      <motion.button
        type="button"
        onClick={() => {
          setCollapsed(false);
          playSound("bubble");
        }}
        initial={false}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
        aria-label="Afficher la mascotte Kira_Chan.exe"
        className={`fixed bottom-4 z-[60] flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#9D174D] bg-gradient-to-b from-[#FFFFFF] via-[#FFD6E8] to-[#F472B6] p-1 pr-3 shadow-[0_10px_24px_-8px_rgba(157,23,77,0.55),inset_0_1px_0_white] md:bottom-18 ${
          targetSide === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5"
        }`}
      >
        <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-white bg-[#E0F2FE] shadow-inner">
          {imgError ? (
            <FallbackPixelMascot className="h-full w-full" />
          ) : (
            <img
              src={mascotSrc}
              alt="Mascotte Kira-Chan"
              onError={() => setImgError(true)}
              className="pixelated h-full w-full object-cover"
            />
          )}
        </div>
        <span className="font-mono text-[10px] font-bold text-[#831843]">
          Kira_Chan
        </span>
      </motion.button>
    );
  }

  return (
    <motion.div
      layout
      drag={isDesktop}
      dragMomentum={false}
      dragElastic={0.08}
      dragConstraints={{ left: -240, right: 240, top: -320, bottom: 20 }}
      transition={{ type: "spring", stiffness: 210, damping: 24 }}
      className={`fixed bottom-4 z-[60] w-[228px] select-none md:bottom-18 ${
        targetSide === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5"
      }`}
    >
      <div className="aero-window-sm border-[#9D174D] bg-[#F5FAFF]/95 backdrop-blur-sm">
        {/* Titlebar */}
        <div
          className={`aero-titlebar-sakura flex items-center justify-between gap-2 px-2.5 py-1.5 text-white ${
            isDesktop ? "cursor-grab active:cursor-grabbing" : ""
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span className="font-mono truncate text-[11px] font-bold">
              Kira_Chan.exe
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setCollapsed(true);
              playSound("close");
            }}
            aria-label="Réduire la fenêtre mascotte"
            className="aero-control-orb aero-orb-blue h-5 w-5 cursor-pointer"
          >
            <Minus className="h-3 w-3 stroke-[3]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-2.5">
          <div className="flex items-start gap-2.5">
            {/* Pixel art mascot frame */}
            <motion.div
              key={bounceKey}
              initial={shouldReduceMotion ? false : { y: 4, scale: 0.94 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-[#1E40AF] bg-[#E0F2FE] shadow-[inset_0_1px_0_white,0_4px_10px_-4px_rgba(30,64,175,0.35)]"
            >
              {imgError ? (
                <FallbackPixelMascot className="h-full w-full" />
              ) : (
                <img
                  src={mascotSrc}
                  alt="Mascotte pixel Kira-Chan aux cheveux bleus"
                  onError={() => setImgError(true)}
                  className="pixelated h-full w-full object-cover"
                />
              )}
              <span className="absolute right-0.5 bottom-0.5 rounded bg-[#1E40AF]/85 px-1 font-mono text-[8px] font-bold text-white">
                {mood.label}
              </span>
            </motion.div>

            {/* Speech bubble */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="relative min-w-0 flex-1 rounded-xl border border-[#FF85C0]/65 bg-white p-2 text-[11px] leading-snug font-semibold text-[#0F172A] shadow-sm"
              >
                {mood.bubble}
              </motion.div>
            </AnimatePresence>
          </div>

          {isDesktop && (
            <p className="mt-1.5 text-center font-mono text-[9px] font-bold text-[#64748B]">
              Glissable • Suit la section active
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
