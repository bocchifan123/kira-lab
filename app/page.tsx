import { DynamicAeroBackground } from "@/components/os/DynamicAeroBackground";
import { Taskbar } from "@/components/os/Taskbar";
import { HorizontalOSWorkspace } from "@/components/os/HorizontalOSWorkspace";
import { ContactModal } from "@/components/os/ContactModal";
import { CookieBanner } from "@/components/os/CookieBanner";
import { TextEditorDrawer } from "@/components/os/TextEditorDrawer";
import { LabMascotWindow } from "@/components/os/LabMascotWindow";
import { KiraStageCompanion } from "@/components/mascot/KiraStageCompanion";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <DynamicAeroBackground />
      <Taskbar />
      <main>
        <HorizontalOSWorkspace
          slides={[
            { id: "accueil", content: <HeroSection /> },
            { id: "services", content: <ServicesSection /> },
            { id: "process", content: <ProcessSection /> },
            { id: "galerie", content: <GallerySection /> },
            {
              id: "contact",
              content: (
                <>
                  <ContactSection />
                  <Footer compact />
                </>
              ),
            },
          ]}
        />
      </main>
      <KiraStageCompanion />
      <LabMascotWindow />
      <ContactModal />
      <CookieBanner />
      <TextEditorDrawer />
    </>
  );
}
