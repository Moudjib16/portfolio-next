"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { nav, profile } from "@/data/profile";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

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

  // Close the menu with Escape, lock scroll, and manage focus cleanly.
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      firstMenuLinkRef.current?.focus();
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
      document.addEventListener("keydown", onKey);
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", onKey);
        document.documentElement.style.overflow = "";
      };
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
  }, [open]);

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
                  className={`inline-flex min-h-11 items-center rounded-[2px] px-2.5 text-small transition-colors duration-200 hover:bg-sheet ${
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
          <ThemeToggle />
          <a
            href={`mailto:${profile.email}`}
            className="hidden min-h-11 items-center gap-2 rounded-[2px] bg-ink px-3.5 text-small font-medium text-film transition-transform duration-200 hover:-translate-y-px active:translate-y-px sm:inline-flex"
          >
            <Mail size={16} aria-hidden="true" />
            email me
          </a>
          <button
            ref={toggleBtnRef}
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
            {nav.map((item, idx) => (
              <li key={item.id} className="border-b border-rule">
                <a
                  ref={idx === 0 ? firstMenuLinkRef : undefined}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="heading flex min-h-16 items-center justify-between text-[1.75rem]"
                >
                  <span>{item.label}</span>
                  {active === item.id && (
                    <span className="tape rounded-[2px] px-2 py-0.5 font-mono text-meta">here</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-ink text-body font-medium text-film"
            >
              <Mail size={16} aria-hidden="true" />
              email me
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
