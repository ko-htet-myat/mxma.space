import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Button } from "../ui/button";
import MagneticText from "../animations/magnetic-text";
import { SparklesText } from "../ui/sparkles-text";
import Crosshair from "#/components/Crosshair";
import { useRef } from "react";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  return (
    <section ref={containerRef} id="home" className=" w-full bg-gray-50 relative">
      <div className=" z-10 container min-h-[calc(100vh-80px)] text-black/90 flex flex-col border-x border-black/10">
        <div className=" grow grid place-items-center ">
          <div className="space-y-5 text-center">
            <p className=" target w-fit mx-auto"> 👋 Hi, I'm Htet Myat Aung</p>
            <div className=" left-0 w-full absolute border-b border-black/10"></div>
            <h2 className=" uppercase text-5xl md:text-4xl lg:text-5xl  xl:text-7xl font-extrabold pt-5">
              <SparklesText className="target" data-cursor-hover>
                Frontend
              </SparklesText>{" "}
              <MagneticText className=" text-black/60 text-start" cursorText="Engineer">
                Developer
              </MagneticText>
            </h2>
            <h2 className=" text-black/60 md:hidden uppercase text-5xl md:text-4xl lg:text-5xl xl:text-7xl text-center font-extrabold">
              Developer
            </h2>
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
                size={"lg"}
                variant={"outline"}
                className={" target py-6 border-b-0 backdrop-blur-md bg-white hover:bg-white"}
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
    </section>
  );
}
