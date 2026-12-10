import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";
import { reducedMotionQuery, useMediaQuery } from "#/lib/use-media-query";

type SmoothScrollProps = {
  children: ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  const reduceMotion = useMediaQuery(reducedMotionQuery);

  return (
    <ReactLenis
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
