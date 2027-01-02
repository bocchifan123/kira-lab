"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Cookie } from "lucide-react";
import {
  OS_SECTIONS,
  useOS,
  type SectionId,
} from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";

const SECTION_LABELS: Record<SectionId, string> = {
  accueil: "Accueil",
  services: "Services",
  process: "Process",
  galerie: "Galerie",
  contact: "Contact",
};

interface HorizontalOSWorkspaceProps {
  slides: {
    id: SectionId;
    content: React.ReactNode;
  }[];
}

export function HorizontalOSWorkspace({ slides }: HorizontalOSWorkspaceProps) {
  const {
    activeSection,
    activeSectionIndex,
    goToSectionIndex,
    nextSection,
    prevSection,
    contactModalOpen,
    fishModalOpen,
    activeProject,
    setCookieSettingsOpen,
    playSound,
  } = useOS();
  const { editorOpen } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const wheelLockRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const overlaysLocked =
    contactModalOpen || fishModalOpen || activeProject !== null || editorOpen;

  // Smart mouse wheel -> horizontal slide transition (respects inner vertical scroll)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (overlaysLocked) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX < 6 && absY < 6) return;

      const target = e.target as HTMLElement | null;
      const scroller = target?.closest(
        ".kira-slide-scroll"
      ) as HTMLElement | null;

      // Allow native vertical scroll inside tall slides before paging horizontally
      if (absY >= absX && scroller) {
        const canScrollVertically =
          scroller.scrollHeight - scroller.clientHeight > 6;
        if (canScrollVertically) {
          const atTop = scroller.scrollTop <= 4;
          const atBottom =
            scroller.scrollTop + scroller.clientHeight >=
            scroller.scrollHeight - 4;
          if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
            return;
          }
        }
      }

      const now = Date.now();
      if (now - wheelLockRef.current < 650) {
        e.preventDefault();
        return;
      }

      const dir = absX > absY ? (e.deltaX > 0 ? 1 : -1) : e.deltaY > 0 ? 1 : -1;
      const threshold = absX > absY ? 12 : 18;
      if ((absX > absY ? absX : absY) < threshold) return;

      if (dir > 0 && activeSectionIndex < OS_SECTIONS.length - 1) {
        e.preventDefault();
        wheelLockRef.current = now;
        nextSection();
      } else if (dir < 0 && activeSectionIndex > 0) {
        e.preventDefault();
        wheelLockRef.current = now;
        prevSection();
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [overlaysLocked, activeSectionIndex, nextSection, prevSection]);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (overlaysLocked) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSection();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSection();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overlaysLocked, nextSection, prevSection]);

  // Touch horizontal swipe for mobile/tablet
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (overlaysLocked) return;
    const t = e.touches[0];
    if (t) {
      touchStartRef.current = { x: t.clientX, y: t.clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (overlaysLocked || !touchStartRef.current) return;
    const t = e.changedTouches[0];
    if (!t) {
      touchStartRef.current = null;
      return;
    }

    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0) {
        nextSection();
      } else {
        prevSection();
      }
    }
  };

  const prevLabel =
    activeSectionIndex > 0
      ? SECTION_LABELS[OS_SECTIONS[activeSectionIndex - 1]]
      : null;
  const nextLabel =
    activeSectionIndex < OS_SECTIONS.length - 1
      ? SECTION_LABELS[OS_SECTIONS[activeSectionIndex + 1]]
      : null;

  // Prevent any programmatic browser focus scroll from shifting the clipped frame
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [activeSectionIndex]);

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-x-0 top-[57px] bottom-0 z-10 overflow-hidden"
    >
      {/* Horizontal Fullscreen Track (500vw) */}
      <motion.div
        className="flex h-full"
        style={{ width: `${slides.length * 100}vw` }}
        initial={false}
        animate={{ x: `-${activeSectionIndex * 100}vw` }}
        transition={
          shouldReduceMotion
            ? { duration: 0.16 }
            : { type: "spring", stiffness: 205, damping: 27, mass: 0.9 }
        }
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeSectionIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              inert={!isActive ? true : undefined}
              className="h-full w-screen shrink-0 overflow-hidden"
            >
              <div className="kira-slide-scroll aero-scrollbar flex h-full w-full flex-col overflow-y-auto overscroll-y-contain px-3 pt-3 pb-24 sm:px-6 lg:px-18 lg:pt-4 lg:pb-12">
                <div className="my-auto w-full">{slide.content}</div>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Glossy CD-ROM Lateral Navigation Arrows (Desktop/Tablet) */}
      <div className="fixed top-[42%] left-2.5 z-40 hidden -translate-y-1/2 md:block lg:left-3.5">
        <button
          type="button"
          onClick={prevSection}
          disabled={!prevLabel}
          aria-label={
            prevLabel
              ? `Section précédente : ${prevLabel}`
              : "Première section"
          }
          title={prevLabel ? `← ${prevLabel}` : undefined}
          className={`aero-nav-arrow group relative h-11 w-11 cursor-pointer lg:h-12 lg:w-12 ${
            !prevLabel ? "pointer-events-none opacity-25" : ""
          }`}
        >
          <ChevronLeft className="relative z-10 h-6 w-6 stroke-[2.8] text-[#0B3A8A] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" />
          {prevLabel && (
            <span className="pointer-events-none absolute left-full ml-2.5 hidden rounded-full border border-white/90 bg-white/92 px-2.5 py-1 font-mono text-[10px] font-bold whitespace-nowrap text-[#0F172A] opacity-0 shadow-md backdrop-blur-sm transition-opacity group-hover:opacity-100 lg:inline-block">
              {prevLabel}
            </span>
          )}
        </button>
      </div>

      <div className="fixed top-[42%] right-2.5 z-40 hidden -translate-y-1/2 md:block lg:right-3.5">
        <button
          type="button"
          onClick={nextSection}
          disabled={!nextLabel}
          aria-label={
            nextLabel ? `Section suivante : ${nextLabel}` : "Dernière section"
          }
          title={nextLabel ? `${nextLabel} →` : undefined}
          className={`aero-nav-arrow group relative h-11 w-11 cursor-pointer lg:h-12 lg:w-12 ${
            !nextLabel ? "pointer-events-none opacity-25" : ""
          }`}
        >
          <ChevronRight className="relative z-10 h-6 w-6 stroke-[2.8] text-[#0B3A8A] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]" />
          {nextLabel && (
            <span className="pointer-events-none absolute right-full mr-2.5 hidden rounded-full border border-white/90 bg-white/92 px-2.5 py-1 font-mono text-[10px] font-bold whitespace-nowrap text-[#0F172A] opacity-0 shadow-md backdrop-blur-sm transition-opacity group-hover:opacity-100 lg:inline-block">
              {nextLabel}
            </span>
          )}
        </button>
      </div>

      {/* Discrete Bottom Pagination Pill & Legal Links */}
      <div className="pointer-events-none fixed inset-x-0 bottom-2.5 z-30 flex items-center justify-center px-3">
        <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-white/90 bg-white/70 px-3 py-1.5 shadow-[0_8px_24px_-10px_rgba(30,64,175,0.3),inset_0_1px_0_white] backdrop-blur-md">
          {/* Dots */}
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Pagination des écrans Kira OS"
          >
            {OS_SECTIONS.map((id, idx) => {
              const active = idx === activeSectionIndex;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-label={`Aller à ${SECTION_LABELS[id]} (${idx + 1}/${OS_SECTIONS.length})`}
                  onClick={() => goToSectionIndex(idx)}
                  className={`cursor-pointer rounded-full transition-all ${
                    active
                      ? "h-2.5 w-7 bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#EC4899] shadow-[0_0_8px_rgba(56,189,248,0.65)]"
                      : "h-2.5 w-2.5 border border-[#1E40AF]/30 bg-white/90 hover:border-[#0077FF] hover:bg-[#BAE6FD]"
                  }`}
                />
              );
            })}
          </div>

          <span className="border-l border-[#CBD5E1] pl-2 font-mono text-[10px] font-bold tracking-tight whitespace-nowrap text-[#0F172A] uppercase">
            0{activeSectionIndex + 1}/0{OS_SECTIONS.length}
            <span className="hidden text-[#0284C7] sm:inline">
              {` // ${SECTION_LABELS[activeSection]}`}
            </span>
          </span>

          <span
            aria-hidden="true"
            className="hidden border-l border-[#CBD5E1] pl-2 font-mono text-[9.5px] font-semibold text-[#64748B] lg:inline"
          >
            ← → / molette
          </span>

          <div className="hidden items-center gap-2 border-l border-[#CBD5E1] pl-2 text-[10px] font-bold text-[#1E40AF] md:flex">
            <Link
              href="/mentions-legales"
              className="whitespace-nowrap hover:text-[#DB2777]"
            >
              Mentions
            </Link>
            <Link
              href="/politique-confidentialite"
              className="whitespace-nowrap hover:text-[#DB2777]"
            >
              RGPD
            </Link>
            <button
              type="button"
              onClick={() => {
                setCookieSettingsOpen(true);
                playSound("click");
              }}
              aria-label="Gérer mes préférences de stockage local"
              title="Gérer mes préférences"
              className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0077FF] hover:text-[#1E40AF]"
            >
              <Cookie className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
