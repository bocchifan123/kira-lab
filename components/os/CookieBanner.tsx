"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie, Settings2 } from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { GlossButton } from "@/components/ui/GlossButton";

export function CookieBanner() {
  const {
    consent,
    cookieSettingsOpen,
    setCookieSettingsOpen,
    saveConsent,
    activeSection,
  } = useOS();

  const [detailsOpen, setDetailsOpen] = useState(false);

  const isVisible = consent === "unknown" || cookieSettingsOpen;
  const sideClass =
    activeSection === "services" ? "right-3 sm:right-5" : "left-3 sm:left-5";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          aria-label="Gestion des préférences de stockage local"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className={`aero-window-sm fixed bottom-14 z-[960] w-[calc(100%-1.5rem)] max-w-md ${sideClass}`}
        >
          <div className="aero-titlebar flex items-center justify-between px-3 py-1.5 text-white">
            <span className="font-mono flex items-center gap-1.5 text-[11px] font-bold">
              <Cookie className="h-3.5 w-3.5" />
              Preferences_RGPD.cfg
            </span>
            {cookieSettingsOpen && (
              <button
                type="button"
                onClick={() => setCookieSettingsOpen(false)}
                className="cursor-pointer rounded px-1.5 text-[11px] font-bold hover:bg-white/20"
              >
                Fermer
              </button>
            )}
          </div>

          <div className="p-3.5 text-xs leading-relaxed text-[#0F172A]">
            <p className="font-semibold">
              Zéro pub, zéro traceur tiers.
            </p>
            <p className="mt-1 text-[#334155]">
              Ce site utilise uniquement le stockage local de votre navigateur
              pour mémoriser vos préférences d&apos;affichage (effet CRT et sons
              UI). Consultez notre{" "}
              <Link
                href="/politique-confidentialite"
                className="font-bold text-[#1E40AF] underline underline-offset-2"
              >
                Politique de Confidentialité
              </Link>
              .
            </p>

            {detailsOpen && (
              <div className="mt-2.5 rounded-lg border border-[#CBD5E1] bg-white p-2.5 text-[11px] text-[#334155]">
                <p className="font-bold text-[#0F172A]">
                  • Fonctionnement essentiel :{" "}
                  <span className="text-[#15803D]">Toujours actif</span>
                </p>
                <p className="mt-1">
                  • Mémorisation CRT / Sons UI (localStorage) : optionnel selon
                  votre choix ci-dessous.
                </p>
                <p className="mt-1">
                  • Publicité / Analytics tiers :{" "}
                  <span className="font-bold text-[#0F172A]">Aucun</span>
                </p>
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <GlossButton
                variant="blue"
                size="sm"
                onClick={() => saveConsent("accepted")}
              >
                Tout accepter
              </GlossButton>
              <GlossButton
                variant="glass"
                size="sm"
                onClick={() => saveConsent("rejected")}
              >
                Tout refuser
              </GlossButton>
              <button
                type="button"
                onClick={() => setDetailsOpen((prev) => !prev)}
                className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold text-[#1E40AF] hover:bg-[#E0F2FE]"
              >
                <Settings2 className="h-3 w-3" />
                Personnaliser
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
