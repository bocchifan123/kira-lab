"use client";

import React from "react";
import Link from "next/link";
import { Cookie, Mail, MapPin } from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { KiraOrbIcon, InstagramIcon } from "@/components/ui/RetroIcons";

export function Footer({ compact = false }: { compact?: boolean }) {
  const { setCookieSettingsOpen, playSound } = useOS();
  const { content: siteConfig } = useSiteContent();

  return (
    <footer
      className={
        compact
          ? "relative z-10 mx-auto mt-3 w-full max-w-[1260px] px-1 pb-2"
          : "relative z-10 mx-auto mt-6 w-full max-w-[1260px] px-4 pt-4 pb-12 sm:px-6 md:pb-16"
      }
    >
      <div className={compact ? "aero-window-sm p-3.5 sm:px-5 sm:py-3.5" : "aero-window-sm p-5 sm:p-6"}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          {/* Brand summary */}
          <div>
            <div className="flex items-center gap-2">
              <KiraOrbIcon className="h-6 w-6" />
              <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A]">
                {siteConfig.brand.name}
              </span>
              <span
                aria-hidden="true"
                className="rounded-full border border-[#DB2777]/30 bg-[#FFD6E8] px-2 py-0.5 font-mono text-[10px] font-bold text-[#831843]"
              >
                {siteConfig.brand.jpSlogan}
              </span>
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#334155]">
              <MapPin className="h-3.5 w-3.5 text-[#0077FF]" />
              {siteConfig.location.full}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#475569]">
              {siteConfig.legal.status}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-bold text-[#1E40AF]">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#DB2777]"
            >
              <Mail className="h-3.5 w-3.5" />
              E-mail
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#DB2777]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              {siteConfig.social.instagramHandle}
            </a>
            <Link
              href="/mentions-legales"
              className="hover:text-[#DB2777] hover:underline"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-confidentialite"
              className="hover:text-[#DB2777] hover:underline"
            >
              Confidentialité &amp; RGPD
            </Link>
            <button
              type="button"
              onClick={() => {
                setCookieSettingsOpen(true);
                playSound("click");
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-[11px] text-[#0F172A] hover:border-[#0077FF] hover:text-[#1E40AF]"
            >
              <Cookie className="h-3 w-3" />
              Gérer mes préférences
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-[#CBD5E1] pt-3 font-mono text-[11px] text-[#475569] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name} — Tous
            droits réservés.
          </p>
          <p>{siteConfig.sections.footer.privacyNote}</p>
        </div>
      </div>
    </footer>
  );
}
