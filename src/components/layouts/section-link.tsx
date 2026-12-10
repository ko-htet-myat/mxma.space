import { Link } from "@tanstack/react-router";
import { useLenis } from "lenis/react";
import type { ComponentPropsWithoutRef } from "react";
import { reducedMotionQuery } from "#/lib/use-media-query";

type SectionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & {
  section: string;
  onNavigate?: () => void;
};

export function SectionLink({ section, onNavigate, ...props }: SectionLinkProps) {
  const lenis = useLenis();

  return (
    <Link
      {...props}
      to="/"
      hash={section}
      activeOptions={{ exact: true, includeHash: true }}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        onNavigate?.();

        // The router skips scrolling when the URL is already current.
        if (event.currentTarget.href === window.location.href) {
          event.preventDefault();
          const target = document.getElementById(section);
          if (!target) return;

          const reduceMotion = window.matchMedia(reducedMotionQuery).matches;
          if (lenis) {
            lenis.scrollTo(target, { immediate: reduceMotion });
          } else {
            target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
          }
        }
      }}
    />
  );
}
