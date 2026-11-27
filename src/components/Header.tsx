"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { nav, profile } from "@/data/profile";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

export default function Header() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  // Mark the nav item for the section in view.
  useGSAP(() => {
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) setActive(id);
          else setActive((cur) => (cur === id ? "" : cur));
        },
      });
    });
  });

  // Close the menu with Escape and lock scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const cv = profile.cv[0];

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-film">
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <a
          href="#top"
          className="tape rounded-[2px] px-2 py-1 font-mono text-meta font-semibold tracking-tight"
          aria-label={`${profile.name}, back to top`}
        >
          {profile.initials}/
        </a>

        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-[2px] px-2.5 font-mono text-[0.8125rem] transition-colors duration-200 hover:bg-sheet ${
                    active === item.id ? "tape hover:bg-tape" : "text-graphite hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cv.href}
            download
            className="hidden min-h-11 items-center gap-2 rounded-[2px] bg-ink px-3.5 text-small font-medium text-film transition-transform duration-200 hover:-translate-y-px active:translate-y-px sm:inline-flex"
          >
            <Download size={16} aria-hidden="true" />
            download cv
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-[2px] border border-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto border-t border-ink bg-film md:hidden"
      >
        <nav aria-label="Sections" className="wrap py-6">
          <ul className="border-t border-rule">
            {nav.map((item) => (
              <li key={item.id} className="border-b border-rule">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="heading flex min-h-16 items-center text-[1.75rem]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            {profile.cv.map((file) => (
              <a
                key={file.href}
                href={file.href}
                download
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-ink text-body font-medium first:bg-ink first:text-film"
              >
                <Download size={16} aria-hidden="true" />
                {file.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
