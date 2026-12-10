import { useRouter } from "@tanstack/react-router";
import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";
import { reducedMotionQuery, useMediaQuery } from "#/lib/use-media-query";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const router = useRouter();
  const lenisRef = useRef<LenisRef>(null);
  const reduceMotion = useMediaQuery(reducedMotionQuery);

  useEffect(
    () =>
      router.subscribe("onBeforeNavigate", ({ hrefChanged }) => {
        const lenis = lenisRef.current?.lenis;
        // Let the router restore scroll without an active Lenis animation moving it again.
        if (hrefChanged && lenis?.isScrolling === "smooth") {
          lenis.stop();
          lenis.start();
        }
      }),
    [router],
  );

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: !reduceMotion,
        duration: 1.2,
        smoothWheel: !reduceMotion,
      }}
    >
      {children}
    </ReactLenis>
  );
}
