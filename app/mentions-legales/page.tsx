import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { DynamicAeroBackground } from "@/components/os/DynamicAeroBackground";
import { Taskbar } from "@/components/os/Taskbar";
import { ContactModal } from "@/components/os/ContactModal";
import { CookieBanner } from "@/components/os/CookieBanner";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { GlossButton } from "@/components/ui/GlossButton";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: `Mentions légales — ${siteConfig.brand.name}`,
  description: `Mentions légales de l'atelier ${siteConfig.brand.name} (éditeur, statut juridique, hébergeur et propriété intellectuelle).`,
};

export default function MentionsLegalesPage() {
  return (
    <>
      <DynamicAeroBackground />
      <Taskbar />
      <main className="relative z-10 mx-auto w-full max-w-4xl px-4 pt-22 pb-10 sm:px-6 md:pt-12">
        <div className="mb-4">
          <GlossButton variant="glass" size="sm" href="/">
            <ArrowLeft className="h-3.5 w-3.5" />
            Retour à l&apos;accueil
          </GlossButton>
        </div>

        <AeroWindow
          title="Mentions_Legales.txt"
          theme="blue"
          showMenuBar
          menuItems={["Fichier", "Légal", "Affichage"]}
          icon={<FileText className="h-4 w-4" />}
          bodyClassName="p-6 sm:p-8"
        >
          <h1 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Mentions légales
          </h1>
          <p className="mt-1 font-mono text-xs text-[#475569]">
            Dernière mise à jour : {siteConfig.legal.lastUpdated}
          </p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#334155]">
            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                1. Éditeur du site
              </h2>
              <p className="mt-2">
                Le présent site est édité par{" "}
                <strong className="text-[#0F172A]">
                  {siteConfig.legal.entityName}
                </strong>
                , atelier indépendant de réparation électronique de précision et
                de modding de consoles.
              </p>
              <ul className="mt-2 space-y-1 rounded-xl border border-[#CBD5E1] bg-white p-4 text-xs sm:text-sm">
                <li>
                  <strong>Statut juridique :</strong> {siteConfig.legal.status}
                </li>
                <li>
                  <strong>Localisation :</strong> {siteConfig.legal.address}
                </li>
                <li>
                  <strong>Directeur de la publication :</strong>{" "}
                  {siteConfig.legal.publicationDirector}
                </li>
                <li>
                  <strong>Contact :</strong>{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-semibold text-[#1E40AF] underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                2. Hébergement
              </h2>
              <p className="mt-2">
                Ce site est hébergé par{" "}
                <strong className="text-[#0F172A]">
                  {siteConfig.legal.host.name}
                </strong>
                , {siteConfig.legal.host.address}. Site web :{" "}
                <a
                  href={siteConfig.legal.host.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1E40AF] underline"
                >
                  {siteConfig.legal.host.website}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                3. Propriété intellectuelle
              </h2>
              <p className="mt-2">
                L&apos;ensemble des contenus présents sur ce site (textes,
                identités visuelles, icônes vectorielles, éléments graphiques et
                code source) est protégé par le droit d&apos;auteur. Toute
                reproduction ou utilisation sans autorisation préalable écrite
                de {siteConfig.brand.name} est interdite.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                4. Données personnelles &amp; RGPD
              </h2>
              <p className="mt-2">
                Pour connaître en détail le traitement des données transmises
                via le formulaire de contact et exercer vos droits RGPD,
                consultez notre{" "}
                <Link
                  href="/politique-confidentialite"
                  className="font-bold text-[#1E40AF] underline"
                >
                  Politique de Confidentialité
                </Link>
                .
              </p>
            </section>
          </div>
        </AeroWindow>
      </main>
      <Footer />
      <ContactModal />
      <CookieBanner />
    </>
  );
}
