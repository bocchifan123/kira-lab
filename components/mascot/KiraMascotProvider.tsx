"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { useOS, type WindowAnchorId } from "@/components/os/OSProvider";
import { useSiteContent } from "@/components/os/SiteContentProvider";
import {
  KIRA_ANCHOR_LABELS,
  KIRA_DIALOGUE_DECKS,
  KIRA_POSE_LABELS,
  KIRA_WHISPERS,
  type KiraEdge,
  type KiraMood,
  type KiraPlacement,
  type KiraPose,
  type KiraState,
} from "./kira-types";

interface KiraTarget {
  anchorId: WindowAnchorId;
  pose: KiraPose;
  mood: KiraMood;
  edge: KiraEdge;
  placement: KiraPlacement;
  immediate?: boolean;
}

interface KiraMascotContextValue {
  state: KiraState;
  activeOnPage: boolean;
  isDesktop: boolean;
  editorOpen: boolean;
  overlaysOpen: boolean;
  dialogueIndex: number;
  dialogueTotal: number;
  currentDialogue: string;
  sparkleNonce: number;
  cycleDialogue: () => void;
  triggerSparkle: () => void;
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
    contactFocusedField,
    labWidgetTab,
    mascotEnabled,
    mascotWaveNonce,
    lastWindowEvent,
    playSound,
  } = useOS();
  const { editorOpen } = useSiteContent();

  const [isDesktop, setIsDesktop] = useState(false);
  const [contactCelebration, setContactCelebration] = useState(false);
  const [sparkleNonce, setSparkleNonce] = useState(0);
  const [dialogueStep, setDialogueStep] = useState<{
    deckKey: string;
    index: number;
  }>({ deckKey: "accueil", index: 0 });

  const [state, setState] = useState<KiraState>({
    anchorId: "hero-main",
    pose: "wave_welcome",
    mood: "welcoming",
    edge: "top-right",
    placement: "right-float",
    phase: "active",
    activityLabel: KIRA_POSE_LABELS.wave_welcome,
    windowLabel: KIRA_ANCHOR_LABELS["hero-main"],
    whisper: null,
    whisperId: 0,
    isPetting: false,
    isWavingBoost: false,
  });

  const activeOnPage = pathname === "/" && mascotEnabled;
  const overlaysOpen =
    contactModalOpen || fishModalOpen || activeProject !== null || editorOpen;

  const celebrateTimer = useRef<number | undefined>(undefined);
  const petTimer = useRef<number | undefined>(undefined);
  const waveBoostTimer = useRef<number | undefined>(undefined);
  const transitionTimer = useRef<number | undefined>(undefined);
  const lastWaveNonce = useRef(0);
  const stateRef = useRef<KiraState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Listen to explicit contact submit success celebration
  useEffect(() => {
    if (!lastWindowEvent || lastWindowEvent.type !== "contact_submit_success") {
      return;
    }
    const startTimer = window.setTimeout(() => {
      setContactCelebration(true);
      setSparkleNonce((n) => n + 1);
    }, 0);
    if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current);
    celebrateTimer.current = window.setTimeout(() => {
      setContactCelebration(false);
    }, 4000);
    return () => window.clearTimeout(startTimer);
  }, [lastWindowEvent]);

  // Deterministic choreography target per section + sub-context
  const resolveTarget = useCallback((): KiraTarget => {
    if (contactCelebration) {
      return {
        anchorId: "contact-main",
        pose: "proud_approve",
        mood: "proud",
        edge: "top-right",
        placement: "contact-side",
        immediate: true,
      };
    }

    switch (activeSection) {
      case "services": {
        if (activeServiceId === "bga-rework") {
          return {
            anchorId: "services-main",
            pose: "inspect_bga",
            mood: "focused",
            edge: "top-left",
            placement: "bottom-left-inspect",
            immediate: true,
          };
        }
        if (activeServiceId === "data-recovery") {
          return {
            anchorId: "services-main",
            pose: "inspect_data",
            mood: "curious",
            edge: "top-left",
            placement: "bottom-left-inspect",
            immediate: true,
          };
        }
        if (activeServiceId === "console-mod") {
          return {
            anchorId: "services-main",
            pose: "play_console",
            mood: "excited",
            edge: "top-left",
            placement: "bottom-left-inspect",
            immediate: true,
          };
        }
        return {
          anchorId: "services-main",
          pose: "inspect_loupe",
          mood: "focused",
          edge: "top-left",
          placement: "bottom-left-inspect",
          immediate: true,
        };
      }

      case "process": {
        return {
          anchorId: "process-main",
          pose: "sit_perch",
          mood:
            activeProcessStep >= 4
              ? "proud"
              : activeProcessStep === 3
                ? "focused"
                : "curious",
          edge: "top-right",
          placement: "top-bar-peek",
          immediate: true,
        };
      }

      case "galerie":
        return {
          anchorId: "gallery-main",
          pose: "proud_approve",
          mood: activeProject ? "excited" : "proud",
          edge: "top-right",
          placement: "bottom-right-gallery",
          immediate: true,
        };

      case "contact":
        return {
          anchorId: "contact-main",
          pose: contactFocusedField === "message" ? "inspect_loupe" : "encourage_contact",
          mood:
            contactFocusedField === "name"
              ? "welcoming"
              : contactFocusedField === "email"
                ? "curious"
                : contactFocusedField === "message"
                  ? "focused"
                  : contactFocusedField
                    ? "happy"
                    : "welcoming",
          edge: "top-right",
          placement: "contact-side",
          immediate: true,
        };

      case "accueil":
      default: {
        if (lastWindowEvent?.type === "lab_widget_interact") {
          return {
            anchorId: "hero-main",
            pose: labWidgetTab === "station" ? "inspect_bga" : "inspect_loupe",
            mood: "curious",
            edge: "top-right",
            placement: "right-float",
            immediate: true,
          };
        }
        return {
          anchorId: "hero-main",
          pose: "wave_welcome",
          mood: "welcoming",
          edge: "top-right",
          placement: "right-float",
          immediate: true,
        };
      }
    }
  }, [
    contactCelebration,
    activeSection,
    activeServiceId,
    activeProcessStep,
    activeProject,
    contactFocusedField,
    labWidgetTab,
    lastWindowEvent,
  ]);

  // Apply target smoothly when section or sub-context changes
  useEffect(() => {
    if (!activeOnPage) return;

    const target = resolveTarget();
    const delay = shouldReduceMotion ? 0 : 40;

    if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => {
      setState((prev) => {
        if (
          prev.anchorId === target.anchorId &&
          prev.pose === target.pose &&
          prev.mood === target.mood &&
          prev.placement === target.placement &&
          !prev.isWavingBoost
        ) {
          return prev;
        }
        return {
          ...prev,
          anchorId: target.anchorId,
          pose: target.pose,
          mood: target.mood,
          edge: target.edge,
          placement: target.placement,
          phase: "active",
          isPetting: false,
          isWavingBoost: false,
          activityLabel: KIRA_POSE_LABELS[target.pose],
          windowLabel: KIRA_ANCHOR_LABELS[target.anchorId],
        };
      });
    }, delay);

    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    };
  }, [activeOnPage, resolveTarget, shouldReduceMotion]);

  // Top Bar "Coucou !" wave boost
  useEffect(() => {
    if (mascotWaveNonce === 0 || mascotWaveNonce === lastWaveNonce.current) {
      return;
    }
    lastWaveNonce.current = mascotWaveNonce;
    if (pathname !== "/") return;

    const prevPose = stateRef.current.pose;
    const prevMood = stateRef.current.mood;

    const startTimer = window.setTimeout(() => {
      setSparkleNonce((n) => n + 1);
      setState((prev) => ({
        ...prev,
        pose: "wave_welcome",
        mood: "excited",
        phase: "active",
        isWavingBoost: true,
        activityLabel: KIRA_POSE_LABELS.wave_welcome,
        whisper: KIRA_WHISPERS.wave,
        whisperId: prev.whisperId + 1,
      }));
    }, 0);

    if (waveBoostTimer.current) window.clearTimeout(waveBoostTimer.current);
    waveBoostTimer.current = window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        pose: prev.isWavingBoost ? prevPose : prev.pose,
        mood: prev.isWavingBoost ? prevMood : prev.mood,
        isWavingBoost: false,
        activityLabel:
          KIRA_POSE_LABELS[prev.isWavingBoost ? prevPose : prev.pose],
      }));
    }, 2800);

    return () => window.clearTimeout(startTimer);
  }, [mascotWaveNonce, pathname]);

  // Derive active JRPG dialogue deck + safe index purely from state
  const { deckKey, deck } = useMemo(() => {
    if (contactCelebration) {
      return { deckKey: "celebration", deck: KIRA_DIALOGUE_DECKS.celebration };
    }
    if (state.isWavingBoost) {
      return { deckKey: "wave", deck: KIRA_DIALOGUE_DECKS.wave };
    }
    if (activeSection === "contact" && contactFocusedField) {
      return {
        deckKey: `contact-${contactFocusedField}`,
        deck: [KIRA_DIALOGUE_DECKS.contactFields[contactFocusedField]],
      };
    }
    if (activeSection === "accueil" && lastWindowEvent?.type === "lab_widget_interact") {
      const text =
        labWidgetTab === "station"
          ? KIRA_WHISPERS.labStation
          : labWidgetTab === "scope"
            ? KIRA_WHISPERS.labScope
            : KIRA_WHISPERS.labPcb;
      return { deckKey: `lab-${labWidgetTab}`, deck: [text, ...KIRA_DIALOGUE_DECKS.accueil.slice(0, 2)] };
    }
    if (activeSection === "services") {
      return {
        deckKey: `services-${activeServiceId}`,
        deck: KIRA_DIALOGUE_DECKS.services[activeServiceId],
      };
    }
    if (activeSection === "process") {
      return { deckKey: "process", deck: KIRA_DIALOGUE_DECKS.process };
    }
    if (activeSection === "galerie") {
      return { deckKey: "galerie", deck: KIRA_DIALOGUE_DECKS.galerie };
    }
    if (activeSection === "contact") {
      return { deckKey: "contact", deck: KIRA_DIALOGUE_DECKS.contact };
    }
    return { deckKey: "accueil", deck: KIRA_DIALOGUE_DECKS.accueil };
  }, [
    contactCelebration,
    state.isWavingBoost,
    activeSection,
    contactFocusedField,
    lastWindowEvent,
    labWidgetTab,
    activeServiceId,
  ]);

  const dialogueIndex =
    dialogueStep.deckKey === deckKey ? dialogueStep.index % deck.length : 0;
  const currentDialogue = deck[dialogueIndex] ?? deck[0];

  const triggerSparkle = useCallback(() => {
    setSparkleNonce((n) => n + 1);
  }, []);

  const cycleDialogue = useCallback(() => {
    if (!activeOnPage) return;
    playSound("bubble");
    setSparkleNonce((n) => n + 1);
    setDialogueStep((prev) => ({
      deckKey,
      index:
        prev.deckKey === deckKey ? (prev.index + 1) % deck.length : deck.length > 1 ? 1 : 0,
    }));
    const prevMood = stateRef.current.mood;
    setState((prev) => ({ ...prev, mood: "proud", isPetting: true }));
    if (petTimer.current) window.clearTimeout(petTimer.current);
    petTimer.current = window.setTimeout(() => {
      setState((prev) => ({
        ...prev,
        mood: prev.isPetting ? prevMood : prev.mood,
        isPetting: false,
      }));
    }, 1500);
  }, [activeOnPage, playSound, deckKey, deck.length]);

  const petKira = cycleDialogue;

  const dismissWhisper = useCallback(() => {
    setState((prev) => ({ ...prev, whisper: null }));
  }, []);

  useEffect(() => {
    return () => {
      if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current);
      if (petTimer.current) window.clearTimeout(petTimer.current);
      if (waveBoostTimer.current) window.clearTimeout(waveBoostTimer.current);
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
    };
  }, []);

  return (
    <KiraMascotContext.Provider
      value={{
        state,
        activeOnPage,
        isDesktop,
        editorOpen,
        overlaysOpen,
        dialogueIndex,
        dialogueTotal: deck.length,
        currentDialogue,
        sparkleNonce,
        cycleDialogue,
        triggerSparkle,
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
