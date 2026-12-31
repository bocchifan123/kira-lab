"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { useOS, type WindowAnchorId } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import {
  KIRA_ANCHOR_LABELS,
  KIRA_POSE_LABELS,
  KIRA_WHISPERS,
  type KiraEdge,
  type KiraMood,
  type KiraPose,
  type KiraState,
} from "./kira-types";

interface KiraTarget {
  anchorId: WindowAnchorId;
  pose: KiraPose;
  mood: KiraMood;
  edge: KiraEdge;
  whisper?: string;
  immediate?: boolean;
}

interface KiraMascotContextValue {
  state: KiraState;
  activeOnPage: boolean;
  isDesktop: boolean;
  editorOpen: boolean;
  petKira: () => void;
  dismissWhisper: () => void;
}

const KiraMascotContext = createContext<KiraMascotContextValue | null>(null);

export function KiraMascotProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const {
    activeSection,
    activeServiceId,
    activeProcessStep,
    activeProject,
    contactModalOpen,
    fishModalOpen,
    contactFormFocused,
    labWidgetTab,
    mascotEnabled,
    mascotWaveNonce,
    lastWindowEvent,
    playSound,
  } = useOS();
  const { editorOpen } = useSiteContent();

  const [isDesktop, setIsDesktop] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const [idleLabPeek, setIdleLabPeek] = useState(false);
  const [contactCelebration, setContactCelebration] = useState(false);

  const [state, setState] = useState<KiraState>({
    anchorId: "hero-main",
    pose: "wave_welcome",
    mood: "welcoming",
    edge: "top-right",
    phase: "entering",
    activityLabel: KIRA_POSE_LABELS.wave_welcome,
    windowLabel: KIRA_ANCHOR_LABELS["hero-main"],
    whisper: null,
    whisperId: 0,
    isPetting: false,
    isWavingBoost: false,
  });

  const activeOnPage = pathname === "/" && mascotEnabled;

  // Refs for clean timeout scheduling
  const debounceTimer = useRef<number | undefined>(undefined);
  const transitionTimer = useRef<number | undefined>(undefined);
  const enterFinishTimer = useRef<number | undefined>(undefined);
  const whisperTimer = useRef<number | undefined>(undefined);
  const petTimer = useRef<number | undefined>(undefined);
  const waveBoostTimer = useRef<number | undefined>(undefined);
  const celebrateTimer = useRef<number | undefined>(undefined);
  const idleTimer = useRef<number | undefined>(undefined);
  const greetTimer = useRef<number | undefined>(undefined);
  const stateRef = useRef<KiraState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Show subtle welcome whisper shortly after mount on home page
  const showWhisper = useCallback(
    (text: string, durationMs = 4200) => {
      if (whisperTimer.current) window.clearTimeout(whisperTimer.current);
      setState((prev) => ({
        ...prev,
        whisper: text,
        whisperId: prev.whisperId + 1,
      }));
      whisperTimer.current = window.setTimeout(() => {
        setState((prev) => ({ ...prev, whisper: null }));
      }, durationMs);
    },
    []
  );

  const dismissWhisper = useCallback(() => {
    if (whisperTimer.current) window.clearTimeout(whisperTimer.current);
    setState((prev) => ({ ...prev, whisper: null }));
  }, []);

  // Initial welcome -> calm peek transition
  useEffect(() => {
    if (!activeOnPage) return;
    const t0 = window.setTimeout(() => {
      setState((prev) => ({ ...prev, phase: "active" }));
      if (!hasGreeted) {
        showWhisper(KIRA_WHISPERS.welcome, 4600);
      }
    }, 380);

    if (!hasGreeted) {
      greetTimer.current = window.setTimeout(() => {
        setHasGreeted(true);
      }, 6200);
    }

    return () => {
      window.clearTimeout(t0);
      if (greetTimer.current) window.clearTimeout(greetTimer.current);
    };
  }, [activeOnPage, hasGreeted, showWhisper]);

  // Listen to explicit contact submit success celebration
  useEffect(() => {
    if (!lastWindowEvent || lastWindowEvent.type !== "contact_submit_success") {
      return;
    }
    const startTimer = window.setTimeout(() => {
      setContactCelebration(true);
      showWhisper(KIRA_WHISPERS.contactSent, 4600);
    }, 0);
    if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current);
    celebrateTimer.current = window.setTimeout(() => {
      setContactCelebration(false);
    }, 3600);
    return () => window.clearTimeout(startTimer);
  }, [lastWindowEvent, showWhisper]);

  // Idle exploration on desktop Hero -> visits Atelier_Bench.sim after 14s calm
  useEffect(() => {
    if (idleTimer.current) window.clearTimeout(idleTimer.current);
    const resetTimer = window.setTimeout(() => {
      setIdleLabPeek(false);
    }, 0);

    if (
      !activeOnPage ||
      !isDesktop ||
      shouldReduceMotion ||
      contactModalOpen ||
      fishModalOpen ||
      activeProject !== null ||
      activeSection !== "accueil"
    ) {
      return () => window.clearTimeout(resetTimer);
    }

    idleTimer.current = window.setTimeout(() => {
      setIdleLabPeek(true);
    }, 14000);

    return () => {
      window.clearTimeout(resetTimer);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };
  }, [
    activeOnPage,
    isDesktop,
    shouldReduceMotion,
    contactModalOpen,
    fishModalOpen,
    activeProject,
    activeSection,
    lastWindowEvent,
  ]);

  // Compute deterministic target from window priority hierarchy
  const resolveTarget = useCallback((): KiraTarget => {
    if (contactCelebration) {
      return {
        anchorId: contactModalOpen ? "modal-contact" : "contact-main",
        pose: "proud_approve",
        mood: "proud",
        edge: "top-right",
        immediate: true,
      };
    }

    // Priority 1: Modals
    if (contactModalOpen) {
      return {
        anchorId: "modal-contact",
        pose: contactFormFocused ? "peek_grip" : "encourage_contact",
        mood: contactFormFocused ? "happy" : "welcoming",
        edge: "top-right",
        whisper: contactFormFocused ? undefined : KIRA_WHISPERS.contact,
        immediate: true,
      };
    }

    if (activeProject) {
      const isMod = activeProject.category === "Modding";
      const isMicro =
        activeProject.category === "Micro-soudure" ||
        activeProject.category === "BGA";
      return {
        anchorId: "modal-project",
        pose: isMod
          ? "play_console"
          : isMicro
            ? "inspect_loupe"
            : "proud_approve",
        mood: isMod ? "excited" : isMicro ? "focused" : "proud",
        edge: "top-right",
        whisper: isMod
          ? KIRA_WHISPERS.projectMod
          : isMicro
            ? KIRA_WHISPERS.projectInspect
            : KIRA_WHISPERS.projectProud,
        immediate: true,
      };
    }

    if (fishModalOpen) {
      return {
        anchorId: "modal-fish",
        pose: isDesktop ? "curious_side" : "peek_grip",
        mood: "excited",
        edge: isDesktop ? "side-right" : "top-right",
        whisper: KIRA_WHISPERS.fish,
        immediate: true,
      };
    }

    // Priority 2: Active section + sub-context
    switch (activeSection) {
      case "services": {
        if (activeServiceId === "bga-rework") {
          return {
            anchorId: "services-main",
            pose: "inspect_bga",
            mood: "focused",
            edge: "top-right",
            whisper: KIRA_WHISPERS.bgaRework,
            immediate: lastWindowEvent?.type === "service_tab",
          };
        }
        if (activeServiceId === "data-recovery") {
          return {
            anchorId: "services-main",
            pose: "inspect_data",
            mood: "curious",
            edge: "top-right",
            whisper: KIRA_WHISPERS.dataRecovery,
            immediate: lastWindowEvent?.type === "service_tab",
          };
        }
        if (activeServiceId === "console-mod") {
          return {
            anchorId: "services-main",
            pose: "play_console",
            mood: "excited",
            edge: "top-right",
            whisper: KIRA_WHISPERS.consoleMod,
            immediate: lastWindowEvent?.type === "service_tab",
          };
        }
        return {
          anchorId: "services-main",
          pose: "inspect_loupe",
          mood: "focused",
          edge: "top-right",
          whisper: KIRA_WHISPERS.microSoudure,
          immediate: lastWindowEvent?.type === "service_tab",
        };
      }

      case "process": {
        if (activeProcessStep === 3) {
          return {
            anchorId: "process-main",
            pose: "inspect_loupe",
            mood: "focused",
            edge: "top-right",
            whisper: KIRA_WHISPERS.processBench,
            immediate: lastWindowEvent?.type === "process_step",
          };
        }
        if (activeProcessStep >= 4) {
          return {
            anchorId: "process-main",
            pose: "sit_perch",
            mood: "proud",
            edge: "top-right",
            whisper: KIRA_WHISPERS.processDone,
            immediate: lastWindowEvent?.type === "process_step",
          };
        }
        return {
          anchorId: "process-main",
          pose: "peek_grip",
          mood: "curious",
          edge: "top-right",
          whisper: KIRA_WHISPERS.processStart,
          immediate: lastWindowEvent?.type === "process_step",
        };
      }

      case "galerie":
        return {
          anchorId: "gallery-main",
          pose: "sit_perch",
          mood: "proud",
          edge: "top-right",
          whisper: KIRA_WHISPERS.gallery,
        };

      case "contact":
        return {
          anchorId: "contact-main",
          pose: contactFormFocused ? "peek_grip" : "encourage_contact",
          mood: contactFormFocused ? "happy" : "welcoming",
          edge: "top-right",
          whisper: contactFormFocused ? undefined : KIRA_WHISPERS.contact,
          immediate: lastWindowEvent?.type === "contact_form_focus",
        };

      case "accueil":
      default: {
        if (lastWindowEvent?.type === "lab_widget_interact") {
          const isStation = labWidgetTab === "station";
          const whisper =
            labWidgetTab === "station"
              ? KIRA_WHISPERS.labStation
              : labWidgetTab === "scope"
                ? KIRA_WHISPERS.labScope
                : KIRA_WHISPERS.labPcb;
          return {
            anchorId: "hero-main",
            pose: isStation ? "inspect_bga" : "inspect_loupe",
            mood: "curious",
            edge: "top-right",
            whisper,
            immediate: true,
          };
        }
        if (idleLabPeek && isDesktop) {
          return {
            anchorId: "hero-main",
            pose: "sit_perch",
            mood: "happy",
            edge: "top-center-right",
          };
        }
        return {
          anchorId: "hero-main",
          pose: hasGreeted ? "peek_grip" : "wave_welcome",
          mood: hasGreeted ? "curious" : "welcoming",
          edge: "top-right",
        };
      }
    }
  }, [
    contactCelebration,
    contactModalOpen,
    contactFormFocused,
    activeProject,
    fishModalOpen,
    isDesktop,
    activeSection,
    activeServiceId,
    activeProcessStep,
    labWidgetTab,
    lastWindowEvent,
    idleLabPeek,
    hasGreeted,
  ]);

  // Apply target with smooth exit -> swap -> enter transitions
  useEffect(() => {
    if (!activeOnPage) return;

    const target = resolveTarget();
    const delay = target.immediate ? 70 : 260;

    if (debounceTimer.current) window.clearTimeout(debounceTimer.current);

    debounceTimer.current = window.setTimeout(() => {
      const current = stateRef.current;

      // Skip if identical state already active
      if (
        current.anchorId === target.anchorId &&
        current.pose === target.pose &&
        current.mood === target.mood &&
        current.edge === target.edge
      ) {
        return;
      }

      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
      if (enterFinishTimer.current) window.clearTimeout(enterFinishTimer.current);

      const sameAnchor = current.anchorId === target.anchorId;

      if (shouldReduceMotion) {
        setState((prev) => ({
          ...prev,
          anchorId: target.anchorId,
          pose: target.pose,
          mood: target.mood,
          edge: target.edge,
          phase: "active",
          activityLabel: KIRA_POSE_LABELS[target.pose],
          windowLabel: KIRA_ANCHOR_LABELS[target.anchorId],
        }));
        if (target.whisper && !sameAnchor) {
          showWhisper(target.whisper);
        } else if (target.whisper && target.immediate) {
          showWhisper(target.whisper, 3600);
        }
        return;
      }

      // Dip smoothly behind the frame before emerging with new pose/window
      setState((prev) => ({ ...prev, phase: "exiting" }));

      const exitMs = sameAnchor ? 180 : 340;
      const pauseMs = sameAnchor ? 40 : 100;

      transitionTimer.current = window.setTimeout(() => {
        setState((prev) => ({
          ...prev,
          anchorId: target.anchorId,
          pose: target.pose,
          mood: target.mood,
          edge: target.edge,
          phase: "entering",
          isPetting: false,
          isWavingBoost: false,
          activityLabel: KIRA_POSE_LABELS[target.pose],
          windowLabel: KIRA_ANCHOR_LABELS[target.anchorId],
        }));

        if (target.whisper && (!sameAnchor || target.immediate)) {
          showWhisper(target.whisper, 4000);
        }

        enterFinishTimer.current = window.setTimeout(() => {
          setState((prev) => ({ ...prev, phase: "active" }));
        }, 420);
      }, exitMs + pauseMs);
    }, delay);

    return () => {
      if (debounceTimer.current) window.clearTimeout(debounceTimer.current);
    };
  }, [activeOnPage, resolveTarget, shouldReduceMotion, showWhisper]);

  // Taskbar "Coucou !" trigger
  const lastWaveNonce = useRef(0);
  useEffect(() => {
    if (mascotWaveNonce === 0 || mascotWaveNonce === lastWaveNonce.current) {
      return;
    }
    lastWaveNonce.current = mascotWaveNonce;
    if (pathname !== "/") return;

    const prevPose = stateRef.current.pose;
    const prevMood = stateRef.current.mood;

    const startTimer = window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        pose: "wave_welcome",
        mood: "excited",
        phase: "active",
        isWavingBoost: true,
        activityLabel: KIRA_POSE_LABELS.wave_welcome,
      }));
      showWhisper(KIRA_WHISPERS.wave, 3800);
    }, 0);

    if (waveBoostTimer.current) window.clearTimeout(waveBoostTimer.current);
    waveBoostTimer.current = window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        pose: prev.isWavingBoost ? prevPose : prev.pose,
        mood: prev.isWavingBoost ? prevMood : prev.mood,
        isWavingBoost: false,
        activityLabel: KIRA_POSE_LABELS[prev.isWavingBoost ? prevPose : prev.pose],
      }));
    }, 2800);

    return () => window.clearTimeout(startTimer);
  }, [mascotWaveNonce, pathname, showWhisper]);

  // Optional friendly click/pet reaction on Kira-Chan's head above the window
  const petKira = useCallback(() => {
    if (!activeOnPage) return;
    playSound("bubble");
    const prevMood = stateRef.current.mood;
    setState((prev) => ({
      ...prev,
      mood: "proud",
      isPetting: true,
    }));
    showWhisper(KIRA_WHISPERS.pet, 3000);

    if (petTimer.current) window.clearTimeout(petTimer.current);
    petTimer.current = window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        mood: prev.isPetting ? prevMood : prev.mood,
        isPetting: false,
      }));
    }, 2200);
  }, [activeOnPage, playSound, showWhisper]);

  // Clean up all timers on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) window.clearTimeout(debounceTimer.current);
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
      if (enterFinishTimer.current) window.clearTimeout(enterFinishTimer.current);
      if (whisperTimer.current) window.clearTimeout(whisperTimer.current);
      if (petTimer.current) window.clearTimeout(petTimer.current);
      if (waveBoostTimer.current) window.clearTimeout(waveBoostTimer.current);
      if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      if (greetTimer.current) window.clearTimeout(greetTimer.current);
    };
  }, []);

  return (
    <KiraMascotContext.Provider
      value={{
        state,
        activeOnPage,
        isDesktop,
        editorOpen,
        petKira,
        dismissWhisper,
      }}
    >
      {children}
    </KiraMascotContext.Provider>
  );
}

export function useKiraMascot() {
  const ctx = useContext(KiraMascotContext);
  if (!ctx) {
    throw new Error("useKiraMascot must be used inside KiraMascotProvider");
  }
  return ctx;
}
