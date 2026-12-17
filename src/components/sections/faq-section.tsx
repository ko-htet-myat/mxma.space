import { Link } from "@tanstack/react-router";
import SplitText from "#/components/SplitText";

export default function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative bg-gray-50 text-black/90">
      <div aria-hidden="true" className="absolute left-0 w-full border-b border-black/10" />
      <div className="container border-x border-black/10 px-0 py-10 lg:py-14 2xl:py-20">
        <div className="space-y-3 px-4 pb-10 sm:px-6">
          <h2 id="faq-heading">
            <SplitText
              data-cursor-hover
              text="Working with me"
              tag="span"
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
          </h2>
          <p className="text-base font-light leading-relaxed text-black/60 md:text-lg">
            A few answers about my work, the projects I build, and how to get in touch.
          </p>
        </div>
        <dl className="grid grid-cols-1 border-t border-black/10 lg:grid-cols-2">
          <div className="border-b border-black/10 px-4 py-6 transition-colors duration-300 hover:bg-black/3 sm:px-6 lg:border-r lg:py-8">
            <dt
              data-cursor-hover
              className="w-fit text-xl font-semibold tracking-tight text-black/70"
            >
              Who is Htet Myat Aung?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">
              I’m a frontend developer based in Yangon, Myanmar. I build web interfaces, dashboards,
              and content platforms with React and Next.js.
            </dd>
          </div>
          <div className="border-b border-black/10 px-4 py-6 transition-colors duration-300 hover:bg-black/3 sm:px-6 lg:py-8">
            <dt
              data-cursor-hover
              className="w-fit text-xl font-semibold tracking-tight text-black/70"
            >
              What kinds of projects do you build?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">
              My selected work includes an artisan e-commerce platform, insurance management
              interfaces, a clinic CMS, portfolio websites, and a customer care dashboard.{" "}
              <Link to="/projects" className="underline underline-offset-4">
                Explore my projects and their technology stacks.
              </Link>
            </dd>
          </div>
          <div className="border-b border-black/10 px-4 py-6 transition-colors duration-300 hover:bg-black/3 sm:px-6 lg:border-r lg:py-8">
            <dt
              data-cursor-hover
              className="w-fit text-xl font-semibold tracking-tight text-black/70"
            >
              What web development services do you provide?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">
              I provide frontend development and interface design, including responsive layouts, API
              integration, technical SEO, and ongoing website maintenance.
            </dd>
          </div>
          <div className="border-b border-black/10 px-4 py-6 transition-colors duration-300 hover:bg-black/3 sm:px-6 lg:py-8">
            <dt
              data-cursor-hover
              className="w-fit text-xl font-semibold tracking-tight text-black/70"
            >
              How can I discuss a project with you?
            </dt>
            <dd className="mt-3 text-sm leading-relaxed text-black/60 md:text-base">
              Email{" "}
              <a
                href="mailto:htetmyataung232002@gmail.com"
                className="break-all underline underline-offset-4"
              >
                htetmyataung232002@gmail.com
              </a>{" "}
              to discuss your project, requirements, and timeline.
            </dd>
          </div>
        </dl>
      </div>
      <div aria-hidden="true" className="absolute left-0 w-full border-b border-black/10" />
    </section>
  );
}
