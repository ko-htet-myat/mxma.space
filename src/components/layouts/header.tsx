import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { SectionLink } from "./section-link";
import MobileMenu from "./mobile-menu";
import { ScrollProgress } from "../ui/scroll-progress";

const menus = [
  { title: "Home", section: "home" },
  { title: "About Me", section: "about" },
  { title: "Works", section: "projects" },
  { title: "Services", section: "services" },
];

export default function Header() {
  return (
    <nav className="sticky top-0 z-[60] h-[var(--mobile-nav-height)] border-black/10 bg-gray-50 text-gray-500 lg:h-[var(--desktop-nav-height)]">
      <div className=" hidden lg:block left-0 w-full absolute border-b border-black/10"></div>
      <div className=" container flex h-full items-center justify-between border-x border-black/10">
        <h3 className=" text-black/90 font-bold text-lg lg:text-xl">
          <SectionLink section="home" aria-label="Home">
            P.
          </SectionLink>
        </h3>
        <NavigationMenu.Root className={" hidden lg:block"}>
          <NavigationMenu.List className="relative flex gap-5 border-y border-black/10">
            {menus.map((data) => (
              <NavigationMenu.Item
                key={data.title}
                className={
                  " hover:text-black/90 py-3 px-5 border-x border-black/10 font-light uppercase"
                }
              >
                <SectionLink section={data.section}>{data.title}</SectionLink>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>
        <MobileMenu />
      </div>
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
      <ScrollProgress className="top-0 z-50" />
    </nav>
  );
}
