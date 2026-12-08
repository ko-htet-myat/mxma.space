import { createFileRoute, Link } from "@tanstack/react-router";
import { WORK_DATA } from "#/data/works";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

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
        <header className="grid gap-6 py-10 md:grid-cols-[2fr_1fr] md:items-end">
          <h1 className="text-4xl font-extrabold uppercase leading-[0.9] tracking-tight sm:text-5xl lg:text-6xl">
            Projects<span className="text-black/25">.</span>
          </h1>
          <p className="max-w-sm text-base leading-relaxed text-black/60 md:justify-self-end">
            A collection of digital products and websites built with clarity,
            usability, and thoughtful detail.
          </p>
        </header>
        <div className="left-0 w-full absolute border-b border-black/10" />
        <div className="flex items-center justify-between py-5 text-xs uppercase tracking-[0.2em] text-black/50">
          <span>Selected projects</span>
          <span>{String(WORK_DATA.length).padStart(2, "0")} works</span>
        </div>
        <div className="left-0 w-full absolute border-b border-black/10" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 my-5">
          {WORK_DATA.map((project) => (
            <Link
              key={project.slug}
              to="/projects/$proId"
              params={{ proId: project.slug }}
              className=""
              aria-label={`View ${project.title}`}
            >
              <Card
                data-cursor-hover
                className="relative right-0 mx-auto w-full max-w-sm cursor-pointer border-0 pt-0 shadow-none"
              >
                <div className="group relative aspect-video w-full overflow-hidden">
                  <img
                    src={project.img}
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover grayscale transition-transform duration-500 group-hover:scale-110 dark:brightness-40"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10" />
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-xl font-extralight uppercase 2xl:text-2xl">
                    {project.title}
                  </CardTitle>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
        <div className="left-0 w-full absolute border-b border-black/10" />
      </div>
    </main>
  );
}
