import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor({
  startingPosition,
}: {
  startingPosition: { x: number; y: number };
}) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.registerPlugin(useGSAP);
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // 1. Center both elements on the pointer coordinates
    gsap.set([dot, ring], { ...startingPosition, xPercent: -50, yPercent: -50 });

    // 2. Create optimized quickTo setters for X and Y
    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });

    const xRing = gsap.quickTo(ring, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const yRing = gsap.quickTo(ring, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    // 3. Track mouse movement
    const handleMouseMove = (e: MouseEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    // 4. Scale effect on interactive elements
    const updateHover = (target: EventTarget | null) => {
      const isInteractive =
        target instanceof Element && target.closest("a, button, [data-cursor-hover]");

      gsap.to(ring, {
        scale: isInteractive ? 2 : 1,
        backgroundColor: isInteractive ? "rgba(255, 255, 255, 0.15)" : "transparent",
        duration: 0.25,
        ease: "power2.out",
      });
      gsap.to(dot, {
        scale: isInteractive ? 0 : 1,
        duration: 0.2,
      });
    };
    const handleMouseOver = (event: MouseEvent) => updateHover(event.target);

    updateHover(document.elementFromPoint(startingPosition.x, startingPosition.y));
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  });

  return (
    // Hidden on touch/mobile screens via `hidden lg:block`
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden lg:block">
      {/* Inner Snappy Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-orange-600 mix-blend-difference"
      />
      {/* Outer Lagging Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-orange-600 mix-blend-difference"
      />
    </div>
  );
}
