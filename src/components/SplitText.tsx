"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { SplitTextProps } from "./animations/split-text-animation";

export type { SplitTextEffect, SplitTextProps } from "./animations/split-text-animation";

const AnimatedText = lazy(() => import("./animations/split-text-animation"));

export default function SplitText(props: SplitTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      props.onLetterAnimationComplete?.();
      return;
    }
    if (props.trigger === "load") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [props.trigger, props.onLetterAnimationComplete]);

  const Tag = props.tag ?? "p";
  const clip =
    (props.hoverEffect ?? "none") === "none" &&
    (props.from !== undefined ||
      props.to !== undefined ||
      (props.effect ?? "rise") === "rise" ||
      props.effect === "fade");
  const text = (
    <Tag
      ref={ref}
      className={`split-parent inline-block whitespace-normal ${clip ? "overflow-hidden" : "overflow-visible"} ${props.trigger === "click" ? "cursor-pointer" : ""} ${props.className ?? ""}`}
      style={{ textAlign: props.textAlign ?? "center", wordWrap: "break-word", color: props.color }}
    >
      {props.text}
    </Tag>
  );

  return ready ? (
    <Suspense fallback={text}>
      <AnimatedText {...props} />
    </Suspense>
  ) : (
    text
  );
}
