import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Cancel01Icon, Menu11Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useSectionNavigation } from "@/lib/use-section-navigation";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "Projects", href: "/#projects" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Process", href: "/#process" },
  { name: "Contact", href: "/#contact" },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/ko-htet-myat" },
  { name: "LinkedIn", href: "https://linkedin.com/in/htet-myat-aung-hma" },
  { name: "Email", href: "mailto:htetmyataung232002@gmail.com" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const navigateToSection = useSectionNavigation();

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon-lg"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation-panel"
        onClick={() => setOpen((current) => !current)}
        className="text-black/90 hover:bg-black/5"
      >
        <HugeiconsIcon icon={open ? Cancel01Icon : Menu11Icon} size={22} />
      </Button>
      <Sheet open={open} onOpenChange={setOpen} modal={false} disablePointerDismissal>
        <SheetContent
          id="mobile-navigation-panel"
          side="top"
          showCloseButton={false}
          className="mobile-menu-panel w-full overflow-y-auto overscroll-contain border-0 bg-white/95 text-black/90 shadow-none data-[side=top]:top-[var(--mobile-nav-height)] data-[side=top]:h-[calc(100dvh-var(--mobile-nav-height))]"
        >
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate to a section of the portfolio.
          </SheetDescription>

          <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-10">
            <nav aria-label="Mobile navigation" className="flex-1 py-8 sm:py-12">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-black/45">
                Explore
              </p>
              <ul>
                {navLinks.map((link, index) => (
                  <li
                    key={link.name}
                    className="mobile-menu-item border-b border-black/15"
                    style={{ animationDelay: `${index * 45}ms` }}
                  >
                    <a
                      href={link.href}
                      onClick={(event) => navigateToSection(event, link.href, () => setOpen(false))}
                      className="group flex min-h-16 items-center gap-5 py-2 text-2xl uppercase leading-none tracking-tight transition-colors hover:text-black/55 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black/70"
                    >
                      <span className="w-5 self-center text-xs font-medium tracking-normal text-black/40">
                        0{index + 1}
                      </span>
                      {link.name}
                      <span
                        aria-hidden="true"
                        className="ml-auto text-xl font-normal text-black/35 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-black/15 pt-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-black/45">
                Elsewhere
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-sm font-medium underline-offset-4 hover:underline focus-visible:underline"
                    onClick={() => setOpen(false)}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
