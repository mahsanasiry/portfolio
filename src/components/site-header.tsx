"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { profile } from "@/content/profile";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#freelance", label: "Freelance" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper/95" onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <div className="container-page flex flex-wrap items-center justify-between py-2">
        <Link href="/" className="font-display text-2xl italic" onClick={() => setOpen(false)}>
          {profile.name}
        </Link>
        <div className="flex items-center gap-2 md:order-last">
          <ThemeToggle />
          <button type="button" className="min-h-11 cursor-pointer px-2 text-sm font-semibold md:hidden" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <nav id="site-nav" aria-label="Main" className={`${open ? "block" : "hidden"} w-full md:ml-auto md:block md:w-auto md:pr-4`}>
          <ul className="flex flex-col md:flex-row md:gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block px-3 py-2 text-sm tracking-wide hover:text-accent" onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
