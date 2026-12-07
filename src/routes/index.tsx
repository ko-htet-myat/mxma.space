import AboutSection from "#/components/sections/about-section";
import CTASection from "#/components/sections/cta-section";
import WorkExperience from "#/components/sections/experience-section";
import HeroSection from "#/components/sections/hero-section";
import ProcessSection from "#/components/sections/process-section";
import ServiceSection from "#/components/sections/service-section";
import SkillSection from "#/components/sections/skill-section";
import WorkSection from "#/components/sections/work-section";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <WorkExperience />
      <WorkSection />
      <SkillSection />
      <ServiceSection />
      <ProcessSection />
      <CTASection />
    </main>
  );
}
