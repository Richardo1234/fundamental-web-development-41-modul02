import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import IdeaSection from "./components/section/IdeaSection";
import CapabilitiesSection from "./components/section/CapabilitiesSection";
import FeatureSection from "./components/section/FeatureSection";
import ServicesSection from "./components/section/ServicesSection";
import ContactSection from "./components/section/ContactSection";
import "./styles/global.css";

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <IdeaSection />
        <CapabilitiesSection />
        <FeatureSection />
        <ServicesSection />
        <ContactSection />
      </main>
    </div>
  );
}