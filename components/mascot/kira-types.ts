import type {
  ContactFocusField,
  WindowAnchorId,
} from "@/components/os/OSProvider";
import type { ServiceId } from "@/lib/site-config";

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

export type KiraPlacement =
  | "right-float"
  | "bottom-left-inspect"
  | "top-bar-peek"
  | "bottom-right-gallery"
  | "contact-side";

export interface KiraState {
  anchorId: WindowAnchorId;
  pose: KiraPose;
  mood: KiraMood;
  edge: KiraEdge;
  placement: KiraPlacement;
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
  wave_welcome: "Accueil en lévitation",
  inspect_loupe: "Inspection à la loupe",
  inspect_bga: "Examen puce BGA",
  inspect_data: "Veille mémoire NAND",
  play_console: "Test console rétro",
  sit_perch: "Peek sous la barre",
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

export const KIRA_DIALOGUE_DECKS = {
  accueil: [
    "Bienvenue dans KIRA LAB ! Glisse avec ← → ou la molette pour visiter l'atelier ✦",
    "Micro-soudure, BGA, données ou modding : chaque écran est une fenêtre de mon OS !",
    "Un doute sur une panne ? Clique sur « Ouvrir Fish.exe » pour un mini-diagnostic rapide.",
  ],
  services: {
    "micro-soudure": [
      "Pistes arrachées, ports HDMI ou USB-C : tout est travaillé sous microscope trinoculaire.",
      "Les composants CMS 01005 sont minuscules… heureusement j'ai ma loupe !",
      "Après un dégât liquide, un bain ultrasons stoppe l'oxydation rapidement.",
    ],
    "bga-rework": [
      "Rebillage BGA : préchauffage homogène, pochoir inox dédié et profil contrôlé.",
      "Des artefacts graphiques ou un crash 3D ? La VRAM mérite souvent un contrôle !",
      "Chaque puce reposée passe un stress-test thermique avant restitution.",
    ],
    "data-recovery": [
      "Appareil HS ou oxydé ? La priorité absolue reste le sauvetage de vos fichiers.",
      "Confidentialité stricte : zéro copie conservée après restitution.",
      "Un swap SOC / NAND sur carte donneuse permet parfois de tout récupérer !",
    ],
    "console-mod": [
      "Game Boy IPS, Dreamcast ODE, manettes Hall Effect… rétro ou moderne !",
      "J'adore cette petite Game Boy pastel mint & sakura ♪",
      "Chaque mod est testé image, son, autonomie et températures avant retour.",
    ],
  } as Record<ServiceId, readonly string[]>,
  process: [
    "Coucou d'en haut ! 4 étapes claires, et devis validé avant la moindre soudure.",
    "Dépôt en Île-de-France (77) ou colis suivi assuré depuis toute la France !",
    "Contrôle qualité complet avant le voyage retour avec la garantie atelier ✦",
  ],
  galerie: [
    "Clique sur une fiche .raw pour voir la panne initiale, l'intervention et le résultat !",
    "Utilise les filtres en haut de la fenêtre pour explorer Micro-soudure, BGA ou Modding.",
    "Chaque carte résume un exemple concret d'intervention d'atelier ✦",
  ],
  contact: [
    "Explique ta panne ou ton projet : réponse claire et devis gratuit sous 24h ouvrées.",
    "Pas besoin de termes techniques : dis-moi juste le modèle et les symptômes !",
    "Tes informations restent protégées (RGPD) et servent uniquement au diagnostic.",
  ],
  contactFields: {
    name: "Enchantée ! Comment doit-on t'appeler ?",
    email: "Ton e-mail servira juste à t'envoyer le devis clair sous 24h.",
    category: "Choisis le module qui ressemble le plus à ta demande !",
    device: "Ex : PS5, Switch, MacBook, Game Boy… plus c'est précis, mieux c'est !",
    message: "Raconte la panne (chute, liquide, écran noir…) ou le mod rêvé ✦",
  } as Record<Exclude<ContactFocusField, null>, string>,
  celebration: [
    "Merci ! Ton message est bien pris en compte — à très vite à l'atelier ✦",
  ],
  wave: ["Coucou ! Heureuse de te revoir sur Kira OS ✦"],
} as const;
