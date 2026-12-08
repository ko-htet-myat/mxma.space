import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { WORK_DATA } from "#/data/works";

export const Route = createFileRoute("/projects/$proId")({
  loader: ({ params }) => {
    const project = WORK_DATA.find((item) => item.slug === params.proId);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? "Project"} | Htet Myat Aung` }, { name: "description", content: loaderData?.content ?? "Project by Htet Myat Aung" }] }),
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const index = WORK_DATA.findIndex((item) => item.slug === project.slug);
  const next = WORK_DATA[(index + 1) % WORK_DATA.length];

  return (
    <main className="bg-gray-50 text-black/90">
      <article className="container border-x border-black/10">
        <nav aria-label="Breadcrumb" className="border-b border-black/10 py-6 text-xs uppercase tracking-[0.2em] text-black/50"><Link to="/" className="hover:text-black">Home</Link><span className="mx-2">/</span><Link to="/projects" className="hover:text-black">Projects</Link><span className="mx-2">/</span><span className="text-black/80">{project.category}</span></nav>
        <header className="border-b border-black/10 py-14 md:py-24"><div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-black/50"><span>Project {String(index + 1).padStart(2, "0")} / {String(WORK_DATA.length).padStart(2, "0")}</span><span>{project.category}</span></div><h1 className="max-w-5xl text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl">{project.title}<span className="text-black/25">.</span></h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-black/60 md:text-xl">{project.content}</p></header>
        <div className="border-b border-black/10 py-6 text-xs uppercase tracking-[0.2em] text-black/50">Project preview <span className="float-right">↘</span></div>
        <div className="border-b border-black/10 py-8 md:py-12"><img src={project.img} alt={`${project.title} interface preview`} className="w-full bg-neutral-200 object-cover" /></div>
        <div className="grid border-b border-black/10 py-12 md:grid-cols-[1fr_2fr] md:py-20"><h2 className="mb-5 text-xs uppercase tracking-[0.2em] text-black/50">Overview / 01</h2><p className="max-w-2xl text-2xl font-light leading-snug md:text-4xl">{project.content}</p></div>
        <div className="grid gap-6 py-10 sm:grid-cols-2 md:py-14"><Link to="/projects" className="group flex items-center justify-between border border-black/10 p-6 text-sm uppercase tracking-widest transition-colors hover:bg-black hover:text-white"><span>← All projects</span><span className="transition-transform group-hover:-translate-x-1">↗</span></Link><Link to="/projects/$proId" params={{ proId: next.slug }} className="group flex items-center justify-between border border-black/10 p-6 text-sm uppercase tracking-widest transition-colors hover:bg-black hover:text-white"><span>Next / {next.title}</span><span className="transition-transform group-hover:translate-x-1">→</span></Link></div>
      </article>
    </main>
  );
}
