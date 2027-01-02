"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  CheckCircle2,
  Clock,
  MapPin,
  Microscope,
  Package,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { type ContactCategory } from "@/lib/site-config";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { SectionEditButton } from "@/components/os/SectionEditButton";
import { LabBenchWidget } from "@/components/os/LabBenchWidget";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { GlossButton } from "@/components/ui/GlossButton";
import { PixelBadge } from "@/components/ui/PixelBadge";
import {
  ClownfishSvg,
  KiraOrbIcon,
  WireframeGlobeChip,
} from "@/components/ui/RetroIcons";

const emptySubscribe = () => () => {};

export function HeroSection() {
  const {
    openContactModal,
    playSound,
    fishModalOpen,
    setFishModalOpen,
    goToSection,
  } = useOS();
  const { content: siteConfig } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const portalTarget = useSyncExternalStore(
    emptySubscribe,
    () => document.body,
    () => null
  );

  const [selectedDiagId, setSelectedDiagId] = useState<string | null>(null);
  const [liveClock, setLiveClock] = useState<string>("Synchronisation...");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const datePart = now.toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      });
      const timePart = now.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      setLiveClock(`${datePart} • ${timePart}`);
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!fishModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFishModalOpen(false);
        playSound("close");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fishModalOpen, setFishModalOpen, playSound]);

  const selectedDiag = siteConfig.miniDiagnostics.find(
    (d) => d.id === selectedDiagId
  );

  const handleOpenFish = () => {
    setFishModalOpen(true);
    playSound("bubble");
  };

  const handleStartFromDiag = (category: ContactCategory) => {
    setFishModalOpen(false);
    openContactModal(category);
  };

  return (
    <section
      id="accueil"
      className="relative mx-auto w-full max-w-[1060px] px-1 py-1.5 sm:px-2 sm:py-2"
    >
      {/* Subtle top desktop breadcrumb / status strip */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1E40AF]/25 bg-white/75 px-3 py-1 shadow-[inset_0_1px_0_white] backdrop-blur-sm">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]"
          />
          <span className="font-mono text-[11px] font-bold text-[#0F172A]">
            C:\Kira_Lab\Desktop
          </span>
          <span
            aria-hidden="true"
            className="hidden text-[#94A3B8] sm:inline"
          >
            •
          </span>
          <span className="hidden text-[11px] font-semibold text-[#334155] sm:inline">
            {siteConfig.brand.jpSlogan}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            suppressHydrationWarning
            aria-label="Date et heure locales"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E40AF]/35 bg-white/90 px-3 py-0.5 font-mono text-[11px] font-bold text-[#0F172A] shadow-[inset_0_1px_0_white,0_2px_8px_-3px_rgba(30,64,175,0.22)] backdrop-blur-sm"
          >
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#0077FF]" />
            <span>{liveClock}</span>
          </span>
          <SectionEditButton tab="hero" label="Éditer l'accueil" />
        </div>
      </div>

      {/* Main interactive desktop layout */}
      <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_286px] lg:items-start">
        {/* Main Central Window: Kira_OS.exe */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <AeroWindow
            title="Kira_OS.exe"
            theme="blue"
            anchorId="hero-main"
            showMenuBar
            menuItems={["Fichier", "Édition", "Affichage", "Atelier"]}
            icon={<KiraOrbIcon className="h-4 w-4" />}
            bodyClassName="p-4 sm:p-6 lg:p-7"
          >
            {/* Subtle interior corner halftone */}
            <div
              aria-hidden="true"
              className="bg-halftone pointer-events-none absolute top-0 right-0 h-56 w-64 opacity-30 [mask-image:radial-gradient(circle_at_top_right,black_0%,transparent_72%)]"
            />

            <div className="relative grid grid-cols-1 items-center gap-7 md:grid-cols-12">
              {/* Left Copy Column */}
              <div className="md:col-span-7">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <PixelBadge tone="sky" jp="マイクロはんだ">
                    {siteConfig.hero.workshopBadge}
                  </PixelBadge>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#0284C7]/30 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F172A]">
                    <MapPin className="h-3 w-3 text-[#0077FF]" />
                    {siteConfig.location.short}
                  </span>
                </div>

                <h1 className="font-display y2k-chrome-title text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[42px] lg:leading-[1.06] xl:text-[44px]">
                  {siteConfig.brand.name}
                </h1>

                <p className="mt-4 max-w-xl text-base leading-relaxed font-semibold text-[#0F172A] sm:text-lg">
                  {siteConfig.hero.subtitle}
                </p>

                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#334155]">
                  {siteConfig.hero.descriptionPrefix}{" "}
                  <strong className="font-semibold text-[#0F172A]">
                    {siteConfig.location.full}
                  </strong>
                  .
                </p>

                {/* Primary CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <GlossButton
                    variant="blue"
                    size="lg"
                    onClick={() => openContactModal()}
                  >
                    <Wrench className="h-4 w-4" />
                    {siteConfig.hero.ctaPrimary}
                  </GlossButton>

                  <GlossButton
                    variant="glass"
                    size="lg"
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      goToSection("services");
                    }}
                  >
                    {siteConfig.hero.ctaSecondary}
                    <ArrowDownRight className="h-4 w-4 text-[#0077FF]" />
                  </GlossButton>
                </div>

                {/* Reassurance pills */}
                <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#CBD5E1]/90 pt-5 sm:grid-cols-3">
                  {siteConfig.trustBadges.map((badge, idx) => {
                    const Icon =
                      idx === 0
                        ? Microscope
                        : idx === 1
                          ? ShieldCheck
                          : Package;
                    return (
                      <div
                        key={badge.title}
                        className="flex items-start gap-2 rounded-xl border border-[#CBD5E1]/80 bg-white/85 px-3 py-2 shadow-[inset_0_1px_0_white]"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#0077FF]" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#0F172A]">
                            {badge.title}
                          </p>
                          <p className="text-[11px] leading-snug text-[#475569]">
                            {badge.subtitle}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Visual Column: Lightweight SVG Wireframe Globe + Chrome BGA Chip */}
              <div className="flex flex-col items-center justify-center md:col-span-5">
                <div className="relative flex w-full max-w-[270px] flex-col items-center overflow-hidden rounded-2xl border-2 border-[#BFDBFE] bg-gradient-to-b from-[#E0F2FE]/80 via-[#FFFFFF]/80 to-[#FFD6E8]/45 p-4 shadow-[inset_0_1px_0_white,0_12px_28px_-14px_rgba(30,64,175,0.28)]">
                  {/* Subtle decorative PCB traces behind globe chip */}
                  <svg
                    viewBox="0 0 240 240"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                    aria-hidden="true"
                    fill="none"
                  >
                    <g stroke="#7DD3FC" strokeWidth="1.4" strokeLinecap="round">
                      <path d="M0 36 H52 L72 56" />
                      <path d="M240 44 H188 L168 64" />
                      <path d="M0 176 H46 L68 154" />
                      <path d="M240 168 H192 L170 146" />
                    </g>
                    <g stroke="#F9A8D4" strokeWidth="1.3" strokeLinecap="round" opacity="0.65">
                      <path d="M18 112 H44" />
                      <path d="M196 112 H222" />
                    </g>
                    <circle cx="52" cy="36" r="2.8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
                    <circle cx="188" cy="44" r="2.8" fill="#FFE4F1" stroke="#DB2777" strokeWidth="1.2" />
                    <circle cx="46" cy="176" r="2.8" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1.2" />
                    <circle cx="192" cy="168" r="2.8" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.2" />
                    {!shouldReduceMotion && (
                      <>
                        <path
                          d="M0 36 H52 L72 56"
                          stroke="#0284C7"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          className="pcb-signal-line"
                        />
                        <path
                          d="M240 168 H192 L170 146"
                          stroke="#EC4899"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          className="pcb-signal-line pcb-signal-slow"
                        />
                      </>
                    )}
                  </svg>

                  <motion.div
                    className="relative"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [0, -8, 0] }
                    }
                    transition={{
                      duration: 4.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <WireframeGlobeChip className="h-48 w-48 sm:h-52 sm:w-52" />
                  </motion.div>

                  <div className="relative mt-1 flex w-full items-center justify-between rounded-lg border border-[#CBD5E1] bg-white/90 px-3 py-1.5 font-mono text-[11px]">
                    <span className="font-bold text-[#1E40AF]">BGA // 01005</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      PRÊT
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </AeroWindow>
        </motion.div>

        {/* Satellite Mini-Windows (Draggable on desktop, clean stack on mobile) */}
        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 lg:flex lg:flex-col">
          {/* Statut_Labo.exe */}
          <AeroWindow
            title="Statut_Labo.exe"
            theme="mint"
            anchorId="hero-status"
            compact
            draggable
            icon={
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full bg-[#DCFCE7] ring-2 ring-[#14532D]/40"
              />
            }
            bodyClassName="p-4"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]" />
              <p className="font-mono text-xs font-bold uppercase text-[#14532D]">
                {siteConfig.contact.statusLabel}
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed font-semibold text-[#0F172A]">
              {siteConfig.hero.statusLine}
            </p>
            <div className="mt-3 space-y-1.5 rounded-lg border border-[#CBD5E1] bg-white/90 p-2.5 text-[11px] text-[#334155]">
              <div className="flex items-center justify-between gap-2">
                <span>Réponse estimée</span>
                <span className="font-mono font-bold text-[#1E40AF]">
                  {siteConfig.hero.statusDelay}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span>Envoi postal</span>
                <span className="font-mono font-bold text-[#15803D]">
                  {siteConfig.hero.statusShipping}
                </span>
              </div>
            </div>
            <p className="mt-2 hidden font-mono text-[10px] text-[#64748B] lg:block">
              {siteConfig.hero.statusDragHint}
            </p>
          </AeroWindow>

          {/* Totally_not_a_virus.exe — Playful Easter Egg Trigger */}
          <AeroWindow
            title="Totally_not_a_virus.exe"
            theme="sakura"
            compact
            draggable
            icon={<Sparkles className="h-3.5 w-3.5" />}
            bodyClassName="p-4"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DB2777]/35 bg-gradient-to-b from-[#FFD6E8] to-[#FF85C0]/60 shadow-[inset_0_1px_0_white]">
                <span className="font-pixel text-xs font-bold text-[#831843]">
                  Y2K
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0F172A]">
                  {siteConfig.hero.virusTitle}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#334155]">
                  {siteConfig.hero.virusSubtitle}
                </p>
              </div>
            </div>

            <div className="mt-3">
              <GlossButton
                variant="sakura"
                size="sm"
                onClick={handleOpenFish}
                className="w-full"
              >
                {siteConfig.hero.virusButton}
              </GlossButton>
            </div>
          </AeroWindow>

          {/* Decorative Lab Bench Widget */}
          <div className="md:col-span-2 lg:col-span-1">
            <LabBenchWidget />
          </div>
        </div>
      </div>

      {/* Bonus Window: Fish.exe (Clownfish + Fun Console Diagnostic) */}
      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {fishModalOpen && (
              <div
                className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#0F172A]/45 p-4 pt-20 backdrop-blur-[3px]"
                onClick={() => {
                  setFishModalOpen(false);
                  playSound("close");
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="fish-dialog-title"
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="w-full max-w-md"
                  onClick={(e) => e.stopPropagation()}
                >
                  <AeroWindow
                    title="Fish.exe — Diagnostic Express"
                    theme="blue"
                    anchorId="modal-fish"
                    showMenuBar
                    menuItems={["Aquarium", "Diagnostic", "Aide"]}
                    onClose={() => {
                      setFishModalOpen(false);
                      playSound("close");
                    }}
                    bodyClassName="max-h-[76vh] overflow-y-auto aero-scrollbar p-4 sm:p-5"
                  >
                    <div className="relative overflow-hidden rounded-xl border-2 border-[#38BDF8] bg-gradient-to-b from-[#BAE6FD] via-[#E0F2FE] to-[#A7F3D0] p-4 text-center shadow-[inset_0_2px_10px_rgba(2,132,199,0.2)]">
                      <motion.div
                        className="mx-auto flex justify-center"
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : {
                                x: [-8, 8, -8],
                                y: [0, -4, 0],
                              }
                        }
                        transition={{
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ClownfishSvg className="h-24 w-36" />
                      </motion.div>
                      <h2
                        id="fish-dialog-title"
                        className="font-mono text-xs font-bold uppercase text-[#0C4A6E]"
                      >
                        Votre appareil fait un bruit bizarre ?
                      </h2>
                      <p className="mt-1 text-xs text-[#0F172A]">
                        Sélectionnez un symptôme pour trouver le bon service :
                      </p>
                    </div>

                    <div className="mt-3 space-y-2">
                      {siteConfig.miniDiagnostics.map((item) => {
                        const active = selectedDiagId === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSelectedDiagId(item.id);
                              playSound("bubble");
                            }}
                            className={`w-full cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all ${
                              active
                                ? "border-[#0077FF] bg-[#E0F2FE] text-[#0F172A] shadow-[inset_0_1px_0_white]"
                                : "border-[#CBD5E1] bg-white text-[#334155] hover:border-[#38BDF8] hover:bg-[#F0F9FF]"
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>

                    {selectedDiag && (
                      <div className="mt-3 rounded-xl border border-[#16A34A]/40 bg-[#DCFCE7]/90 p-3">
                        <p className="font-mono text-[11px] font-bold uppercase text-[#14532D]">
                          Orientation : {selectedDiag.category}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#0F172A]">
                          {selectedDiag.verdict}
                        </p>
                        <GlossButton
                          variant="mint"
                          size="sm"
                          className="mt-2.5 w-full"
                          onClick={() => handleStartFromDiag(selectedDiag.category)}
                        >
                          Demander un devis ({selectedDiag.category})
                        </GlossButton>
                      </div>
                    )}
                  </AeroWindow>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          portalTarget
        )}
    </section>
  );
}
