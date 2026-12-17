import { HugeiconsIcon } from "@hugeicons/react";
import ArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon";
import { Button } from "../ui/button";
import MagneticText from "../animations/magnetic-text";
import { SparklesText } from "../ui/sparkles-text";
import Crosshair from "#/components/Crosshair";
import { SectionLink } from "#/components/layouts/section-link";
import { useRef } from "react";
import hat64 from "#/assets/cool/christmas-hat-64.webp";
import hat128 from "#/assets/cool/christmas-hat-128.webp";
import winter640 from "#/assets/cool/winter-640.webp";
import winter960 from "#/assets/cool/winter-960.webp";
import winter1440 from "#/assets/cool/winter-1440.webp";
import winter1920 from "#/assets/cool/winter-1920.webp";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  return (
    <section ref={containerRef} id="home" className="relative isolate w-full bg-gray-50">
      <div className="relative z-10 container min-h-[calc(100vh-80px)] text-black/90 flex flex-col border-x border-black/10">
        <div className=" grow grid place-items-center ">
          <div className="space-y-5 text-center">
            <p className=" target w-fit mx-auto"> 👋 Hi, I'm Htet Myat Aung</p>
            <div className=" left-0 w-full absolute border-b border-black/10"></div>
            <h1 className="pt-5 text-[clamp(1.75rem,11vw,3rem)] leading-none font-extrabold uppercase md:text-[clamp(2.25rem,4.7vw,4.5rem)]">
              <span className="relative inline-block">
                <SparklesText className="target" data-cursor-hover>
                  Frontend
                </SparklesText>
                <img
                  src={hat64}
                  srcSet={`${hat64} 64w, ${hat128} 128w`}
                  sizes="64px"
                  alt=""
                  width={64}
                  height={64}
                  className="pointer-events-none absolute top-[-0.33em] left-[-0.42em] size-[0.8em] -rotate-45"
                />
              </span>{" "}
              <span className="mt-5 block text-black/70 md:hidden">Developer</span>
              <MagneticText className="text-start text-black/70" cursorText="Engineer">
                Developer
              </MagneticText>
            </h1>
            <div className=" left-0 w-full absolute border-b border-black/10"></div>
            <div className=" pt-5">
              {/* <Button
                className={
                  " px-5 py-2 rounded-full border flex w-fit items-center gap-3 cursor-pointer mx-auto"
                }
                render={<Link href={"/"} />}
              >
                {" "}
                <span className=" size-8 rounded-full bg-black/90 grid place-items-center">
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    size={18}
                    className=" text-old-news"
                  />
                </span>
              </Button> */}
              <div className=" left-0 w-full absolute border-b border-black/10"></div>
              <Button
                nativeButton={false}
                size={"lg"}
                variant={"outline"}
                className={" target py-6 border-b-0 backdrop-blur-md bg-white hover:bg-white"}
                render={<SectionLink section="contact" />}
              >
                <span className=" mx-2 text-base">Contact Me</span>
                <span className={"size-8 bg-black/80 grid place-items-center"}>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={18} className=" text-gray-50" />
                </span>
              </Button>
              <div className=" left-0 w-full absolute border-b border-black/10"></div>
            </div>
          </div>
        </div>
        <div className=" space-y-2 text-center pb-5 border-x border-black/10">
          <div className=" left-0 w-full absolute border-b border-black/10"></div>
          <div className=" h-3"></div>
          <h4 className=" target w-fit mx-auto lg:text-lg font-medium">
            Based in Yangon, Myanmar.
          </h4>
          <p className="w-fit mx-auto target text-gray-700">
            I design and build clear, fast interfaces for complex web products.
          </p>
        </div>
      </div>
      {/* <Particles
        className="absolute inset-0 z-0"
        quantity={100}
        ease={80}
        color="#000000"
        refresh
      /> */}
      <Crosshair
        containerRef={containerRef}
        color="#0000001A"
        targetEffect="lock"
        targetSelector=".target"
        thickness={1}
        opacity={0.85}
        smoothing={0.35}
        showCoordinates
        lineStyle="solid"
        blendMode="normal"
        gap={0}
        fade={0}
        clickPulse
        hideCursor={false}
      />
      <img
        src={winter960}
        srcSet={`${winter640} 640w, ${winter960} 960w, ${winter1440} 1440w, ${winter1920} 1920w`}
        sizes="(min-aspect-ratio: 96/133) 100vw, calc((100vh - 80px) * 96 / 133)"
        width={1920}
        height={2660}
        fetchPriority="high"
        loading="eager"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover grayscale opacity-25 lg:opacity-10"
      />
    </section>
  );
}
