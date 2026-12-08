import { useLenis } from "lenis/react";
import { useNavigate } from "@tanstack/react-router";
import type { MouseEvent } from "react";

export function useSectionNavigation() {
  const lenis = useLenis();
  const navigate = useNavigate();

  return (event: MouseEvent<HTMLAnchorElement>, href: string, onNavigate?: () => void) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const id = href.slice(href.indexOf("#") + 1);
    onNavigate?.();
    if (window.location.pathname !== "/") {
      event.preventDefault();
      void navigate({ to: "/", hash: id });
      return;
    }

    const section = document.getElementById(id);
    if (!section) return;

    event.preventDefault();
    event.stopPropagation();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", href);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) {
      lenis.scrollTo(section, { immediate: reducedMotion });
    } else {
      section.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
    }
  };
}
