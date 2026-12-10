import { WORK_DATA } from "#/data/works";
import SplitText from "#/components/SplitText";
import { ProjectCard } from "#/components/project-card";
import { Link } from "@tanstack/react-router";

export default function WorkSection() {
  return (
    <section id="projects" className=" relative  text-black/90 bg-gray-50">
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
      <div className="container py-10 lg:py-14 2xl:py-20 border-x border-black/10">
        <div className=" pb-10">
          <SplitText
            data-cursor-hover
            text="Selected Works"
            tag="h2"
            className="w-fit uppercase text-xl sm:text-2xl md:text-3xl font-extrabold"
            effect="rise"
            splitType="chars"
            delay={30}
            duration={1.25}
            staggerFrom="start"
            trigger="view"
            hoverEffect="lift"
            loop={false}
            loopDelay={1.5}
            mask={false}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="initial"
          />
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-7">
          {WORK_DATA.slice(0, 4).map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className=" py-7 border-x border-b lg:border-b-0 border-black/10"
            />
          ))}
        </div>
        <div className="flex justify-end border-t border-black/10 py-8">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-5 border border-black/20 px-6 py-3 text-sm uppercase tracking-widest transition-colors"
          >
            View all projects{" "}
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </Link>
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
      </div>
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
    </section>
  );
}
