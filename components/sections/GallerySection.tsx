"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  FolderOpen,
  Search,
  Wrench,
} from "lucide-react";
import {
  type ContactCategory,
  type GalleryProject,
} from "@/lib/site-config";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { SectionEditButton } from "@/components/os/SectionEditButton";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { GlossButton } from "@/components/ui/GlossButton";
import { PixelBadge } from "@/components/ui/PixelBadge";
import { ProjectVisual } from "@/components/sections/ProjectVisual";

const emptySubscribe = () => () => {};

const FILTERS = [
  "Tous",
  "Micro-soudure",
  "BGA",
  "Data Recovery",
  "Modding",
] as const;

type FilterType = (typeof FILTERS)[number];

function mapProjectToContactCategory(
  category: GalleryProject["category"]
): ContactCategory {
  switch (category) {
    case "Micro-soudure":
      return "Micro-soudure";
    case "BGA":
      return "Rebillage & BGA";
    case "Data Recovery":
      return "Récupération de données";
    case "Modding":
      return "Modding Console";
  }
}

export function GallerySection() {
  const { openContactModal, playSound, activeProject, setActiveProject } =
    useOS();
  const { content: siteConfig } = useSiteContent();
  const [filter, setFilter] = useState<FilterType>("Tous");
  const portalTarget = useSyncExternalStore(
    emptySubscribe,
    () => document.body,
    () => null
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
        playSound("close");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject, setActiveProject, playSound]);

  const visibleProjects =
    filter === "Tous"
      ? siteConfig.galleryProjects
      : siteConfig.galleryProjects.filter((p) => p.category === filter);

  return (
    <section
      id="galerie"
      className="mx-auto w-full max-w-[1060px] px-1 py-1 sm:px-2 sm:py-1.5"
    >
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <PixelBadge tone="lilac" jp={siteConfig.sections.gallery.badgeJp}>
            {siteConfig.sections.gallery.badge}
          </PixelBadge>
          <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[32px]">
            {siteConfig.sections.gallery.title}
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-[#334155] sm:text-sm">
            {siteConfig.sections.gallery.subtitle}
          </p>
        </div>
        <SectionEditButton tab="gallery" label="Éditer la galerie" />
      </div>

      <AeroWindow
        title="Projets_Labo.folder"
        theme="lilac"
        anchorId="gallery-main"
        showMenuBar
        menuItems={["Dossier", "Affichage", "Filtres"]}
        icon={<FolderOpen className="h-4 w-4" />}
        bodyClassName="p-4 sm:p-6"
      >
        {/* Explorer address bar + Filter pills */}
        <div className="mb-5 flex flex-col gap-3 rounded-xl border border-[#CBD5E1] bg-white/95 p-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F5FAFF] px-3 py-1.5 font-mono text-xs text-[#1E40AF]">
            <FolderOpen className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              C:\Kira_Lab\Projets_Labo\{filter === "Tous" ? "*" : filter}
            </span>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filtrer les réalisations"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(item);
                    playSound("click");
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                    active
                      ? "border-[#5B21B6] bg-[#7C3AED] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
                      : "border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#A78BFA] hover:bg-[#EDE9FE]/55"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col overflow-hidden rounded-xl border-2 border-[#CBD5E1] bg-white transition-all hover:-translate-y-0.5 hover:border-[#0077FF] hover:shadow-[0_14px_26px_-14px_rgba(30,64,175,0.35)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveProject(project);
                    playSound("open");
                  }}
                  className="flex h-full cursor-pointer flex-col text-left"
                >
                  <div className="relative overflow-hidden border-b border-[#CBD5E1]">
                    <ProjectVisual
                      visualType={project.visualType}
                      className="h-44 w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/60 bg-[#0F172A]/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-sm">
                      <Search className="h-3 w-3" />
                      Inspecter
                    </span>
                    <span className="absolute top-2.5 left-2.5 rounded-md border border-white/75 bg-white/95 px-2 py-0.5 font-mono text-[10px] font-bold text-[#0F172A] shadow-sm">
                      {project.code}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <PixelBadge tone={project.accent}>
                        {project.category}
                      </PixelBadge>
                      <span className="font-mono text-[10px] font-bold text-[#475569]">
                        {project.turnaround}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-sm font-extrabold text-[#0F172A] sm:text-[15px]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#0284C7]">
                      {project.device}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#334155]">
                      {project.fault}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs font-bold text-[#1E40AF]">
                      <span>Voir le rapport complet</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-4 text-center font-mono text-[11px] text-[#475569]">
          {siteConfig.sections.gallery.footnote}
        </p>
      </AeroWindow>

      {/* Lightbox Modal */}
      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {activeProject && (
              <div
                className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#0F172A]/45 p-4 pt-20 backdrop-blur-[3px]"
                onClick={() => {
                  setActiveProject(null);
                  playSound("close");
                }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-modal-title"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="w-full max-w-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <AeroWindow
                    title={`${activeProject.code} — Rapport d'intervention`}
                    theme={
                      activeProject.accent === "sakura"
                        ? "sakura"
                        : activeProject.accent === "mint"
                          ? "mint"
                          : activeProject.accent === "lilac"
                            ? "lilac"
                            : "blue"
                    }
                    anchorId="modal-project"
                    showMenuBar
                    menuItems={["Rapport", "Diagnostic", "Fermer"]}
                    onClose={() => {
                      setActiveProject(null);
                      playSound("close");
                    }}
                    bodyClassName="max-h-[76vh] overflow-y-auto aero-scrollbar p-4 sm:p-6"
                  >
                    <div className="overflow-hidden rounded-xl border border-[#CBD5E1]">
                      <ProjectVisual
                        visualType={activeProject.visualType}
                        className="h-48 w-full sm:h-56"
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <PixelBadge tone={activeProject.accent}>
                          {activeProject.category}
                        </PixelBadge>
                        <h3
                          id="project-modal-title"
                          className="mt-2 text-xl font-extrabold text-[#0F172A]"
                        >
                          {activeProject.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#0284C7]">
                          {activeProject.device} • Délai : {activeProject.turnaround}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                      <div className="rounded-xl border border-[#FECDD3] bg-[#FFF1F2] p-3">
                        <p className="font-mono text-[10px] font-bold uppercase text-[#BE123C]">
                          1. Panne initiale
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]">
                          {activeProject.fault}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-3">
                        <p className="font-mono text-[10px] font-bold uppercase text-[#0369A1]">
                          2. Intervention
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]">
                          {activeProject.intervention}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3">
                        <p className="font-mono text-[10px] font-bold uppercase text-[#15803D]">
                          3. Résultat
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#0F172A]">
                          {activeProject.result}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#CBD5E1] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {activeProject.specs.map((spec) => (
                          <span
                            key={spec}
                            className="rounded-full border border-[#CBD5E1] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#334155]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>

                      <GlossButton
                        variant="blue"
                        size="sm"
                        onClick={() => {
                          const cat = mapProjectToContactCategory(
                            activeProject.category
                          );
                          setActiveProject(null);
                          openContactModal(cat);
                        }}
                      >
                        <Wrench className="h-3.5 w-3.5" />
                        Un besoin similaire ?
                      </GlossButton>
                    </div>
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
