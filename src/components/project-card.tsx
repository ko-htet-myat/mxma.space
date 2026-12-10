import { Link } from "@tanstack/react-router";
import type { Project } from "#/data/works";
import { Card, CardHeader, CardTitle } from "#/components/ui/card";

export function ProjectCard({
  project,
  className,
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  const { cover, slug, title } = project;

  return (
    <Link to="/projects/$proId" params={{ proId: slug }} className={className}>
      <Card
        data-cursor-hover
        className="relative right-0 mx-auto w-full max-w-sm cursor-pointer border-0 pt-0 shadow-none"
      >
        <div className="group relative aspect-video w-full overflow-hidden">
          <img
            src={cover.thumbnail}
            srcSet={`${cover.thumbnail} 384w, ${cover.medium} 768w`}
            sizes="(min-width: 1536px) 331px, (min-width: 1280px) 272px, (min-width: 1024px) 312px, (min-width: 768px) 368px, (min-width: 416px) 384px, calc(100vw - 2rem)"
            alt=""
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className="h-full w-full object-cover grayscale transition-transform duration-500 motion-safe:group-hover:scale-110 dark:brightness-40"
          />
        </div>
        <CardHeader>
          <CardTitle className="line-clamp-2 text-xl font-extralight uppercase 2xl:text-2xl">
            {title}
          </CardTitle>
        </CardHeader>
      </Card>
    </Link>
  );
}
