import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { useSectionNavigation } from "@/lib/use-section-navigation";
import MobileMenu from "./mobile-menu";
import { ScrollProgress } from "../ui/scroll-progress";

const menus = [
  { title: "Home", link: "/#home" },
  { title: "About Me", link: "/#about" },
  { title: "Works", link: "/#projects" },
  { title: "Services", link: "/#services" },
];

export default function Header() {
  const navigateToSection = useSectionNavigation();

  return (
    <nav className="sticky top-0 z-[60] h-[var(--mobile-nav-height)] border-black/10 bg-gray-50 text-gray-500 lg:h-[var(--desktop-nav-height)]">
      <div className=" hidden lg:block left-0 w-full absolute border-b border-black/10"></div>
      <div className=" container flex h-full items-center justify-between border-x border-black/10">
        <h3 className=" text-black/90 font-bold text-lg lg:text-xl">
          <a href="/#home" onClick={(event) => navigateToSection(event, "/#home")}>
            P.
          </a>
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
                <a href={data.link} onClick={(event) => navigateToSection(event, data.link)}>
                  {data.title}
                </a>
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
