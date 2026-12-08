import { createFileRoute, Link } from "@tanstack/react-router";
import { WORK_DATA } from "#/data/works";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects | Htet Myat Aung" },
      {
        name: "description",
        content: "Explore selected web projects by Htet Myat Aung.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <main className="bg-gray-50 text-black/90 ">
      <div className="container border-x border-black/10 py-10">
        <header className="grid gap-6 border-black/10 py-10 md:grid-cols-[2fr_1fr] md:items-end">
          <div>
            <h1 className="text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl">
              Projects<span className="text-black/25">.</span>
            </h1>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-black/60 md:justify-self-end">
            A collection of digital products and websites built with clarity,
            usability, and thoughtful detail.
          </p>
        </header>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className="flex items-center justify-between border-black/10 py-5 text-xs uppercase tracking-[0.2em] text-black/50">
          <span>Selected projects</span>
          <span>{String(WORK_DATA.length).padStart(2, "0")} works</span>
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className="grid md:grid-cols-2">
          {WORK_DATA.map((project, index) => (
            <Link
              key={project.slug}
              to="/projects/$proId"
              params={{ proId: project.slug }}
              className="group block border-b border-black/10 py-8 md:py-10 md:odd:border-r md:odd:pr-7 md:even:pl-7"
              aria-label={`View ${project.title}`}
            >
              <div className="relative aspect-16/10 overflow-hidden bg-neutral-200">
                <img
                  src={project.img}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span
                  className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full bg-gray-50 text-xl text-black transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden
                >
                  ↗
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-5">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.18em] text-black/50">
                    {project.category} / {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="max-w-md text-2xl uppercase leading-tight transition-colors group-hover:text-black/55 sm:text-3xl">
                    {project.title}
                  </h2>
                </div>
                <span className="pt-1 text-xs uppercase tracking-widest text-black/50">
                  View
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
      </div>
    </main>
  );
}
