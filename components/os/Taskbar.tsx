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
} from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { KiraOrbIcon } from "@/components/ui/RetroIcons";
import { GlossButton } from "@/components/ui/GlossButton";

export function Taskbar() {
  const {
    crtEnabled,
    toggleCrt,
    soundEnabled,
    toggleSound,
    openContactModal,
    activeSection,
    playSound,
  } = useOS();
  const { content: siteConfig, canEdit, editorOpen, openEditor, closeEditor } =
    useSiteContent();

  const pathname = usePathname();
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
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
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className="aero-glass-bar fixed inset-x-0 top-0 z-50 border-b-2 md:top-auto md:bottom-0 md:border-t-2 md:border-b-0"
      aria-label="Barre de navigation Kira OS"
    >
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-2 px-2.5 sm:px-4">
        {/* Left: Start Orb + Window Shortcuts */}
        <div className="relative flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMenuOpen((prev) => !prev);
              playSound("click");
            }}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="aero-gloss-btn flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold tracking-tight"
          >
            <KiraOrbIcon className="h-6 w-6 shrink-0" />
            <span className="font-pixel hidden text-[11px] sm:inline">
              {siteConfig.brand.shortName}
            </span>
          </button>

          {/* Desktop shortcuts */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navItems.map((item) => {
              const targetHref = isHome ? item.href : `/${item.href}`;
              const isActive = isHome && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={targetHref}
                  onClick={() => playSound("click")}
                  className={`flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-all ${
                    isActive
                      ? "border-[#1E40AF]/60 bg-white/95 text-[#1E40AF] shadow-[inset_0_1px_0_white,0_2px_6px_rgba(30,64,175,0.18)]"
                      : "border-transparent bg-white/35 text-[#0F172A] hover:border-[#38BDF8]/60 hover:bg-white/80"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      isActive ? "bg-[#0077FF]" : "bg-[#64748B]/60"
                    }`}
                  />
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Start Menu Popover */}
          <AnimatePresence>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setMenuOpen(false)}
                  aria-hidden="true"
                />
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="aero-window-sm absolute top-13 left-0 z-50 w-72 md:top-auto md:bottom-13"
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
                      v2.6
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="px-2 py-1 font-mono text-[10px] font-bold uppercase text-[#475569]">
                      Navigation rapide
                    </p>
                    <div className="space-y-1">
                      {siteConfig.navItems.map((item) => (
                        <a
                          key={item.id}
                          role="menuitem"
                          href={isHome ? item.href : `/${item.href}`}
                          onClick={() => {
                            setMenuOpen(false);
                            playSound("click");
                          }}
                          className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#E0F2FE] hover:text-[#1E40AF]"
                        >
                          <FolderOpen className="h-4 w-4 text-[#0077FF]" />
                          {item.label}
                        </a>
                      ))}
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
                        Confidentialité & RGPD
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Center/Right: Permanent Glossy CTA + System Tray */}
        <div className="flex shrink-0 items-center gap-2">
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
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-all ${
                editorOpen
                  ? "border-[#1E40AF] bg-[#1E40AF] text-white shadow-sm"
                  : "border-[#1E40AF]/40 bg-white/90 text-[#1E40AF] hover:border-[#0077FF] hover:bg-[#E0F2FE]"
              }`}
            >
              <Pencil className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Éditer</span>
            </button>
          )}

          <GlossButton
            variant="sakura"
            size="sm"
            pulse
            onClick={() => openContactModal()}
            className="h-9 px-3.5 text-xs sm:px-4"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap">Contactez-nous !</span>
            <Sparkles className="hidden h-3 w-3 sm:inline" aria-hidden="true" />
          </GlossButton>

          {/* System tray */}
          <div className="flex h-9 items-center gap-1 rounded-full border border-[#1E40AF]/30 bg-white/70 px-1.5 shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)]">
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
              className="hidden border-l border-[#CBD5E1] pl-2 pr-1.5 font-mono text-[11px] font-bold text-[#0F172A] sm:inline"
            >
              {clock}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
