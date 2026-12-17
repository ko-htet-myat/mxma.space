import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Img from "#/assets/service.webp";
import SplitText from "#/components/SplitText";

const items = [
  {
    value: "plans",
    trigger: "Responsive Design",
    content:
      "Flawless layouts that automatically adapt to any screen size—from mobile phones to desktop monitors—ensuring an optimal user experience everywhere.",
  },
  {
    value: "billing",
    trigger: "Clean Code",
    content:
      "Well-structured, optimized, and maintainable code built for fast load speeds, security, and effortless future upgrades.",
  },
  {
    value: "seo",
    trigger: "SEO Optimization",
    content:
      "Technical SEO foundations including descriptive page metadata, canonical URLs, sitemaps, and structured data to help search engines discover and understand your website.",
  },
  {
    value: "setting",
    trigger: "Maintenance",
    content:
      "Reliable ongoing support, security monitoring, and updates to keep your website fast, safe, and running smoothly long after launch.",
  },
  {
    value: "ai",
    trigger: "Agentic Coding",
    content:
      "Next-generation software development leveraging autonomous AI agents to generate, refactor, test, and debug code—dramatically accelerating build times while maintaining high code quality.",
  },
];

export default function ServiceSection() {
  return (
    <section id="services" className=" py-10 lg:py-14 2xl:py-20 text-white/90 bg-black/90 relative">
      <div className=" left-0 w-full absolute border-b border-white/10"></div>
      <div className="container border-x border-b border-white/10">
        <div className=" py-7 space-y-3">
          <SplitText
            data-cursor-hover
            text="SERVICES I AM PROVIDING"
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
          <p className=" text-base font-light text-white/60 leading-tight">
            Providing end-to-end web development and interface design. Committed to delivering
            pixel-perfect, high-performance applications tailored to your business goals.
          </p>
        </div>
        <div className=" left-0 w-full absolute border-b border-white/10"></div>
        <div className="flex flex-col lg:flex-row gap-5">
          <Accordion defaultValue={["plans"]} className={" lg:border-r border-white/10"}>
            {items.map((item, _id) => (
              <AccordionItem
                key={item.value + _id}
                value={item.value}
                className={" border-white/10 text-white/90"}
              >
                <AccordionTrigger className={" text-base"}>{item.trigger}</AccordionTrigger>
                <AccordionContent
                  className={" text-base lg:text-lg font-light text-white/60 leading-tight pb-5"}
                >
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className=" lg:size-100 pt-5 border-x border-white/10">
            <div className=" lg:hidden left-0 w-full absolute border-b border-white/10"></div>
            <img
              src={Img}
              alt="services"
              width={1200}
              height={1128}
              loading="lazy"
              decoding="async"
              className="mb-5 h-auto grayscale"
            />
            <div className=" w-full border-b border-white/10"></div>
            <div className=" py-5">
              <p className=" text-6xl font-extrabold text-center text-white/50">O1</p>
            </div>
          </div>
        </div>
      </div>
      <div className=" left-0 w-full absolute border-b border-white/10"></div>
    </section>
  );
}
