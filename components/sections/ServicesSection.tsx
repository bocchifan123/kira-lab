"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { type ServiceId, type ServiceItem } from "@/lib/site-config";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { SectionEditButton } from "@/components/os/SectionEditButton";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { GlossButton } from "@/components/ui/GlossButton";
import { PixelBadge } from "@/components/ui/PixelBadge";
import {
  BgaChipIcon,
  ConsoleIcon,
  DataDiskIcon,
  SolderIcon,
} from "@/components/ui/RetroIcons";

function ServiceIcon({ id, className }: { id: ServiceId; className?: string }) {
  switch (id) {
    case "micro-soudure":
      return <SolderIcon className={className} />;
    case "bga-rework":
      return <BgaChipIcon className={className} />;
    case "data-recovery":
      return <DataDiskIcon className={className} />;
    case "console-mod":
      return <ConsoleIcon className={className} />;
  }
}

const ACCENT_THEME: Record<
  ServiceItem["accentColor"],
  {
    window: "blue" | "sakura" | "mint" | "lilac";
    badge: "sky" | "sakura" | "mint" | "lilac";
    activeTab: string;
    btn: "blue" | "sakura" | "mint";
    cardBorder: string;
  }
> = {
  sky: {
    window: "blue",
    badge: "sky",
    activeTab:
      "border-[#0077FF] bg-gradient-to-b from-[#E0F2FE] to-[#FFFFFF] ring-2 ring-[#38BDF8]/50",
    btn: "blue",
    cardBorder: "border-[#38BDF8]/50",
  },
  lilac: {
    window: "lilac",
    badge: "lilac",
    activeTab:
      "border-[#7C3AED] bg-gradient-to-b from-[#EDE9FE] to-[#FFFFFF] ring-2 ring-[#C4B5FD]/70",
    btn: "blue",
    cardBorder: "border-[#A78BFA]/55",
  },
  mint: {
    window: "mint",
    badge: "mint",
    activeTab:
      "border-[#16A34A] bg-gradient-to-b from-[#DCFCE7] to-[#FFFFFF] ring-2 ring-[#86EFAC]/80",
    btn: "mint",
    cardBorder: "border-[#4ADE80]/60",
  },
  sakura: {
    window: "sakura",
    badge: "sakura",
    activeTab:
      "border-[#DB2777] bg-gradient-to-b from-[#FFD6E8] to-[#FFFFFF] ring-2 ring-[#FF85C0]/60",
    btn: "sakura",
    cardBorder: "border-[#FF85C0]/65",
  },
};

export function ServicesSection() {
  const { openContactModal, playSound } = useOS();
  const { content: siteConfig } = useSiteContent();
  const [selectedId, setSelectedId] = useState<ServiceId>("micro-soudure");

  const activeService =
    siteConfig.services.find((s) => s.id === selectedId) ??
    siteConfig.services[0];
  const theme = ACCENT_THEME[activeService.accentColor];

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1260px] scroll-mt-20 px-4 py-10 sm:px-6 md:scroll-mt-8"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <PixelBadge tone="navy" jp={siteConfig.sections.services.badgeJp}>
            {siteConfig.sections.services.badge}
          </PixelBadge>
          <h2 className="font-display mt-2.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl">
            {siteConfig.sections.services.title}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#334155] sm:text-base">
            {siteConfig.sections.services.subtitle}
          </p>
        </div>
        <SectionEditButton tab="services" label="Éditer les services" />
      </div>

      <AeroWindow
        title={`Services_Lab.exe — ${activeService.exeName}`}
        theme={theme.window}
        showMenuBar
        menuItems={["Fichier", "Modules", "Tarifs & Devis"]}
        icon={<ServiceIcon id={activeService.id} className="h-4 w-4" />}
        bodyClassName="p-4 sm:p-6"
      >
        {/* Explorer Tab Selector */}
        <div
          role="tablist"
          aria-label="Choisir une spécialité"
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {siteConfig.services.map((service) => {
            const isSelected = service.id === selectedId;
            const sTheme = ACCENT_THEME[service.accentColor];
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                onClick={() => {
                  setSelectedId(service.id);
                  playSound("click");
                }}
                className={`group flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                  isSelected
                    ? `${sTheme.activeTab} shadow-[0_6px_16px_-8px_rgba(30,64,175,0.28)]`
                    : "border-[#CBD5E1] bg-white/80 hover:border-[#38BDF8] hover:bg-white"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white shadow-[inset_0_1px_0_white]">
                  <ServiceIcon id={service.id} className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono truncate text-[11px] font-bold text-[#1E40AF]">
                    {service.exeName}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F172A]">
                    {service.title}
                  </p>
                  <p
                    aria-hidden="true"
                    className="mt-0.5 text-[10px] font-semibold text-[#64748B]"
                  >
                    {service.jpAccent}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Service Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            id={`panel-${activeService.id}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`mt-5 rounded-2xl border-2 bg-white/95 p-5 shadow-[inset_0_1px_0_white] sm:p-6 ${theme.cardBorder}`}
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left info */}
              <div className="lg:col-span-5">
                <PixelBadge tone={theme.badge} jp={activeService.jpAccent}>
                  {activeService.exeName}
                </PixelBadge>

                <h3 className="mt-3 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
                  {activeService.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {activeService.leadText}
                </p>

                <div className="mt-4 space-y-2 rounded-xl border border-[#CBD5E1] bg-[#F5FAFF] p-3.5 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <Clock className="h-4 w-4 shrink-0 text-[#0077FF]" />
                    <span>Délai indicatif : {activeService.turnaround}</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-[#0F172A]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{activeService.warranty}</span>
                  </div>
                </div>

                {/* Supported Devices */}
                <div className="mt-4">
                  <p className="font-mono text-[11px] font-bold uppercase text-[#475569]">
                    Appareils fréquents
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeService.devices.map((dev) => (
                      <span
                        key={dev}
                        className="rounded-full border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A]"
                      >
                        {dev}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <GlossButton
                    variant={theme.btn}
                    size="md"
                    onClick={() => openContactModal(activeService.category)}
                    className="w-full sm:w-auto"
                  >
                    <Wrench className="h-4 w-4" />
                    Demander un devis ({activeService.category})
                  </GlossButton>
                </div>
              </div>

              {/* Right technical breakdown */}
              <div className="lg:col-span-7">
                {activeService.subSections ? (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {activeService.subSections.map((sub) => (
                      <div
                        key={sub.label}
                        className="rounded-xl border border-[#CBD5E1] bg-[#F5FAFF] p-4"
                      >
                        <div className="mb-2.5 flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#0F172A]">
                            {sub.label}
                          </h4>
                          <PixelBadge
                            tone={sub.badge === "RETRO" ? "sakura" : "sky"}
                          >
                            {sub.badge}
                          </PixelBadge>
                        </div>
                        <ul className="space-y-2">
                          {sub.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]"
                            >
                              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DB2777]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#CBD5E1] bg-[#F5FAFF] p-4 sm:p-5">
                    <p className="font-mono mb-3 text-[11px] font-bold uppercase text-[#1E40AF]">
                      Opérations réalisées en atelier
                    </p>
                    <ul className="space-y-2.5">
                      {activeService.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077FF]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeService.subSections && (
                  <div className="mt-3 rounded-xl border border-[#CBD5E1] bg-white p-3.5">
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {activeService.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-1.5 text-[11px] leading-snug text-[#334155]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </AeroWindow>
    </section>
  );
}
