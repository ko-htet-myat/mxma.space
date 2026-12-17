import { useState, useEffect, useRef } from "react";
import ArrowUp from "@hugeicons/core-free-icons/ArrowUp01Icon";
import { HugeiconsIcon } from "@hugeicons/react";
import { useLenis } from "lenis/react";
import { reducedMotionQuery, useMediaQuery } from "#/lib/use-media-query";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();
  const reduceMotion = useMediaQuery(reducedMotionQuery);

  useEffect(() => {
    const root = document.documentElement;
    const button = buttonRef.current;
    let frame: number | undefined;
    let dimensionsDirty = true;
    let distance = 0;

    const update = () => {
      frame = undefined;
      if (dimensionsDirty) {
        distance = root.scrollHeight - root.clientHeight;
        dimensionsDirty = false;
      }
      const scrollY = window.scrollY;
      const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      button?.style.setProperty("--page-scroll-progress", String(progress));
      setIsVisible(scrollY > 300);
    };

    const scheduleUpdate = () => {
      frame ??= requestAnimationFrame(update);
    };

    const invalidateDimensions = () => {
      dimensionsDirty = true;
      scheduleUpdate();
    };

    scheduleUpdate();
    const observer = new ResizeObserver(invalidateDimensions);
    observer.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", invalidateDimensions);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", invalidateDimensions);
      if (frame !== undefined) cancelAnimationFrame(frame);
      button?.style.removeProperty("--page-scroll-progress");
    };
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduceMotion });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      inert={!isVisible}
      data-visible={isVisible}
      onClick={scrollToTop}
      className="invisible fixed right-6 bottom-6 z-40 flex size-12 translate-y-5 scale-50 items-center justify-center rounded-full bg-zinc-900 text-zinc-50 opacity-0 shadow-lg transition-[opacity,scale,translate,visibility,background-color] duration-200 hover:bg-zinc-800 data-[visible=true]:visible data-[visible=true]:translate-y-0 data-[visible=true]:scale-100 data-[visible=true]:opacity-100 motion-reduce:transition-none dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
      aria-label="Scroll to top"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full -rotate-90"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="24" cy="24" r="22" className="opacity-20" />
        <circle
          cx="24"
          cy="24"
          r="22"
          pathLength="1"
          strokeLinecap="round"
          style={{ strokeDasharray: "var(--page-scroll-progress, 0) 1" }}
        />
      </svg>
      <HugeiconsIcon icon={ArrowUp} size={20} />
    </button>
  );
}
