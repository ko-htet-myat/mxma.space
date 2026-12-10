import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "#/lib/use-media-query";

const CustomCursor = lazy(() => import("./custom-cursor"));
const customCursorQuery =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function CursorOnMouseMove() {
  const position = useRef({ x: 0, y: 0 });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const start = (event: MouseEvent) => {
      position.current = { x: event.clientX, y: event.clientY };
      setStarted(true);
    };
    window.addEventListener("mousemove", start, { once: true, passive: true });
    return () => window.removeEventListener("mousemove", start);
  }, []);

  return started ? (
    <Suspense fallback={null}>
      <CustomCursor startingPosition={position.current} />
    </Suspense>
  ) : null;
}

export function PointerCursor() {
  return useMediaQuery(customCursorQuery) ? <CursorOnMouseMove /> : null;
}
