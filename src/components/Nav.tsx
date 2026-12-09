"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, WHATSAPP_URL } from "@/data/site";
import { Wordmark } from "./Wordmark";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-warm-grey bg-paper">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-[var(--margin)]">
        <Wordmark />

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`label border-b pb-1 transition-colors ${isActive(l.href) ? "border-ink text-ink" : "border-transparent text-ash hover:text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="label inline-flex h-10 items-center border border-ink px-5 transition-colors hover:bg-ink hover:text-paper"
          >
            Book a shoot
          </a>
        </nav>

        <button
          type="button"
          className="label -mr-2 flex h-12 items-center px-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="fixed inset-x-0 top-[72px] bottom-0 flex flex-col bg-paper px-[var(--margin)] pt-8 md:hidden"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="display border-b border-warm-grey py-5 text-4xl"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="label mt-8 inline-flex h-12 items-center justify-center bg-ink text-paper"
          >
            Book a shoot
          </a>
        </nav>
      )}
    </header>
  );
}
