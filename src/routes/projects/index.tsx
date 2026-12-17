import { createFileRoute, Link } from "@tanstack/react-router";
import { WORK_DATA } from "#/data/works";
import { ProjectCard } from "#/components/project-card";
import {
  absoluteUrl,
  breadcrumbs,
  identityGraph,
  jsonLd,
  pageHead,
  PERSON_ID,
  WEBSITE_ID,
} from "#/lib/seo";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    ...pageHead({
      title: "Frontend Development Projects | Htet Myat Aung",
      description:
        "Explore Htet Myat Aung’s frontend projects: e-commerce, insurance dashboards, a clinic CMS, and websites built with React, Next.js, and more.",
      path: "/projects",
    }),
    scripts: [
      jsonLd([
        ...identityGraph,
        {
          "@type": "CollectionPage",
          "@id": absoluteUrl("/projects#webpage"),
          url: absoluteUrl("/projects"),
          name: "Frontend Development Projects | Htet Myat Aung",
          isPartOf: { "@id": WEBSITE_ID },
          author: { "@id": PERSON_ID },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: WORK_DATA.length,
            itemListElement: WORK_DATA.map((project, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: project.title,
              url: absoluteUrl(`/projects/${project.slug}`),
            })),
          },
        },
        breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
      ]),
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main className="bg-gray-50 text-black/90">
      <div className="container border-x border-black/10 pb-10">
        <nav
          aria-label="Breadcrumb"
          className=" py-6 text-xs uppercase tracking-[0.2em] text-black/50"
        >
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <span className="mx-2">/</span>

          <span className="text-black/80">Projects</span>
        </nav>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <header className="grid gap-6 py-10">
          <h1 className="text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl">
            Projects<span className="text-black/25">.</span>
          </h1>
          <p className=" text-base leading-relaxed text-black/60 ">
            Frontend projects by Htet Myat Aung, a developer in Yangon, Myanmar. Explore e-commerce,
            insurance management, content platforms, and websites, with the technologies used for
            each project.
          </p>
        </header>
        <div className="left-0 w-full absolute border-b border-black/10" />
        <div className="flex items-center justify-between py-5 text-xs uppercase tracking-[0.2em] text-black/50">
          <span>Selected projects</span>
          <span>{String(WORK_DATA.length).padStart(2, "0")} works</span>
        </div>
        <div className="left-0 w-full absolute border-b border-black/10" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 my-5">
          {WORK_DATA.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
        <div className="left-0 w-full absolute border-b border-black/10" />
      </div>
    </main>
  );
}
