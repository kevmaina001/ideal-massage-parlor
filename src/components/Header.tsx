"use client";

import { useState } from "react";
import Link from "next/link";
import { business, waLink } from "@/lib/business";
import { StatusBadge } from "./StatusBadge";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Location" },
  { href: "#book", label: "Book" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#home" className="font-display text-xl tracking-tight text-ink">
          Ideal <span className="text-rose">Barber &amp; Beauty</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <StatusBadge />
          <a href={business.telHref} className="text-sm font-medium text-ink hover:text-rose">
            Call
          </a>
          <a
            href={waLink("Hi Ideal Barber & Beauty, I'd like to book an appointment.")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-rose"
          >
            WhatsApp
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span className={`h-px w-6 bg-ink transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-ivory px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base text-ink"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-4">
              <StatusBadge />
            </div>
            <a href={business.telHref} className="text-base font-medium text-ink">
              Call {business.phoneDisplay}
            </a>
            <a
              href={waLink("Hi Ideal Barber & Beauty, I'd like to book an appointment.")}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-ink px-5 py-3 text-center text-sm font-medium text-ivory"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
