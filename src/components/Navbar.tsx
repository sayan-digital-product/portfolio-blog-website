import { ArrowUpRight } from "lucide-react";
import { profile } from "../content/profile";
import ResumeButton from "./ResumeButton";

const links = [
  { name: "Leadership", href: "#leadership" },
  { name: "Work", href: "#initiatives" },
  { name: "Experience", href: "#experience" },
  { name: "Credentials", href: "#credentials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-4 z-40 px-4">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-max flex-wrap items-center justify-center gap-x-6 gap-y-1 rounded-[32px] border border-white/10 bg-[#14141a]/80 py-2 pr-2 pl-5 text-sm font-medium text-muted backdrop-blur-xl"
      >
        <a href="#top" className="mr-auto text-base font-bold text-white md:mr-0">
          {profile.name}
        </a>
        <ul className="order-last -ml-3 flex w-[calc(100%+0.75rem)] flex-wrap justify-center gap-x-1.5 md:order-none md:ml-0 md:w-auto md:gap-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="block py-2 text-xs transition-colors hover:text-white md:text-sm">
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-0.5 py-2 text-xs transition-colors hover:text-white md:text-sm"
            >
              Blog
              <ArrowUpRight size={13} aria-hidden className="hidden md:block" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <ResumeButton label="Resume" className="pill pill-solid pill-small" />
      </nav>
    </header>
  );
}
