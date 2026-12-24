"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const href = "#" + entry.target.id;
        if (entry.isIntersecting) setCurrent(href);
        else setCurrent((previous) => previous === href ? null : previous);
      }
    }, { rootMargin: "-45% 0px -45%" });

    for (const { href } of links) {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  // Close the menu with Escape and lock nothing else — the page stays scrollable.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink via-ink/95 to-transparent" />
      <nav aria-label="Primary" className="gutter relative mx-auto flex h-16 max-w-[100rem] items-center justify-between md:h-20">
        <a href="#top" onClick={() => setOpen(false)} className="group flex items-center gap-3" aria-label={`${site.name}, back to top`}>
          <span className="grid size-9 place-items-center rounded-full bg-volt font-mono text-[0.76rem] font-semibold tracking-tighter text-ink transition-transform duration-500 ease-out-expo group-hover:-rotate-12">
            UM
          </span>
          <span className="text-sm font-medium text-paper">{site.name}</span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-line bg-ink/90 p-1 backdrop-blur-md md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={current === l.href ? "true" : undefined}
              className="rounded-full px-4 py-2 text-sm text-paper-dim transition-colors hover:text-paper aria-[current]:bg-paper aria-[current]:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={site.resume}
            download
            className="hidden rounded-full border border-line-strong bg-ink/85 px-4 py-2 text-sm transition-colors hover:border-volt hover:text-volt md:inline-flex"
          >
           Resume ↓
          </a>
          <button
            type="button"
            className="relative grid size-11 place-items-center rounded-full border border-line-strong bg-ink/70 backdrop-blur-md md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ease-out-expo ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-4 bg-paper transition-transform duration-500 ease-out-expo ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`gutter fixed inset-x-0 top-16 bottom-0 flex flex-col justify-between overflow-y-auto bg-ink/95 pb-10 pt-8 backdrop-blur-xl transition-[opacity,visibility] duration-500 md:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <ul className="space-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="display flex items-baseline gap-4 py-2.5 text-4xl">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-dim">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
          <a href={site.resume} download className="text-volt">
           Resume ↓
          </a>
        </div>
      </div>
    </header>
  );
}
