"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { playRetroSound, type SoundEffect } from "@/lib/sound";
import type {
  ContactCategory,
  GalleryProject,
  ServiceId,
} from "@/lib/site-config";

export const OS_SECTIONS = [
  "accueil",
  "services",
  "process",
  "galerie",
  "contact",
] as const;

export type SectionId = (typeof OS_SECTIONS)[number];

export type ContactFocusField =
  | "name"
  | "email"
  | "category"
  | "device"
  | "message"
  | null;

export type ConsentChoice = "unknown" | "accepted" | "rejected";

export type WindowAnchorId =
  | "hero-main"
  | "hero-status"
  | "hero-lab-station"
  | "services-main"
  | "process-main"
  | "gallery-main"
  | "contact-main"
  | "modal-contact"
  | "modal-project"
  | "modal-fish";

export type LabWidgetTab = "pcb" | "station" | "scope";

export type WindowEventType =
  | "section_change"
  | "service_tab"
  | "process_step"
  | "project_open"
  | "project_close"
  | "contact_open"
  | "contact_close"
  | "fish_open"
  | "fish_close"
  | "lab_widget_interact"
  | "contact_form_focus"
  | "contact_submit_success";

export interface WindowEvent {
  type: WindowEventType;
  anchorId?: WindowAnchorId;
  detail?: string;
  ts: number;
}

function parseSectionHash(hash: string): SectionId | null {
  const clean = hash.replace(/^#/, "").trim().toLowerCase();
  if ((OS_SECTIONS as readonly string[]).includes(clean)) {
    return clean as SectionId;
  }
  return null;
}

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
  // Horizontal OS navigation
  activeSection: SectionId;
  activeSectionIndex: number;
  navigationDirection: 1 | -1;
  setActiveSection: (id: SectionId) => void;
  goToSection: (id: SectionId) => void;
  goToSectionIndex: (index: number) => void;
  nextSection: () => void;
  prevSection: () => void;
  // Consent & preferences
  consent: ConsentChoice;
  cookieSettingsOpen: boolean;
  setCookieSettingsOpen: (open: boolean) => void;
  saveConsent: (choice: "accepted" | "rejected") => void;
  // Extended window & mascot coordination
  activeServiceId: ServiceId;
  setActiveServiceId: (id: ServiceId) => void;
  activeProcessStep: number;
  setActiveProcessStep: (step: number) => void;
  activeProject: GalleryProject | null;
  setActiveProject: (project: GalleryProject | null) => void;
  fishModalOpen: boolean;
  setFishModalOpen: (open: boolean) => void;
  contactFormFocused: boolean;
  setContactFormFocused: (focused: boolean) => void;
  contactFocusedField: ContactFocusField;
  setContactFocusedField: (field: ContactFocusField) => void;
  labWidgetTab: LabWidgetTab;
  setLabWidgetTab: (tab: LabWidgetTab) => void;
  mascotEnabled: boolean;
  toggleMascot: () => void;
  mascotWaveNonce: number;
  triggerMascotWave: () => void;
  lastWindowEvent: WindowEvent | null;
  emitWindowEvent: (
    event: Omit<WindowEvent, "ts"> & { ts?: number }
  ) => void;
}

const STORAGE_CONSENT_KEY = "kira_consent_v1";
const STORAGE_PREFS_KEY = "kira_ui_prefs_v1";

const OSContext = createContext<OSContextValue | null>(null);

export function OSProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mascotEnabled, setMascotEnabled] = useState(true);
  const [mascotWaveNonce, setMascotWaveNonce] = useState(0);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactDefaultCategory, setContactDefaultCategory] =
    useState<ContactCategory>("Micro-soudure");
  const [activeSection, setActiveSectionState] = useState<SectionId>("accueil");
  const [navigationDirection, setNavigationDirection] = useState<1 | -1>(1);
  const [activeServiceId, setActiveServiceIdState] =
    useState<ServiceId>("micro-soudure");
  const [activeProcessStep, setActiveProcessStepState] = useState(4);
  const [activeProject, setActiveProjectState] =
    useState<GalleryProject | null>(null);
  const [fishModalOpen, setFishModalOpenState] = useState(false);
  const [contactFormFocused, setContactFormFocusedState] = useState(false);
  const [contactFocusedField, setContactFocusedFieldState] =
    useState<ContactFocusField>(null);
  const [labWidgetTab, setLabWidgetTabState] = useState<LabWidgetTab>("pcb");
  const [lastWindowEvent, setLastWindowEvent] = useState<WindowEvent | null>(
    null
  );
  const [consent, setConsent] = useState<ConsentChoice>("unknown");
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const activeSectionIndex = OS_SECTIONS.indexOf(activeSection);

  const emitWindowEvent = useCallback(
    (event: Omit<WindowEvent, "ts"> & { ts?: number }) => {
      setLastWindowEvent({
        type: event.type,
        anchorId: event.anchorId,
        detail: event.detail,
        ts: event.ts ?? Date.now(),
      });
    },
    []
  );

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
              mascotEnabled?: boolean;
            };
            if (typeof prefs.crtEnabled === "boolean") {
              setCrtEnabled(prefs.crtEnabled);
            }
            if (typeof prefs.soundEnabled === "boolean") {
              setSoundEnabled(prefs.soundEnabled);
            }
            if (typeof prefs.mascotEnabled === "boolean") {
              setMascotEnabled(prefs.mascotEnabled);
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
        JSON.stringify({ crtEnabled, soundEnabled, mascotEnabled })
      );
    } catch {
      // Ignore storage errors
    }
  }, [crtEnabled, soundEnabled, mascotEnabled, consent, hydrated]);

  const applySectionChange = useCallback(
    (id: SectionId, options?: { updateHash?: boolean; withSound?: boolean }) => {
      setActiveSectionState((prev) => {
        if (prev === id) return prev;
        const prevIdx = OS_SECTIONS.indexOf(prev);
        const nextIdx = OS_SECTIONS.indexOf(id);
        setNavigationDirection(nextIdx >= prevIdx ? 1 : -1);
        emitWindowEvent({
          type: "section_change",
          detail: id,
        });
        return id;
      });

      if (options?.withSound && soundEnabled) {
        playRetroSound("click");
      }

      if (options?.updateHash !== false && typeof window !== "undefined") {
        const targetHash = `#${id}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, "", targetHash);
        }
      }
    },
    [emitWindowEvent, soundEnabled]
  );

  // Sync horizontal section with URL hash on mount and hashchange
  useEffect(() => {
    if (typeof window === "undefined" || pathname !== "/") return;

    const initialHash = parseSectionHash(window.location.hash);
    const syncTimer = initialHash
      ? window.setTimeout(() => {
          applySectionChange(initialHash, { updateHash: false });
        }, 0)
      : undefined;

    const onHashChange = () => {
      const next = parseSectionHash(window.location.hash);
      if (next) {
        applySectionChange(next, { updateHash: false });
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      if (syncTimer) window.clearTimeout(syncTimer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname, applySectionChange]);

  const goToSection = useCallback(
    (id: SectionId) => {
      applySectionChange(id, { updateHash: true, withSound: true });
    },
    [applySectionChange]
  );

  const setActiveSection = useCallback(
    (id: SectionId) => {
      applySectionChange(id, { updateHash: true, withSound: false });
    },
    [applySectionChange]
  );

  const goToSectionIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(OS_SECTIONS.length - 1, index));
      const targetId = OS_SECTIONS[clamped];
      applySectionChange(targetId, { updateHash: true, withSound: true });
    },
    [applySectionChange]
  );

  const nextSection = useCallback(() => {
    setActiveSectionState((prev) => {
      const currentIdx = OS_SECTIONS.indexOf(prev);
      if (currentIdx >= OS_SECTIONS.length - 1) return prev;
      const targetId = OS_SECTIONS[currentIdx + 1];
      setNavigationDirection(1);
      emitWindowEvent({ type: "section_change", detail: targetId });
      if (soundEnabled) playRetroSound("click");
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${targetId}`);
      }
      return targetId;
    });
  }, [emitWindowEvent, soundEnabled]);

  const prevSection = useCallback(() => {
    setActiveSectionState((prev) => {
      const currentIdx = OS_SECTIONS.indexOf(prev);
      if (currentIdx <= 0) return prev;
      const targetId = OS_SECTIONS[currentIdx - 1];
      setNavigationDirection(-1);
      emitWindowEvent({ type: "section_change", detail: targetId });
      if (soundEnabled) playRetroSound("click");
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${targetId}`);
      }
      return targetId;
    });
  }, [emitWindowEvent, soundEnabled]);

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
        playRetroSound("open");
      }
      return next;
    });
  }, []);

  const toggleMascot = useCallback(() => {
    setMascotEnabled((prev) => {
      const next = !prev;
      if (soundEnabled) playRetroSound(next ? "bubble" : "close");
      return next;
    });
  }, [soundEnabled]);

  const triggerMascotWave = useCallback(() => {
    setMascotEnabled(true);
    setMascotWaveNonce((n) => n + 1);
    if (soundEnabled) playRetroSound("bubble");
  }, [soundEnabled]);

  const setActiveServiceId = useCallback(
    (id: ServiceId) => {
      setActiveServiceIdState(id);
      emitWindowEvent({
        type: "service_tab",
        anchorId: "services-main",
        detail: id,
      });
    },
    [emitWindowEvent]
  );

  const setActiveProcessStep = useCallback(
    (step: number) => {
      setActiveProcessStepState(step);
      emitWindowEvent({
        type: "process_step",
        anchorId: "process-main",
        detail: String(step),
      });
    },
    [emitWindowEvent]
  );

  const setActiveProject = useCallback(
    (project: GalleryProject | null) => {
      setActiveProjectState(project);
      emitWindowEvent({
        type: project ? "project_open" : "project_close",
        anchorId: project ? "modal-project" : "gallery-main",
        detail: project?.category,
      });
    },
    [emitWindowEvent]
  );

  const setFishModalOpen = useCallback(
    (open: boolean) => {
      setFishModalOpenState(open);
      emitWindowEvent({
        type: open ? "fish_open" : "fish_close",
        anchorId: open ? "modal-fish" : "hero-main",
      });
    },
    [emitWindowEvent]
  );

  const setContactFormFocused = useCallback(
    (focused: boolean) => {
      setContactFormFocusedState(focused);
      if (!focused) {
        setContactFocusedFieldState(null);
      }
      emitWindowEvent({
        type: "contact_form_focus",
        anchorId: contactModalOpen ? "modal-contact" : "contact-main",
        detail: focused ? "focused" : "blurred",
      });
    },
    [contactModalOpen, emitWindowEvent]
  );

  const setContactFocusedField = useCallback(
    (field: ContactFocusField) => {
      setContactFocusedFieldState(field);
      setContactFormFocusedState(field !== null);
      emitWindowEvent({
        type: "contact_form_focus",
        anchorId: contactModalOpen ? "modal-contact" : "contact-main",
        detail: field ?? "blurred",
      });
    },
    [contactModalOpen, emitWindowEvent]
  );

  const setLabWidgetTab = useCallback(
    (tab: LabWidgetTab) => {
      setLabWidgetTabState(tab);
      emitWindowEvent({
        type: "lab_widget_interact",
        anchorId: "hero-lab-station",
        detail: tab,
      });
    },
    [emitWindowEvent]
  );

  const openContactModal = useCallback(
    (category?: ContactCategory) => {
      if (category) setContactDefaultCategory(category);
      setContactModalOpen(true);
      emitWindowEvent({
        type: "contact_open",
        anchorId: "modal-contact",
        detail: category,
      });
      if (soundEnabled) playRetroSound("open");
    },
    [soundEnabled, emitWindowEvent]
  );

  const closeContactModal = useCallback(() => {
    setContactModalOpen(false);
    emitWindowEvent({
      type: "contact_close",
      anchorId: "contact-main",
    });
    if (soundEnabled) playRetroSound("close");
  }, [soundEnabled, emitWindowEvent]);

  const saveConsent = useCallback(
    (choice: "accepted" | "rejected") => {
      setConsent(choice);
      setCookieSettingsOpen(false);
      try {
        window.localStorage.setItem(STORAGE_CONSENT_KEY, choice);
        if (choice === "accepted") {
          window.localStorage.setItem(
            STORAGE_PREFS_KEY,
            JSON.stringify({ crtEnabled, soundEnabled, mascotEnabled })
          );
        } else {
          window.localStorage.removeItem(STORAGE_PREFS_KEY);
        }
      } catch {
        // Ignore storage errors
      }
      if (soundEnabled) playRetroSound("click");
    },
    [crtEnabled, soundEnabled, mascotEnabled]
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
          activeSectionIndex,
          navigationDirection,
          setActiveSection,
          goToSection,
          goToSectionIndex,
          nextSection,
          prevSection,
          consent: hydrated ? consent : "accepted", // Avoid flash before hydration
          cookieSettingsOpen,
          setCookieSettingsOpen,
          saveConsent,
          activeServiceId,
          setActiveServiceId,
          activeProcessStep,
          setActiveProcessStep,
          activeProject,
          setActiveProject,
          fishModalOpen,
          setFishModalOpen,
          contactFormFocused,
          setContactFormFocused,
          contactFocusedField,
          setContactFocusedField,
          labWidgetTab,
          setLabWidgetTab,
          mascotEnabled,
          toggleMascot,
          mascotWaveNonce,
          triggerMascotWave,
          lastWindowEvent,
          emitWindowEvent,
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
