import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Silkscreen,
  Space_Mono,
  Syne,
} from "next/font/google";
import "./globals.css";
import { OSProvider } from "@/components/os/OSProvider";
import { SiteContentProvider } from "@/components/os/SiteContentProvider";
import { KiraMascotProvider } from "@/components/mascot/KiraMascotProvider";
import { siteConfig } from "@/lib/site-config";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} — Réparation électronique de précision & Modding Consoles`,
  description:
    "Atelier indépendant en Île-de-France (77) et envois postaux France entière. Micro-soudure sous microscope, rebillage BGA, récupération de données et modding consoles rétro/modernes.",
  keywords: [
    "KIRA LAB",
    "micro-soudure",
    "réparation électronique",
    "rebillage BGA",
    "récupération de données",
    "modding consoles",
    "Île-de-France (77)",
    "Game Boy IPS",
    "PS5 HDMI",
  ],
  openGraph: {
    title: `${siteConfig.brand.name} — Atelier Micro-soudure & Modding Consoles`,
    description: siteConfig.brand.tagline,
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#E0F4FF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${syne.variable} ${silkscreen.variable} ${spaceMono.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen text-[var(--ink-primary)] antialiased selection:bg-[#FFD6E8] selection:text-[#0F172A]">
        <SiteContentProvider>
          <OSProvider>
            <KiraMascotProvider>{children}</KiraMascotProvider>
          </OSProvider>
        </SiteContentProvider>
      </body>
    </html>
  );
}
