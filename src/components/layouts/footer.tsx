import Github from "@hugeicons/core-free-icons/GithubIcon";
import Linkedin from "@hugeicons/core-free-icons/Linkedin01Icon";
import Mail from "@hugeicons/core-free-icons/Mail01Icon";
import ArrowUpRight from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Send from "@hugeicons/core-free-icons/MailSend01Icon";
import MessageCircle from "@hugeicons/core-free-icons/BubbleChatIcon";
import Phone from "@hugeicons/core-free-icons/SmartPhone01Icon";
import { HugeiconsIcon } from "@hugeicons/react";
import { SectionLink } from "./section-link";
import { navigationLinks } from "./navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const email = "htetmyataung232002@gmail.com";

  const socials = [
    {
      name: "GitHub",
      icon: Github,
      href: "https://github.com/ko-htet-myat",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      href: "https://linkedin.com/in/htet-myat-aung-hma",
    },
    {
      name: "Telegram",
      icon: Send,
      href: "",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      href: "",
    },
    {
      name: "Call",
      icon: Phone,
      href: `tel:${"+959770106619"}`,
    },
    {
      name: "Email",
      icon: Mail,
      href: `mailto:${"htetmyataung232002@gmail.com"}`,
    },
  ];

  return (
    <footer id="contact" className="bg-black/90 text-white/90 relative">
      <div className=" left-0 w-full absolute border-b border-white/10"></div>
      <div className=" container py-16 border-x border-white/10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-8 mb-12 md:mb-14">
          <div className="col-span-2">
            <h3
              data-cursor-hover
              className=" w-fit text-3xl md:text-4xl font-bold text-zinc-50 tracking-tighter mb-6 uppercase"
            >
              Let&apos;s build something <br />
              <span className="text-white/70">extraordinary</span>
            </h3>
            <p className="max-w-sm text-base text-white/60 leading-relaxed mb-8">
              I&apos;m always open to discussing product design work or partnership opportunities.
            </p>
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 text-zinc-50 font-medium hover:text-violet-300 transition-colors group"
            >
              {email}
              <HugeiconsIcon
                icon={ArrowUpRight}
                className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          <div>
            <h4 className="text-zinc-50 font-semibold mb-6 uppercase tracking-wider text-sm">
              Navigation
            </h4>
            <ul className="flex flex-col gap-4">
              {navigationLinks
                .filter((link) => link.section !== "contact")
                .map((link) => (
                  <li key={link.section}>
                    <SectionLink
                      section={link.section}
                      className="hover:text-zinc-50 transition-colors text-sm"
                    >
                      {link.title}
                    </SectionLink>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-50 font-semibold mb-6 uppercase tracking-wider text-sm">
              Socials
            </h4>
            <ul className="flex flex-col gap-4">
              {socials
                .filter(
                  (social) =>
                    social.href &&
                    !social.href.includes("yourusername") &&
                    !social.href.includes("yourphonenumber"),
                )
                .map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      className="flex items-center gap-2 hover:text-zinc-50 transition-colors text-sm group"
                    >
                      <HugeiconsIcon
                        icon={social.icon}
                        className="w-4 h-4 transition-transform group-hover:scale-110"
                      />
                      {social.name}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>
        <div className=" left-0 w-full absolute border-b border-white/10"></div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-zinc-800/50 text-xs">
          <p>&copy; {currentYear} Htet Myat Aung. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-4 md:mt-0">
            <span>Made with</span>
            <span className="text-zinc-50 font-medium">by me</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
