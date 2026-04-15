import HeroSection from "@/components/HeroSection";
import ServicesPreview from "@/components/ServicesPreview";
import ZoBouwtDennis from "@/components/ZoBouwtDennis";
import WorkProcess from "@/components/WorkProcess";
import ProjectsPreview from "@/components/ProjectsPreview";
import VoorElkBudget from "@/components/VoorElkBudget";
import AboutPreview from "@/components/AboutPreview";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <main>
      <HeroSection />
      <ServicesPreview />
      <ZoBouwtDennis />
      <WorkProcess />
      <ProjectsPreview />
      <VoorElkBudget />
      <AboutPreview />
      <CTASection />
    </main>
  );
};

export default Index;
