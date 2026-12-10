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
        <ul className="relative hidden gap-5 border-y border-black/10 lg:flex" role="list">
          {menus.map(({ section, title }) => (
            <li
              key={section}
              className="border-x border-black/10 px-5 py-3 font-light uppercase hover:text-black/90"
            >
              <SectionLink section={section}>{title}</SectionLink>
            </li>
          ))}
        </ul>
        <MobileMenu />
      </div>
      <div className=" left-0 w-full absolute border-b border-black/10"></div>
      <ScrollProgress />
    </nav>
  );
}
