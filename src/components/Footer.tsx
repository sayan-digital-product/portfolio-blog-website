import { profile } from "../content/profile";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-4 py-14 text-sm text-faint sm:px-8">
      <span>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </span>
      <span className="flex gap-6">
        <a href={profile.blog} target="_blank" rel="noopener noreferrer" className="hover:text-white">
          Blog ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href="#top" className="hover:text-white">
          Back to top ↑
        </a>
      </span>
    </footer>
  );
}
