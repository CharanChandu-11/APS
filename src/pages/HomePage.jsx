import HeroSection    from "../components/sections/HeroSection";
import AboutPreview   from "../components/sections/AboutPreview";
import Highlights     from "../components/sections/Highlights";
import NoticeBoard    from "../components/sections/NoticeBoard";
import Achievements   from "../components/sections/Achievements";
import Activities     from "../components/sections/Activities";
import GalleryPreview from "../components/sections/GalleryPreview";
import Admissions     from "../components/sections/Admissions";
import ContactSection from "../components/sections/ContactSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutPreview />
      <Highlights />
      <NoticeBoard />
      <Achievements />
      <Activities />
      <GalleryPreview />
      <Admissions />
      <ContactSection />
    </main>
  );
}
