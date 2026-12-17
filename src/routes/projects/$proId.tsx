import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { WORK_DATA } from "#/data/works";

export const Route = createFileRoute("/projects/$proId")({
  loader: ({ params }) => {
    const project = WORK_DATA.find((item) => item.slug === params.proId);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Project"} | Htet Myat Aung` },
      {
        name: "description",
        content: loaderData?.content ?? "Project by Htet Myat Aung",
      },
    ],
  }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const { cover } = project;
  const index = WORK_DATA.findIndex((item) => item.slug === project.slug);
  const next = WORK_DATA[(index + 1) % WORK_DATA.length];

  return (
    <main className="bg-gray-50 text-black/90">
      <article className="container border-x border-black/10">
        <nav
          aria-label="Breadcrumb"
          className=" py-6 text-xs uppercase tracking-[0.2em] text-black/50"
        >
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/projects" className="hover:text-black">
            Projects
          </Link>
          <span className="mx-2">/</span>
          <span className="text-black/80">{project.category}</span>
        </nav>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <header className=" py-10">
          <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-black/50">
            <span>
              Project {String(index + 1).padStart(2, "0")} /{" "}
              {String(WORK_DATA.length).padStart(2, "0")}
            </span>
            <span>{project.category}</span>
          </div>
          <h1 className=" text-2xl sm:text-4xl font-bold uppercase leading-snug tracking-wide">
            {project.title}
            <span className="text-black/25">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-black/60 md:text-xl">
            {project.content}
          </p>
          {project.techs.length > 0 && (
            <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
              {project.techs.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-black/15 px-3 py-1 text-xs tracking-wide text-black/70"
                >
                  {tech}
                </li>
              ))}
            </ul>
          )}
        </header>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className=" py-6 text-xs uppercase tracking-[0.2em] text-black/50">
          Project preview <span className="float-right">↘</span>
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className=" py-8 md:py-12">
          <img
            src={cover.medium}
            srcSet={`${cover.thumbnail} 384w, ${cover.medium} 768w, ${cover.full} ${cover.width}w`}
            sizes="(min-width: 704px) 672px, calc(100vw - 2rem)"
            fetchPriority="high"
            width={cover.width}
            height={cover.height}
            alt={`${project.title} interface preview`}
            className="mx-auto h-auto w-full max-w-2xl bg-neutral-200 object-cover grayscale"
          />
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className=" py-12">
          <p className=" text-2xl font-light leading-snug md:text-4xl">{project.content}</p>
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className="grid gap-6 py-10 sm:grid-cols-2 md:py-14">
          <Link
            to="/projects"
            className="group flex items-center justify-between border border-black/10 p-6 text-sm uppercase tracking-widest transition-colors "
          >
            <span>← All projects</span>
            <span className="transition-transform group-hover:-translate-x-1">↗</span>
          </Link>
          <Link
            to="/projects/$proId"
            params={{ proId: next.slug }}
            className="group flex items-center justify-between border border-black/10 p-6 text-sm uppercase tracking-widest transition-colors "
          >
            <span>Next / Project</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </article>
    </main>
  );
}
