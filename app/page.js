import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import WhyHireMeSection from "../components/WhyHireMeSection";
import AboutSection from "../components/AboutSection";
import ContactSection from "../components/ContactSection";
import ScrollPathObject from "../components/ScrollPathObject";

export default function Home() {
  return (
    <main style={{ background: "var(--bg)" }}>
      <Navbar />
      <ScrollPathObject />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <WhyHireMeSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
