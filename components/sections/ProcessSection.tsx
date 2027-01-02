"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ClipboardList,
  Microscope,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { SectionEditButton } from "@/components/os/SectionEditButton";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { PixelBadge } from "@/components/ui/PixelBadge";

const STEP_ICONS = [ClipboardList, PackageCheck, Microscope, ShieldCheck];

export function ProcessSection() {
  const { playSound, activeProcessStep, setActiveProcessStep } = useOS();
  const { content: siteConfig } = useSiteContent();

  const current =
    siteConfig.processSteps.find((s) => s.step === activeProcessStep) ??
    siteConfig.processSteps[3];

  return (
    <section
      id="process"
      className="mx-auto w-full max-w-[1060px] px-1 py-1.5 sm:px-2 sm:py-2"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-[660px] xl:max-w-[720px]">
          <PixelBadge tone="mint" jp={siteConfig.sections.process.badgeJp}>
            {siteConfig.sections.process.badge}
          </PixelBadge>
          <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[32px]">
            {siteConfig.sections.process.title}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-[#334155]">
            {siteConfig.sections.process.subtitle}
          </p>
        </div>
        <SectionEditButton tab="process" label="Éditer le process" />
      </div>

      <AeroWindow
        title="Process_4Steps.exe — Progression de l'intervention"
        theme="blue"
        anchorId="process-main"
        showMenuBar
        menuItems={["Workflow", "Expédition", "Garantie"]}
        bodyClassName="p-5 sm:p-7"
      >
        {/* Vista/Aero Progress Bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold">
            <span className="font-mono text-[#1E40AF]">
              {current.code} — {current.title}
            </span>
            <span className="font-mono text-[#15803D]">
              {current.progress}%
            </span>
          </div>
          <div
            className="aero-progress-track h-5 w-full overflow-hidden rounded-full p-0.5"
            role="progressbar"
            aria-valuenow={current.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progression des 4 étapes de prise en charge"
          >
            <motion.div
              className="aero-progress-fill h-full rounded-full"
              initial={false}
              animate={{ width: `${current.progress}%` }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
            />
          </div>
        </div>

        {/* 4 Clickable Step Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            const isActive = step.step === activeProcessStep;
            const isCompleted = step.step <= activeProcessStep;

            return (
              <button
                key={step.step}
                type="button"
                onClick={() => {
                  setActiveProcessStep(step.step);
                  playSound("click");
                }}
                aria-pressed={isActive}
                className={`flex h-full cursor-pointer flex-col rounded-xl border-2 p-4 text-left transition-all ${
                  isActive
                    ? "border-[#0077FF] bg-gradient-to-b from-[#E0F2FE] to-white shadow-[0_8px_20px_-10px_rgba(0,119,255,0.35)]"
                    : isCompleted
                      ? "border-[#4ADE80]/70 bg-white/95 hover:border-[#0077FF]"
                      : "border-[#CBD5E1] bg-white/75 hover:border-[#38BDF8]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isActive
                        ? "border-[#0B3A8A] bg-[#0077FF] text-white"
                        : isCompleted
                          ? "border-[#16A34A]/50 bg-[#DCFCE7] text-[#15803D]"
                          : "border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="text-right">
                    <span className="font-mono block text-[11px] font-bold text-[#1E40AF]">
                      0{step.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[10px] font-semibold text-[#64748B]"
                    >
                      {step.jpAccent}
                    </span>
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-extrabold text-[#0F172A]">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#0284C7]">
                  {step.summary}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  {step.detail}
                </p>
              </button>
            );
          })}
        </div>
      </AeroWindow>
    </section>
  );
}
