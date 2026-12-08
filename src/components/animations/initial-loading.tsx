import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

import Loading from "#/pages/loading";

export function InitialLoading() {
  const [visible, setVisible] = useState(true);
  const lenis = useLenis();

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 1800);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;

    lenis?.stop();
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      lenis?.start();
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, [lenis, visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-100"
      role="status"
      aria-label="Loading page"
    >
      <Loading />
    </div>
  );
}
