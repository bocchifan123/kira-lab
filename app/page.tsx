import { DynamicAeroBackground } from "@/components/os/DynamicAeroBackground";
import { Taskbar } from "@/components/os/Taskbar";
import { ContactModal } from "@/components/os/ContactModal";
import { CookieBanner } from "@/components/os/CookieBanner";
import { TextEditorDrawer } from "@/components/os/TextEditorDrawer";
import { LabMascotWindow } from "@/components/os/LabMascotWindow";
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
      <main className="relative z-10">
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <LabMascotWindow />
      <ContactModal />
      <CookieBanner />
      <TextEditorDrawer />
    </>
  );
}
