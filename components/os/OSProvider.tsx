"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { playRetroSound, type SoundEffect } from "@/lib/sound";
import type { ContactCategory } from "@/lib/site-config";

export type ConsentChoice = "unknown" | "accepted" | "rejected";

interface OSContextValue {
  crtEnabled: boolean;
  toggleCrt: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playSound: (effect: SoundEffect) => void;
  contactModalOpen: boolean;
  contactDefaultCategory: ContactCategory;
  openContactModal: (category?: ContactCategory) => void;
  closeContactModal: () => void;
  activeSection: string;
  setActiveSection: (id: string) => void;
  consent: ConsentChoice;
  cookieSettingsOpen: boolean;
  setCookieSettingsOpen: (open: boolean) => void;
  saveConsent: (choice: "accepted" | "rejected") => void;
}

const STORAGE_CONSENT_KEY = "kira_consent_v1";
const STORAGE_PREFS_KEY = "kira_ui_prefs_v1";

const OSContext = createContext<OSContextValue | null>(null);

export function OSProvider({ children }: { children: React.ReactNode }) {
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactDefaultCategory, setContactDefaultCategory] =
    useState<ContactCategory>("Micro-soudure");
  const [activeSection, setActiveSection] = useState("accueil");
  const [consent, setConsent] = useState<ConsentChoice>("unknown");
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted consent & UI preferences safely after mount
  useEffect(() => {
    try {
      const savedConsent = window.localStorage.getItem(STORAGE_CONSENT_KEY);
      if (savedConsent === "accepted" || savedConsent === "rejected") {
        setConsent(savedConsent);
        if (savedConsent === "accepted") {
          const rawPrefs = window.localStorage.getItem(STORAGE_PREFS_KEY);
          if (rawPrefs) {
            const prefs = JSON.parse(rawPrefs) as {
              crtEnabled?: boolean;
              soundEnabled?: boolean;
            };
            if (typeof prefs.crtEnabled === "boolean") {
              setCrtEnabled(prefs.crtEnabled);
            }
            if (typeof prefs.soundEnabled === "boolean") {
              setSoundEnabled(prefs.soundEnabled);
            }
          }
        }
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist UI preferences ONLY if user accepted local preference storage
  useEffect(() => {
    if (!hydrated || consent !== "accepted") return;
    try {
      window.localStorage.setItem(
        STORAGE_PREFS_KEY,
        JSON.stringify({ crtEnabled, soundEnabled })
      );
    } catch {
      // Ignore storage errors
    }
  }, [crtEnabled, soundEnabled, consent, hydrated]);

  // Observe sections to highlight active shortcut in Taskbar
  useEffect(() => {
    if (typeof window === "undefined") return;
    const ids = ["accueil", "services", "process", "galerie", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const playSound = useCallback(
    (effect: SoundEffect) => {
      if (soundEnabled) {
        playRetroSound(effect);
      }
    },
    [soundEnabled]
  );

  const toggleCrt = useCallback(() => {
    setCrtEnabled((prev) => {
      const next = !prev;
      if (soundEnabled) playRetroSound("click");
      return next;
    });
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        // Play gentle confirmation chime when enabling sound
        playRetroSound("open");
      }
      return next;
    });
  }, []);

  const openContactModal = useCallback(
    (category?: ContactCategory) => {
      if (category) setContactDefaultCategory(category);
      setContactModalOpen(true);
      if (soundEnabled) playRetroSound("open");
    },
    [soundEnabled]
  );

  const closeContactModal = useCallback(() => {
    setContactModalOpen(false);
    if (soundEnabled) playRetroSound("close");
  }, [soundEnabled]);

  const saveConsent = useCallback(
    (choice: "accepted" | "rejected") => {
      setConsent(choice);
      setCookieSettingsOpen(false);
      try {
        window.localStorage.setItem(STORAGE_CONSENT_KEY, choice);
        if (choice === "accepted") {
          window.localStorage.setItem(
            STORAGE_PREFS_KEY,
            JSON.stringify({ crtEnabled, soundEnabled })
          );
        } else {
          window.localStorage.removeItem(STORAGE_PREFS_KEY);
        }
      } catch {
        // Ignore storage errors
      }
      if (soundEnabled) playRetroSound("click");
    },
    [crtEnabled, soundEnabled]
  );

  return (
    <MotionConfig reducedMotion="user">
      <OSContext.Provider
        value={{
          crtEnabled,
          toggleCrt,
          soundEnabled,
          toggleSound,
          playSound,
          contactModalOpen,
          contactDefaultCategory,
          openContactModal,
          closeContactModal,
          activeSection,
          setActiveSection,
          consent: hydrated ? consent : "accepted", // Avoid flash before hydration
          cookieSettingsOpen,
          setCookieSettingsOpen,
          saveConsent,
        }}
      >
        {children}
      </OSContext.Provider>
    </MotionConfig>
  );
}

export function useOS() {
  const ctx = useContext(OSContext);
  if (!ctx) {
    throw new Error("useOS must be used inside OSProvider");
  }
  return ctx;
}
