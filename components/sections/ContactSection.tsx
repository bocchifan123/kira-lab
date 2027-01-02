"use client";

import React from "react";
import { Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "@/components/ui/RetroIcons";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { PixelBadge } from "@/components/ui/PixelBadge";
import { ContactForm } from "@/components/sections/ContactForm";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { SectionEditButton } from "@/components/os/SectionEditButton";

export function ContactSection() {
  const { content: siteConfig } = useSiteContent();

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1060px] px-1 py-1 sm:px-2 sm:py-1.5"
    >
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2">
        <div>
          <PixelBadge tone="sakura" jp={siteConfig.sections.contact.badgeJp}>
            {siteConfig.sections.contact.badge}
          </PixelBadge>
          <h2 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl lg:text-[32px]">
            {siteConfig.sections.contact.title}
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-[#334155] sm:text-sm">
            {siteConfig.sections.contact.subtitle}
          </p>
        </div>
        <SectionEditButton tab="contact" label="Éditer le contact" />
      </div>

      <AeroWindow
        title="Contact_Express.exe — Demande de diagnostic / devis"
        theme="sakura"
        anchorId="contact-main"
        showMenuBar
        menuItems={["Nouveau", "Expédition", "Confidentialité"]}
        icon={<Mail className="h-4 w-4" />}
        bodyClassName="p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Info Panel */}
          <div className="flex flex-col gap-3.5 lg:col-span-4">
            <div className="rounded-xl border border-[#CBD5E1] bg-white/95 p-4 shadow-[inset_0_1px_0_white]">
              <p className="font-mono text-[11px] font-bold uppercase text-[#9D174D]">
                Coordonnées atelier
              </p>
              <ul className="mt-3 space-y-3 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0077FF]" />
                  <div>
                    <p className="font-bold">Zone d&apos;intervention</p>
                    <p className="text-xs text-[#334155]">
                      {siteConfig.location.full}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <div>
                    <p className="font-bold">{siteConfig.contact.responseDelay}</p>
                    <p className="text-xs text-[#334155]">
                      {siteConfig.contact.quoteNote}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DB2777]" />
                  <div className="min-w-0">
                    <p className="font-bold">E-mail direct</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="break-all text-xs font-semibold text-[#1E40AF] underline decoration-[#38BDF8] underline-offset-2 hover:text-[#DB2777]"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#DB2777]" />
                  <div>
                    <p className="font-bold">Instagram</p>
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1E40AF] underline decoration-[#FF85C0] underline-offset-2 hover:text-[#DB2777]"
                    >
                      {siteConfig.social.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#4ADE80]/55 bg-[#F0FDF4] p-4 text-xs leading-relaxed text-[#14532D]">
              <div className="flex items-center gap-2 font-bold">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                {siteConfig.sections.contact.rgpdTitle}
              </div>
              <p className="mt-1.5 text-[#0F172A]">
                {siteConfig.sections.contact.rgpdNote}
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-2xl border border-[#CBD5E1] bg-white/95 p-5 shadow-[inset_0_1px_0_white] lg:col-span-8">
            <ContactForm idPrefix="section" />
          </div>
        </div>
      </AeroWindow>
    </section>
  );
}
