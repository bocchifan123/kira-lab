import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { DynamicAeroBackground } from "@/components/os/DynamicAeroBackground";
import { Taskbar } from "@/components/os/Taskbar";
import { ContactModal } from "@/components/os/ContactModal";
import { CookieBanner } from "@/components/os/CookieBanner";
import { AeroWindow } from "@/components/ui/AeroWindow";
import { GlossButton } from "@/components/ui/GlossButton";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: `Politique de Confidentialité & RGPD — ${siteConfig.brand.name}`,
  description: `Protection des données personnelles et conformité RGPD / CNIL du site ${siteConfig.brand.name}.`,
};

export default function PolitiqueConfidentialitePage() {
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
          title="Politique_Confidentialite_RGPD.txt"
          theme="mint"
          showMenuBar
          menuItems={["RGPD", "Droits", "CNIL"]}
          icon={<ShieldCheck className="h-4 w-4" />}
          bodyClassName="p-6 sm:p-8"
        >
          <h1 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Politique de Confidentialité (RGPD)
          </h1>
          <p className="mt-1 font-mono text-xs text-[#475569]">
            Dernière mise à jour : {siteConfig.legal.lastUpdated}
          </p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#334155]">
            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                1. Responsable du traitement
              </h2>
              <p className="mt-2">
                Le responsable du traitement des données personnelles collectées
                sur ce site est{" "}
                <strong className="text-[#0F172A]">
                  {siteConfig.legal.entityName}
                </strong>{" "}
                ({siteConfig.legal.status}). Contact :{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[#1E40AF] underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                2. Données collectées &amp; finalité
              </h2>
              <p className="mt-2">
                Lorsque vous utilisez le formulaire{" "}
                <strong>Contact_Express.exe</strong>, nous collectons uniquement
                les données strictement nécessaires pour traiter votre demande
                de diagnostic, de devis ou de renseignement :
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Nom ou pseudo</li>
                <li>Adresse e-mail</li>
                <li>Catégorie de prestation et modèle d&apos;appareil</li>
                <li>Description de la panne ou du projet</li>
              </ul>
              <p className="mt-2">
                <strong>Base légale :</strong> consentement explicite de
                l&apos;utilisateur (article 6.1.a du RGPD) et mesures
                précontractuelles prises à votre demande (article 6.1.b).
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                3. Durée de conservation
              </h2>
              <p className="mt-2">
                Les demandes de devis non suivies d&apos;une prestation sont
                conservées pendant une durée maximale de{" "}
                <strong>{siteConfig.legal.retentionYears} ans</strong> à compter
                du dernier contact. Les données relatives à la facturation
                suivent les obligations comptables légales en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                4. Cookies, traceurs &amp; Privacy-by-design
              </h2>
              <p className="mt-2">
                Ce site n&apos;utilise <strong>aucun traceur publicitaire</strong>
                , <strong>aucun cookie tiers</strong> et charge ses polices en
                local (auto-hébergées via <code>next/font</code>). Seul le
                stockage local (<code>localStorage</code>) peut être utilisé,
                avec votre accord, pour mémoriser vos préférences visuelles
                (effet CRT et sons rétro UI).
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-[#0F172A]">
                5. Vos droits RGPD
              </h2>
              <p className="mt-2">
                Conformément au RGPD et à la loi Informatique et Libertés, vous
                disposez d&apos;un droit d&apos;<strong>accès</strong>, de{" "}
                <strong>rectification</strong>, d&apos;
                <strong>effacement</strong>, de <strong>limitation</strong>,
                d&apos;<strong>opposition</strong> et de{" "}
                <strong>portabilité</strong> de vos données.
              </p>
              <p className="mt-2">
                Pour exercer vos droits, écrivez à{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-semibold text-[#1E40AF] underline"
                >
                  {siteConfig.contact.email}
                </a>
                . Si vous estimez que vos droits ne sont pas respectés, vous
                pouvez déposer une réclamation auprès de la{" "}
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1E40AF] underline"
                >
                  CNIL (www.cnil.fr)
                </a>
                .
              </p>
            </section>

            <div className="border-t border-[#CBD5E1] pt-4 text-xs">
              Voir aussi :{" "}
              <Link
                href="/mentions-legales"
                className="font-bold text-[#1E40AF] underline"
              >
                Mentions légales
              </Link>
            </div>
          </div>
        </AeroWindow>
      </main>
      <Footer />
      <ContactModal />
      <CookieBanner />
    </>
  );
}
