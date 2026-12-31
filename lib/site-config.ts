import rawContent from "@/data/site-content.json";

export type ServiceId =
  | "micro-soudure"
  | "bga-rework"
  | "data-recovery"
  | "console-mod";

export type ContactCategory =
  | "Micro-soudure"
  | "Rebillage & BGA"
  | "Récupération de données"
  | "Modding Console"
  | "Autre";

export interface ServiceSubSection {
  label: string;
  badge: string;
  items: string[];
}

export interface ServiceItem {
  id: ServiceId;
  exeName: string;
  title: string;
  category: ContactCategory;
  jpAccent: string;
  shortDesc: string;
  leadText: string;
  turnaround: string;
  warranty: string;
  accentColor: "sky" | "sakura" | "mint" | "lilac";
  capabilities: string[];
  devices: string[];
  subSections?: ServiceSubSection[];
}

export interface ProcessStep {
  step: number;
  code: string;
  title: string;
  summary: string;
  detail: string;
  progress: number;
  jpAccent: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  code: string;
  category: "Micro-soudure" | "BGA" | "Data Recovery" | "Modding";
  device: string;
  turnaround: string;
  visualType:
    | "microscope-trace"
    | "bga-stencil"
    | "nand-swap"
    | "gba-ips"
    | "ps5-hdmi"
    | "dreamcast-ode";
  accent: "sky" | "sakura" | "mint" | "lilac";
  fault: string;
  intervention: string;
  result: string;
  specs: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface TrustBadge {
  title: string;
  subtitle: string;
}

export interface MiniDiagnosticItem {
  id: string;
  label: string;
  verdict: string;
  category: ContactCategory;
}

export interface SiteContent {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    jpSlogan: string;
    copyrightYear: number;
  };
  location: {
    short: string;
    full: string;
    region: string;
    shippingNote: string;
  };
  contact: {
    email: string;
    responseDelay: string;
    quoteNote: string;
    statusLabel: string;
  };
  social: {
    instagram: string;
    instagramHandle: string;
  };
  legal: {
    entityName: string;
    status: string;
    siret: string;
    publicationDirector: string;
    address: string;
    host: {
      name: string;
      address: string;
      website: string;
    };
    retentionYears: number;
    lastUpdated: string;
  };
  navItems: NavItem[];
  hero: {
    topBadge: string;
    workshopBadge: string;
    subtitle: string;
    descriptionPrefix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statusLine: string;
    statusDelay: string;
    statusShipping: string;
    statusDragHint: string;
    virusTitle: string;
    virusSubtitle: string;
    virusButton: string;
  };
  sections: {
    services: {
      badge: string;
      badgeJp: string;
      title: string;
      subtitle: string;
    };
    process: {
      badge: string;
      badgeJp: string;
      title: string;
      subtitle: string;
    };
    gallery: {
      badge: string;
      badgeJp: string;
      title: string;
      subtitle: string;
      footnote: string;
    };
    contact: {
      badge: string;
      badgeJp: string;
      title: string;
      subtitle: string;
      rgpdTitle: string;
      rgpdNote: string;
      modalTitle: string;
      modalSubtitle: string;
    };
    footer: {
      privacyNote: string;
    };
  };
  trustBadges: TrustBadge[];
  services: ServiceItem[];
  processSteps: ProcessStep[];
  galleryProjects: GalleryProject[];
  miniDiagnostics: MiniDiagnosticItem[];
}

export const siteConfig = rawContent as SiteContent;
