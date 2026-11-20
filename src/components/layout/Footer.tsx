import Link from "next/link";
import { navLinks, site } from "@/lib/site";

const elsewhere = [
  { href: site.links.discord, label: "Discord" },
  { href: site.links.facebook, label: "Facebook" },
  { href: site.links.linktree, label: "Linktree" },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-serif text-xl font-semibold text-white">
            {site.name}
          </p>
          <p className="mt-1 text-emerald-200">
            Texas A&amp;M chapter, est. {site.founded}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-emerald-100/80">
            A student chapter of the Tzu Chi Foundation. We meet {site.meetingsInline}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold text-white">Pages</h2>
          <ul className="mt-3 space-y-2 text-emerald-100/90">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold text-white">Find us</h2>
          <ul className="mt-3 space-y-2 text-emerald-100/90">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
            {elsewhere.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-emerald-900 px-4 py-6 text-center text-sm text-emerald-200/70">
        © {new Date().getFullYear()} {site.name} at Texas A&amp;M
      </p>
    </footer>
  );
}
