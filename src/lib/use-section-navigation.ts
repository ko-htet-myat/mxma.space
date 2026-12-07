import { useLenis } from "lenis/react";
import type { MouseEvent } from "react";

export function useSectionNavigation() {
  const lenis = useLenis();

  return (event: MouseEvent<HTMLAnchorElement>, href: string, onNavigate?: () => void) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const id = href.slice(href.indexOf("#") + 1);
    const section = document.getElementById(id);
    onNavigate?.();
    if (!section) {
      return;
    }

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
