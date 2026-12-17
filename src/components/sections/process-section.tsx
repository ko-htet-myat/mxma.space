import SplitText from "#/components/SplitText";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the problem, the people using the product, and what success looks like.",
    outcome: "Goals & scope",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Turn requirements into a clear roadmap, priorities, and a practical technical approach.",
    outcome: "Project roadmap",
  },
  {
    number: "03",
    title: "Design",
    description: "Shape intuitive flows and responsive interfaces before writing production code.",
    outcome: "UI & prototypes",
  },
  {
    number: "04",
    title: "Develop",
    description: "Build the product in focused iterations with clean, maintainable components.",
    outcome: "Working product",
  },
  {
    number: "05",
    title: "Test",
    description: "Check functionality, accessibility, and performance across devices and browsers.",
    outcome: "Quality checks",
  },
  {
    number: "06",
    title: "Launch & improve",
    description: "Release with confidence, gather feedback, and keep refining what matters.",
    outcome: "Ongoing growth",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white/10 text-black/90 relative"
    >
      <div className="container py-10 lg:py-14 2xl:py-20 border-x border-black/10 px-0">
        <div className=" left-0 w-full absolute border-b border-black/10"></div>
        <div className=" px-4 py-10 sm:px-6 lg:gap-12">
          <div className="space-y-4">
            <p
              id="process-heading"
              className=" text-xs font-semibold uppercase tracking-[0.2em] text-black/50"
            >
              My approach / SDLC
            </p>
            <SplitText
              data-cursor-hover
              text=" From idea to impact."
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
          <p className=" text-base font-light leading-relaxed text-black/60 md:text-lg mt-1">
            A simple, repeatable process that keeps every decision focused on the people using the
            product and the goals behind it.
          </p>
        </div>

        <ol className="border-t border-black/10 grid grid-cols-1 lg:grid-cols-2">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className={`border-b border-black/10 px-4 py-6 transition-colors duration-300 hover:bg-black/3 sm:px-6 lg:py-8 ${
                index % 2 === 0 ? "lg:border-r" : ""
              }`}
            >
              <span className="text-sm font-medium tabular-nums text-black/40">
                {step.number} / 06
              </span>
              <h3
                data-cursor-hover
                className=" w-fit text-xl font-semibold tracking-tight text-black/70"
              >
                {step.title}
              </h3>
              <p className=" text-sm leading-relaxed text-black/60 md:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
