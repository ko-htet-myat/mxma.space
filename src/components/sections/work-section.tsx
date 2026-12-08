import { WORK_DATA } from "#/data/works";
import SplitText from "#/components/SplitText";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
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
          {WORK_DATA.slice(0, 4).map((data) => (
            <Link
              key={data.slug}
              to="/projects/$proId"
              params={{ proId: data.slug }}
              className=" py-7 border-x border-b lg:border-b-0 border-black/10"
            >
              <Card
                data-cursor-hover
                className="relative mx-auto w-full max-w-sm pt-0 shadow-none right-0 border-0 cursor-pointer"
              >
                <div className="group relative aspect-video w-full overflow-hidden">
                  <img
                    src={data.img}
                    alt="Event cover"
                    className="h-full w-full object-cover grayscale transition-transform duration-500 group-hover:scale-110 dark:brightness-40"
                  />
                  <div className="pointer-events-none absolute inset-0 z-10" />
                </div>
                <CardHeader>
                  {/* <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction> */}
                  <CardTitle className=" line-clamp-2 uppercase text-xl 2xl:text-2xl font-extralight ">
                    {data.title}
                  </CardTitle>
                </CardHeader>
                {/* <CardFooter>
                <Button
                  className={
                    " font-extralight bg-black/80 hover:bg-black/90 transition-all duration-300 text-white/90 uppercase w-full text-base border border-black/10 px-7 py-2"
                  }
                >
                  Explore More
                </Button>
              </CardFooter> */}
              </Card>
            </Link>
          ))}
        </div>
        <div className="flex justify-end border-t border-black/10 py-8">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-5 border border-black/20 px-6 py-3 text-sm uppercase tracking-widest transition-colors"
          >
            View all projects{" "}
            <span className="transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </Link>
        </div>
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
      </div>
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
    </section>
  );
}
