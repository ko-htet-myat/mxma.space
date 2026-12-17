import AboutSection from "#/components/sections/about-section";
import CTASection from "#/components/sections/cta-section";
import WorkExperience from "#/components/sections/experience-section";
import HeroSection from "#/components/sections/hero-section";
import ProcessSection from "#/components/sections/process-section";
import ServiceSection from "#/components/sections/service-section";
import SkillSection from "#/components/sections/skill-section";
import WorkSection from "#/components/sections/work-section";
import { createFileRoute } from "@tanstack/react-router";
import FAQSection from "#/components/sections/faq-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Htet Myat Aung | Frontend Developer in Yangon" },
      {
        name: "description",
        content:
          "Htet Myat Aung is a frontend developer in Yangon, Myanmar. Explore React interfaces, dashboards, and web products designed for clarity and speed.",
      },
      { name: "author", content: "Htet Myat Aung" },
      { property: "og:type", content: "website" },
      {
        property: "og:site_name",
        content: "Htet Myat Aung | Frontend Developer",
      },
      { property: "og:url", content: "https://mxma.space/" },
      { property: "og:title", content: "Htet Myat Aung | Frontend Developer" },
      {
        property: "og:description",
        content:
          "Frontend developer in Yangon, Myanmar building clear, fast interfaces for complex web products.",
      },
      { property: "og:image", content: "https://mxma.space/og.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Htet Myat Aung frontend developer portfolio",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Htet Myat Aung | Frontend Developer" },
      {
        name: "twitter:description",
        content:
          "Frontend developer in Yangon, Myanmar building clear, fast interfaces for complex web products.",
      },
      { name: "twitter:image", content: "https://mxma.space/x.png" },
      {
        name: "twitter:image:alt",
        content: "Frontend Developer at mxma.space",
      },
    ],
    links: [{ rel: "canonical", href: "https://mxma.space/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": "https://mxma.space/#webpage",
              url: "https://mxma.space/",
              name: "Htet Myat Aung | Frontend Developer in Yangon",
              isPartOf: { "@id": "https://mxma.space/#website" },
              mainEntity: { "@id": "https://mxma.space/#person" },
              inLanguage: "en",
            },
            {
              "@type": "Person",
              "@id": "https://mxma.space/#person",
              name: "Htet Myat Aung",
              url: "https://mxma.space/",
              jobTitle: "Frontend Developer",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Yangon",
                addressCountry: "MM",
              },
              sameAs: [
                "https://github.com/ko-htet-myat",
                "https://linkedin.com/in/htet-myat-aung-hma",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://mxma.space/#website",
              name: "Htet Myat Aung | Frontend Developer",
              url: "https://mxma.space/",
              description:
                "Portfolio of Htet Myat Aung, a frontend developer based in Yangon, Myanmar.",
              publisher: { "@id": "https://mxma.space/#person" },
            },
          ],
        }),
      },
    ],
  }),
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
      <FAQSection />
      <CTASection />
    </main>
  );
}
