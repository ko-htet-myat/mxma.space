import MagneticText from "../animations/magnetic-text";
import SplitText from "#/components/SplitText";
import ElectricBorder from "#/components/ElectricBorder";
import gift112 from "#/assets/cool/gift-box-112.webp";
import gift224 from "#/assets/cool/gift-box-224.webp";
import cvUrl from "#/assets/cv/cv.pdf?url";

export default function AboutSection() {
  return (
    <section id="about" className="relative  text-gray-50 bg-black/90">
      <div className="container py-10 lg:py-14 2xl:py-20 border border-white/10 space-y-3">
        <div className=" flex justify-between pb-5">
          <SplitText
            data-cursor-hover
            text=" About @ Me"
            tag="h2"
            className=" w-fit uppercase text-xl sm:text-2xl md:text-3xl font-extrabold"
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
          />
          <div className=" flex items-center gap-3">
            <div className=" w-10 border-b border-white/30 rounded"></div>
            <h3 className=" uppercase">
              <span className=" md:hidden">Since 2021</span>
              <MagneticText cursorText="Still 2026">Since 2021</MagneticText>
            </h3>
          </div>
        </div>
        <div className=" left-0 w-full absolute border-b border-white/10"></div>
        <div className=" py-5">
          <div className="space-y-7 mb-7">
            <SplitText
              data-cursor-hover
              text="I am a Frontend Developer obsessed with transforming complex
              requirements into smooth, intuitive, and high-performance digital
              products."
              className="text-2xl lg:text-4xl font-extralight leading-tight"
              effect="rise"
              splitType="chars"
              delay={0}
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
            <p className=" text-lg md:text-2xl font-extralight text-white/60">
              I&apos;m Htet Myat Aung, a frontend developer based in Yangon, Myanmar. Over the past
              4+ years, I have architected and shipped enterprise-grade interfaces, dynamic
              dashboards, and bespoke platforms. I bridge the gap between Figma design intuition and
              production-ready engineering, using modern React/Next.js architectures and agentic AI
              development pipelines to deliver quality at speed.
            </p>

            <div>
              <div className=" left-0 w-full absolute border-b border-white/10"></div>
              <ElectricBorder
                color="#ffffff99"
                speed={1}
                chaos={0.5}
                spread={0.6}
                strands={2}
                thickness={0.5}
                borderRadius={0}
                className="w-fit"
                glow={0}
              >
                <a
                  href={cvUrl}
                  download="htet-myat-aung-cv.pdf"
                  className={
                    " inline-block uppercase px-7 py-3 text-base text-white/60 hover:text-white/90  border-x border-white/10 active:translate-0.5 transition-all duration-500"
                  }
                >
                  Download CV
                </a>
              </ElectricBorder>

              <div className="container relative">
                <img
                  src={gift112}
                  srcSet={`${gift112} 112w, ${gift224} 224w`}
                  sizes="(min-width: 1024px) 112px, 64px"
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  alt="Gift"
                  className=" absolute size-16 lg:size-28 grayscale-75 right-10 -rotate-12 -bottom-10 sm:-bottom-20"
                />
              </div>

              <div className=" left-0 w-full absolute border-b border-white/10"></div>
            </div>
          </div>
          <div className=" left-0 w-full absolute border-b border-white/10"></div>
        </div>
      </div>
    </section>
  );
}
