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
  const [activeSection, setActiveSection] = useState("accueil");
  const [activeServiceId, setActiveServiceIdState] =
    useState<ServiceId>("micro-soudure");
  const [activeProcessStep, setActiveProcessStepState] = useState(4);
  const [activeProject, setActiveProjectState] =
    useState<GalleryProject | null>(null);
  const [fishModalOpen, setFishModalOpenState] = useState(false);
  const [contactFormFocused, setContactFormFocusedState] = useState(false);
  const [labWidgetTab, setLabWidgetTabState] = useState<LabWidgetTab>("pcb");
  const [lastWindowEvent, setLastWindowEvent] = useState<WindowEvent | null>(
    null
  );
  const [consent, setConsent] = useState<ConsentChoice>("unknown");
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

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

  // Observe sections to highlight active shortcut in Taskbar & inform Kira-Chan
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
        const nextId = visible[0]?.target.id;
        if (nextId) {
          setActiveSection((prev) => {
            if (prev !== nextId) {
              emitWindowEvent({
                type: "section_change",
                detail: nextId,
              });
            }
            return nextId;
          });
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, emitWindowEvent]);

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
      emitWindowEvent({
        type: "contact_form_focus",
        anchorId: contactModalOpen ? "modal-contact" : "contact-main",
        detail: focused ? "focused" : "blurred",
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
          setActiveSection,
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
