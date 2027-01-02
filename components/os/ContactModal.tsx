"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useOS } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { ContactForm } from "@/components/sections/ContactForm";

export function ContactModal() {
  const { contactModalOpen, closeContactModal, contactDefaultCategory } =
    useOS();
  const { content: siteConfig } = useSiteContent();

  useEffect(() => {
    if (!contactModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContactModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [contactModalOpen, closeContactModal]);

  return (
    <AnimatePresence>
      {contactModalOpen && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#0F172A]/45 p-4 pt-20 backdrop-blur-[3px]"
          onClick={closeContactModal}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-heading"
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AeroWindow
              title="Contact_Express.exe — Devis rapide"
              theme="sakura"
              anchorId="modal-contact"
              showMenuBar
              menuItems={["Demande", "Devis 24h", "Fermer"]}
              icon={<Mail className="h-4 w-4" />}
              onClose={closeContactModal}
              bodyClassName="max-h-[76vh] overflow-y-auto aero-scrollbar p-4 sm:p-6"
            >
              <div className="mb-4">
                <h2
                  id="contact-modal-heading"
                  className="text-lg font-extrabold text-[#0F172A] sm:text-xl"
                >
                  {siteConfig.sections.contact.modalTitle}
                </h2>
                <p className="mt-1 text-xs text-[#334155] sm:text-sm">
                  {siteConfig.sections.contact.modalSubtitle}
                </p>
              </div>
              <ContactForm
                idPrefix="modal"
                defaultCategory={contactDefaultCategory}
              />
            </AeroWindow>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
