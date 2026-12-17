import { lazy, Suspense, useRef, useState } from "react";
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import Menu11Icon from "@hugeicons/core-free-icons/Menu11Icon";
import { HugeiconsIcon } from "@hugeicons/react";

const MobileMenuPanel = lazy(() => import("./mobile-menu-panel"));

export default function MobileMenu() {
  const [open, setOpen] = useState<boolean | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open === true}
        aria-controls={open ? "mobile-navigation-panel" : undefined}
        aria-haspopup="dialog"
        onClick={() => setOpen((current) => !current)}
        className="inline-flex size-9 items-center justify-center border border-transparent text-black/90 transition-colors outline-none hover:bg-black/5 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 aria-expanded:bg-muted aria-expanded:text-foreground"
      >
        <HugeiconsIcon
          icon={open ? Cancel01Icon : Menu11Icon}
          size={22}
          className="pointer-events-none size-4 shrink-0"
        />
      </button>
      {open !== null && (
        <Suspense fallback={null}>
          <MobileMenuPanel open={open} setOpen={setOpen} triggerRef={triggerRef} />
        </Suspense>
      )}
    </div>
  );
}
