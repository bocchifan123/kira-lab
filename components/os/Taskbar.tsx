"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  Monitor,
  Pencil,
  Volume2,
  VolumeX,
  FolderOpen,
  ShieldCheck,
  FileText,
  Sparkles,
  Power,
} from "lucide-react";
import {
  OS_SECTIONS,
  useOS,
  type SectionId,
} from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { useKiraMascot } from "@/components/mascot/KiraMascotProvider";
import { KiraOrbIcon } from "@/components/ui/RetroIcons";
import { GlossButton } from "@/components/ui/GlossButton";

function isSectionId(id: string): id is SectionId {
  return (OS_SECTIONS as readonly string[]).includes(id);
}

export function Taskbar() {
  const {
    crtEnabled,
    toggleCrt,
    soundEnabled,
    toggleSound,
    mascotEnabled,
    toggleMascot,
    triggerMascotWave,
    openContactModal,
    activeSection,
    goToSection,
    playSound,
  } = useOS();
  const { content: siteConfig, canEdit, editorOpen, openEditor, closeEditor } =
    useSiteContent();
  const { state: kiraState } = useKiraMascot();

  const pathname = usePathname();
  const isHome = pathname === "/";
  const mascotSrc = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/mascot-kira.png`;

  const [menuOpen, setMenuOpen] = useState(false);
  const [kiraOpen, setKiraOpen] = useState(false);
  const [clock, setClock] = useState<string>("--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setKiraOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    if (isHome && isSectionId(id)) {
      e.preventDefault();
      goToSection(id);
      setMenuOpen(false);
    } else {
      playSound("click");
      setMenuOpen(false);
    }
  };

  return (
    <header
      className="aero-top-bar fixed inset-x-0 top-0 z-[1000] w-full"
      aria-label="Barre de navigation supérieure Kira OS"
    >
      <div className="relative mx-auto flex h-14 max-w-[1680px] items-center justify-between gap-2 px-2.5 sm:px-4">
        {/* Left: Start Orb + Dropdown Menu */}
        <div className="relative flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              setKiraOpen(false);
              playSound("click");
            }}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="aero-gloss-btn flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-tight"
          >
            <KiraOrbIcon className="h-5 w-5 shrink-0" />
            <span className="font-pixel hidden text-[11px] sm:inline">
              {siteConfig.brand.shortName}
            </span>
          </button>

          {/* Start Menu Popover (opens downward below Top OS Bar) */}
          <AnimatePresence>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-[1005]"
                  onClick={() => setMenuOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="aero-window-sm absolute top-13 left-0 z-[1010] w-72"
                >
                  <div className="aero-titlebar flex items-center justify-between px-3 py-2 text-white">
                    <span className="font-mono flex items-center gap-2 text-xs font-bold">
                      <KiraOrbIcon className="h-4 w-4" />
                      {siteConfig.brand.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[10px] font-semibold opacity-90"
                    >
                      OS 2.7
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#475569]">
                      Raccourcis bureau
                    </p>
                    <div className="space-y-1">
                      {siteConfig.navItems.map((item, idx) => {
                        const isActive = isHome && activeSection === item.id;
                        return (
                          <a
                            key={item.id}
                            role="menuitem"
                            href={isHome ? item.href : `/${item.href}`}
                            onClick={(e) => handleNavClick(e, item.id)}
                            className={`flex items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors ${
                              isActive
                                ? "bg-[#E0F2FE] text-[#1E40AF]"
                                : "text-[#0F172A] hover:bg-[#E0F2FE] hover:text-[#1E40AF]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <FolderOpen className="h-4 w-4 text-[#0077FF]" />
                              {item.label}
                            </span>
                            <span className="font-mono text-[10px] text-[#64748B]">
                              0{idx + 1}
                            </span>
                          </a>
                        );
                      })}
                    </div>

                    <div className="my-2 border-t border-[#CBD5E1]" />

                    <div className="space-y-1">
                      <Link
                        role="menuitem"
                        href="/mentions-legales"
                        onClick={() => {
                          setMenuOpen(false);
                          playSound("click");
                        }}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#FFD6E8]/60 hover:text-[#831843]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Mentions légales
                      </Link>
                      <Link
                        role="menuitem"
                        href="/politique-confidentialite"
                        onClick={() => {
                          setMenuOpen(false);
                          playSound("click");
                        }}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#FFD6E8]/60 hover:text-[#831843]"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Confidentialité &amp; RGPD
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Center: Glossy Shortcuts Pill Tabs */}
        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 rounded-full border border-white/85 bg-white/45 p-1 shadow-[inset_0_1px_3px_rgba(30,64,175,0.12),0_2px_10px_-4px_rgba(56,189,248,0.28)] backdrop-blur-md lg:flex"
        >
          {siteConfig.navItems.map((item) => {
            const targetHref = isHome ? item.href : `/${item.href}`;
            const isActive = isHome && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={targetHref}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-all ${
                  isActive
                    ? "text-[#0B3A8A]"
                    : "text-[#1E293B] hover:bg-white/75 hover:text-[#0077FF]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="topbar-active-chrome"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-white/95 bg-gradient-to-b from-white via-[#E0F2FE] to-[#BAE6FD] shadow-[0_0_14px_rgba(56,189,248,0.58),0_0_6px_rgba(255,133,192,0.34),inset_0_1px_0_white]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`relative z-10 h-1.5 w-1.5 rounded-full transition-colors ${
                    isActive
                      ? "bg-[#EC4899] shadow-[0_0_6px_#EC4899]"
                      : "bg-[#64748B]/55"
                  }`}
                />
                <span className="relative z-10 whitespace-nowrap">
                  {item.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="topbar-active-glow-bar"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute right-3 bottom-0.5 left-3 z-10 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#FFFFFF] to-[#F472B6] shadow-[0_0_6px_rgba(56,189,248,0.85)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Edit button + CTA + LAB ONLINE + System Tray */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {canEdit && isHome && (
            <button
              type="button"
              onClick={() => {
                if (editorOpen) {
                  closeEditor();
                } else {
                  openEditor();
                }
                playSound("click");
              }}
              aria-pressed={editorOpen}
              title="Ouvrir l'éditeur de textes en direct"
              className={`inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-bold transition-all sm:px-3 ${
                editorOpen
                  ? "border-[#1E40AF] bg-[#1E40AF] text-white shadow-sm"
                  : "border-white/90 bg-white/80 text-[#1E40AF] hover:border-[#0077FF] hover:bg-[#E0F2FE]"
              }`}
            >
              <Pencil className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">Éditer</span>
            </button>
          )}

          <GlossButton
            variant="sakura"
            size="sm"
            pulse
            onClick={() => openContactModal()}
            className="h-8.5 px-3 text-xs sm:px-3.5"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden whitespace-nowrap sm:inline">
              Contactez-nous !
            </span>
            <span className="whitespace-nowrap sm:hidden">Devis</span>
            <Sparkles className="hidden h-3 w-3 md:inline" aria-hidden="true" />
          </GlossButton>

          {/* System tray pill */}
          <div className="relative flex h-9 items-center gap-1 rounded-full border border-white/90 bg-white/70 px-1.5 shadow-[inset_0_1px_2px_rgba(15,23,42,0.08),0_2px_8px_-3px_rgba(30,64,175,0.22)] backdrop-blur-md">
            <span className="hidden items-center gap-1.5 border-r border-[#CBD5E1]/90 pr-2 pl-1.5 font-mono text-[10px] font-bold tracking-tight text-[#065F46] xl:inline-flex">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E]"
              />
              LAB ONLINE
            </span>

            {isHome && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setKiraOpen((prev) => !prev);
                    setMenuOpen(false);
                    playSound("bubble");
                  }}
                  aria-expanded={kiraOpen}
                  aria-haspopup="dialog"
                  title="Kira_Chan.exe — Statut & contrôles de la mascotte"
                  className={`relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-all ${
                    kiraOpen
                      ? "border-[#DB2777] bg-[#FFD6E8] ring-2 ring-[#FF85C0]/50"
                      : "border-[#FF85C0]/70 bg-gradient-to-b from-white to-[#FFE4F1] hover:border-[#DB2777]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mascotSrc}
                    alt="Kira-Chan"
                    className={`pixelated h-5 w-5 rounded-full object-cover ${
                      mascotEnabled ? "" : "opacity-65 grayscale"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border border-white ${
                      mascotEnabled ? "bg-[#22C55E]" : "bg-[#94A3B8]"
                    }`}
                  />
                  <span className="sr-only">
                    Ouvrir le panneau Kira_Chan.exe (
                    {mascotEnabled ? "active" : "réduite"})
                  </span>
                </button>

                <AnimatePresence>
                  {kiraOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-[1005]"
                        onClick={() => setKiraOpen(false)}
                        aria-hidden="true"
                      />
                      <motion.div
                        role="dialog"
                        aria-label="Kira_Chan.exe — Statut de la mascotte"
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="aero-window-sm absolute top-11 right-0 z-[1010] w-64 border-[#9D174D]"
                      >
                        <div className="aero-titlebar-sakura flex items-center justify-between px-2.5 py-1.5 text-white">
                          <span className="font-mono flex items-center gap-1.5 text-[11px] font-bold">
                            <Sparkles className="h-3 w-3" />
                            Kira_Chan.exe
                          </span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase ${
                              mascotEnabled
                                ? "bg-white/25 text-white"
                                : "bg-black/20 text-white/90"
                            }`}
                          >
                            {mascotEnabled ? "Active" : "Réduite"}
                          </span>
                        </div>

                        <div className="p-3">
                          <div className="flex items-center gap-2.5">
                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-[#1E40AF]/70 bg-[#E0F2FE] shadow-inner">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={mascotSrc}
                                alt="Portrait original de Kira-Chan"
                                className={`pixelated h-full w-full object-cover ${
                                  mascotEnabled ? "" : "opacity-70 grayscale"
                                }`}
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-mono text-[10px] font-bold uppercase text-[#9D174D]">
                                Assistant OS
                              </p>
                              <p className="mt-0.5 text-xs leading-snug font-bold text-[#0F172A]">
                                {mascotEnabled
                                  ? kiraState.activityLabel
                                  : "Réduite dans la barre"}
                              </p>
                              {mascotEnabled && (
                                <p className="mt-0.5 truncate font-mono text-[10px] text-[#475569]">
                                  {kiraState.windowLabel}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="mt-3 grid grid-cols-2 gap-1.5">
                            <GlossButton
                              variant="sakura"
                              size="sm"
                              onClick={() => {
                                triggerMascotWave();
                                setKiraOpen(false);
                              }}
                              className="w-full px-2.5 py-1.5 text-[11px]"
                            >
                              <Sparkles className="h-3 w-3 shrink-0" />
                              Coucou !
                            </GlossButton>
                            <button
                              type="button"
                              onClick={() => toggleMascot()}
                              className="inline-flex w-full cursor-pointer items-center justify-center gap-1 rounded-full border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#334155] transition-colors hover:border-[#0077FF] hover:bg-[#E0F2FE] hover:text-[#1E40AF]"
                            >
                              <Power className="h-3 w-3 shrink-0" />
                              {mascotEnabled ? "Réduire" : "Afficher"}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}

            <button
              type="button"
              onClick={toggleCrt}
              aria-pressed={crtEnabled}
              title={crtEnabled ? "Désactiver l'effet CRT" : "Activer l'effet CRT"}
              className={`flex h-7 cursor-pointer items-center gap-1 rounded-full px-2 font-mono text-[10px] font-bold transition-colors ${
                crtEnabled
                  ? "bg-[#1E40AF] text-white"
                  : "text-[#334155] hover:bg-[#E0F2FE]"
              }`}
            >
              <Monitor className="h-3 w-3" />
              <span className="hidden sm:inline">CRT</span>
              <span className="sr-only">
                Effet CRT {crtEnabled ? "activé" : "désactivé"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              title={
                soundEnabled
                  ? "Couper les sons rétro"
                  : "Activer les sons rétro UI"
              }
              className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition-colors ${
                soundEnabled
                  ? "bg-[#16A34A] text-white"
                  : "text-[#334155] hover:bg-[#E0F2FE]"
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="sr-only">
                Sons UI {soundEnabled ? "activés" : "désactivés"}
              </span>
            </button>

            <span
              suppressHydrationWarning
              className="hidden border-l border-[#CBD5E1]/90 pr-1.5 pl-2 font-mono text-[11px] font-bold text-[#0F172A] sm:inline"
            >
              {clock}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
