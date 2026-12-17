import artisansSmall from "#/assets/project-covers/artisans-commerce-384.webp";
import artisansMedium from "#/assets/project-covers/artisans-commerce-768.webp";
import artisansLarge from "#/assets/project-covers/artisans-commerce-1209.webp";
import insuranceSmall from "#/assets/project-covers/insurance-management-384.webp";
import insuranceMedium from "#/assets/project-covers/insurance-management-768.webp";
import insuranceLarge from "#/assets/project-covers/insurance-management-1344.webp";
import clinicSmall from "#/assets/project-covers/clinic-cms-384.webp";
import clinicMedium from "#/assets/project-covers/clinic-cms-768.webp";
import clinicLarge from "#/assets/project-covers/clinic-cms-826.webp";
import portfolioSmall from "#/assets/project-covers/portfolio-mockup-384.webp";
import portfolioMedium from "#/assets/project-covers/portfolio-mockup-768.webp";
import portfolioLarge from "#/assets/project-covers/portfolio-mockup-1344.webp";

type ProjectCover = {
  thumbnail: string;
  medium: string;
  full: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  category: string;
  title: string;
  content: string;
  cover: ProjectCover;
  techs: string[];
};

const portfolioCover: ProjectCover = {
  thumbnail: portfolioSmall,
  medium: portfolioMedium,
  full: portfolioLarge,
  width: 1344,
  height: 896,
};

export const WORK_DATA: Project[] = [
  {
    slug: "local-artisans-commerce",
    category: "Commerce",
    title: "E-commerce Platform for Local Artisans",
    content:
      "An e-commerce experience for discovering local artisans and the work they create.",
    cover: {
      thumbnail: artisansSmall,
      medium: artisansMedium,
      full: artisansLarge,
      width: 1209,
      height: 730,
    },
    techs: ["Next JS", "Tailwind CSS", "Odoo API", "Others"],
  },
  {
    slug: "insurance-management-system",
    category: "Dashboard",
    title: "Core Insurance Management System",
    content:
      "An interface for managing the moving parts of an insurance workflow in one place.",
    cover: {
      thumbnail: insuranceSmall,
      medium: insuranceMedium,
      full: insuranceLarge,
      width: 1344,
      height: 896,
    },
    techs: [
      "React",
      "React Router",
      "Vite",
      "Redux RTK",
      "i18n",
      "REST API",
      "Others",
    ],
  },
  {
    slug: "local-clinic-cms",
    category: "Content platform",
    title: "Local Clinic CMS Website",
    content:
      "A content managed website for a local clinic, designed to make essential information easy to find.",
    cover: {
      thumbnail: clinicSmall,
      medium: clinicMedium,
      full: clinicLarge,
      width: 826,
      height: 520,
    },
    techs: ["Next JS", "REST API", "Others"],
  },
  {
    slug: "banking-portfolio",
    category: "Website",
    title: "Banking Portfolio Website",
    content:
      "A portfolio website presenting banking products and information with a clear visual structure.",
    cover: portfolioCover,
    techs: ["Pug JS", "SCSS", "Bootstrap", "WordPress", "Others"],
  },
  {
    slug: "personal-portfolio",
    category: "Website",
    title: "Personal Portfolio Website",
    content:
      "A portfolio website presenting personal projects and information with a clear visual structure.",
    cover: portfolioCover,
    techs: [
      "Tanstack Start",
      "Vite +",
      "Tailwind CSS",
      "Shadcn UI",
      "Motion",
      "Cloudflare Worker",
      "SEO",
      "GEO",
    ],
  },
  {
    slug: "customer-care",
    category: "Website",
    title: "Customer Care Dashboard",
    content:
      "A website for providing customer support and information with a clear visual structure.",
    cover: portfolioCover,
    techs: [
      "React",
      "Tanstack Router",
      "Vite",
      "Tailwind CSS",
      "Shadcn UI",
      "Zustand",
      "i18n",
      "Others",
    ],
  },
];
