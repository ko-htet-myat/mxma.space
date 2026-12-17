import { useEffect, useRef, useState } from "react";
import {
  cancelFrame,
  frame,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  wrap,
} from "motion/react";
import { GatewayOverhead } from "../ui/gateway-svg-illustration";
import { HugeiconsIcon } from "@hugeicons/react";
import CodeXmlIcon from "@hugeicons/core-free-icons/CodeXmlIcon";
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon";
import VisualStudioCodeIcon from "@hugeicons/core-free-icons/VisualStudioCodeIcon";
import SplitText from "#/components/SplitText";
import { reducedMotionQuery, useMediaQuery } from "#/lib/use-media-query";

interface RowProps {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}

function MarqueeRow({ items, direction = "left", speed = 40 }: RowProps) {
  const [isRowHovered, setIsRowHovered] = useState(false);
  const [sequenceWidth, setSequenceWidth] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef);
  const baseX = useMotionValue(0);

  const x = useTransform(baseX, (v) =>
    sequenceWidth === 0 ? "0px" : `${wrap(-sequenceWidth, 0, v)}px`,
  );

  useEffect(() => {
    const sequence = sequenceRef.current;
    if (!sequence) return;

    const measureWidth = () => {
      setSequenceWidth(sequence.getBoundingClientRect().width);
    };

    measureWidth();
    const observer = new ResizeObserver(measureWidth);
    observer.observe(sequence);

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (!inView || isRowHovered) return;

    const velocity = (direction === "left" ? -1 : 1) * speed;
    const advance = ({ delta }: { delta: number }) => {
      baseX.set(baseX.get() + velocity * (delta / 1000));
    };
    frame.update(advance, true);
    return () => cancelFrame(advance);
  }, [baseX, direction, inView, isRowHovered, speed]);

  return (
    <div
      ref={rowRef}
      aria-hidden="true"
      className="flex overflow-hidden whitespace-nowrap select-none py-7 motion-reduce:hidden"
      onMouseEnter={() => setIsRowHovered(true)}
      onMouseLeave={() => setIsRowHovered(false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {Array.from({ length: 4 }, (_, copyIndex) => (
          <div
            className="flex shrink-0 gap-10 pr-10"
            key={copyIndex}
            ref={copyIndex === 0 ? sequenceRef : undefined}
          >
            {items.map((text) => (
              <div
                data-cursor-hover
                key={text}
                className="group relative inline-block cursor-pointer text-5xl md:text-6xl lg:text-7xl font-extrabold uppercase tracking-tight"
              >
                <span className="lg:hidden text-black/60">{text}</span>
                {/* Base Outlined Text */}
                <span
                  className=" hidden lg:inline transition-opacity duration-300 text-black/30 opacity-50"
                  style={{
                    WebkitTextStroke: "1px currentColor",
                  }}
                >
                  {text}
                </span>

                {/* Hover Filled Overlay (wipes from left to right) */}
                <span className="absolute inset-0 overflow-hidden w-0 group-hover:w-full transition-all duration-500 ease-out text-current">
                  {text}
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next JS",
  "Tanstack",
  "Redux",
  "Zustand",
  "Node JS",
  "Express",
  "PostgreSQL",
  "Bootstrap",
  "Tailwind CSS",
  "Shadcn UI",
  "Figma",
];

export default function SkillSection() {
  const reduceMotion = useMediaQuery(reducedMotionQuery);

  return (
    <div className="w-full overflow-hidden text-black/70 dark:text-white">
      <div className="container flex justify-center py-10 lg:py-14 2xl:py-20 border-x border-black/10">
        <SplitText
          data-cursor-hover
          text=" Here are some of the technologies I work with."
          tag="h3"
          className="uppercase text-xl sm:text-2xl md:text-3xl font-extrabold text-black/90"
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
      </div>
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
      <ul
        role="list"
        className="sr-only motion-reduce:not-sr-only motion-reduce:container motion-reduce:flex motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-3 motion-reduce:py-7"
      >
        {skills.map((skill) => (
          <li key={skill} className="text-xl font-extrabold uppercase sm:text-2xl">
            {skill}
          </li>
        ))}
      </ul>
      {!reduceMotion && <MarqueeRow items={skills} speed={90} />}
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
      <GatewayOverhead
        showBackgroundGrid
        className=" mx-auto"
        iconColor="#00000033"
        leftLineColor="#00000033"
        rightLineColor="#00000033"
        centerLineColor="#00000033"
        borderColor="#0000004D"
        leftIcon={
          <g transform="translate(41 25)">
            <HugeiconsIcon icon={CodeXmlIcon} size={16} color="#171717" />
          </g>
        }
        centerIcon={
          <g transform="translate(125 25)">
            <HugeiconsIcon icon={GithubIcon} size={14} color="#171717" />
          </g>
        }
        rightIcon={
          <g transform="translate(209 25)">
            <HugeiconsIcon icon={VisualStudioCodeIcon} size={14} color="#171717" />
          </g>
        }
        width={300}
        height={150}
      />
    </div>
  );
}
