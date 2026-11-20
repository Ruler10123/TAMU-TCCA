"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "../../../public/ReveilleTrans-02.png";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="" className="h-11 w-11 object-contain" priority />
          <span className="font-serif text-lg font-semibold text-emerald-900">
            {site.shortName}
            <span className="sr-only"> at Texas A&amp;M, home</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="rounded-full px-4 py-2 text-sm font-medium text-stone-700 hover:text-emerald-800 aria-[current=page]:bg-emerald-50 aria-[current=page]:text-emerald-800"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="ml-2">
              <a
                href={site.links.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
              >
                Join our Discord
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="rounded-md p-2 text-emerald-900 md:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-stone-200 md:hidden">
          <ul className="space-y-1 px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="block rounded-md px-3 py-2 font-medium text-stone-700 aria-[current=page]:bg-emerald-50 aria-[current=page]:text-emerald-800"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={site.links.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-md px-3 py-2 font-semibold text-emerald-800"
              >
                Join our Discord
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
