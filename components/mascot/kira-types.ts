import type { WindowAnchorId } from "@/components/os/OSProvider";

export type KiraPose =
  | "peek_grip"
  | "wave_welcome"
  | "inspect_loupe"
  | "inspect_bga"
  | "inspect_data"
  | "play_console"
  | "sit_perch"
  | "proud_approve"
  | "encourage_contact"
  | "curious_side";

export type KiraMood =
  | "happy"
  | "curious"
  | "focused"
  | "proud"
  | "excited"
  | "welcoming"
  | "surprised";

export type KiraPhase = "hidden" | "entering" | "active" | "exiting";

export type KiraEdge = "top-right" | "top-center-right" | "top-left" | "side-right";

export interface KiraState {
  anchorId: WindowAnchorId;
  pose: KiraPose;
  mood: KiraMood;
  edge: KiraEdge;
  phase: KiraPhase;
  activityLabel: string;
  windowLabel: string;
  whisper: string | null;
  whisperId: number;
  isPetting: boolean;
  isWavingBoost: boolean;
}

export const KIRA_POSE_LABELS: Record<KiraPose, string> = {
  peek_grip: "Observation curieuse",
  wave_welcome: "Coucou de bienvenue",
  inspect_loupe: "Inspection à la loupe",
  inspect_bga: "Examen puce BGA",
  inspect_data: "Veille mémoire NAND",
  play_console: "Test console rétro",
  sit_perch: "Posée sur le cadre",
  proud_approve: "Approbation atelier",
  encourage_contact: "Prête à aider",
  curious_side: "Regard curieux",
};

export const KIRA_ANCHOR_LABELS: Record<WindowAnchorId, string> = {
  "hero-main": "Kira_OS.exe",
  "hero-status": "Statut_Labo.exe",
  "hero-lab-station": "Atelier_Bench.sim",
  "services-main": "Services_Lab.exe",
  "process-main": "Process_4Steps.exe",
  "gallery-main": "Projets_Labo.folder",
  "contact-main": "Contact_Express.exe",
  "modal-contact": "Contact_Express.exe",
  "modal-project": "Rapport .raw",
  "modal-fish": "Fish.exe",
};

export const KIRA_WHISPERS = {
  welcome: "Bienvenue dans mon atelier ! ✦",
  labPcb: "J'adore ce schéma PCB !",
  labStation: "Courbe de refusion prête !",
  labScope: "Zoom microscope 01005 ✦",
  microSoudure: "Voyons ces micro-soudures de plus près…",
  bgaRework: "Alignement BGA sous haute précision.",
  dataRecovery: "On veille sur vos données précieuses !",
  consoleMod: "Une portable rétro bien bichonnée ♪",
  processStart: "Diagnostic clair avant toute soudure.",
  processBench: "Étape établi : microscope & précision !",
  processDone: "Tests complets avant le retour garanti ✦",
  gallery: "Ouvre une fiche .raw pour voir le travail !",
  projectProud: "Belle intervention, tout est vérifié !",
  projectInspect: "Regardons ce rapport en détail…",
  projectMod: "Ce mod rétro brille comme neuf !",
  contact: "Un souci ou un projet ? Écris-nous !",
  contactSent: "Bien reçu ! Merci pour ton message ✦",
  fish: "Oh, le poisson-clown guide la panne !",
  pet: "Héhé, merci ! Retour à l'établi ✦",
  wave: "Coucou ! Besoin d'un coup de main ?",
} as const;
