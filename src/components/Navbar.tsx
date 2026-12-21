"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/data/nav";
import { site } from "@/data/site";

function useActiveSection() {
  const [active, setActive] = useState<string>(navLinks[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (hits) => {
        const hit = hits.find((h) => h.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      // A thin band just above the middle of the screen
      { rootMargin: "-40% 0px -55% 0px" },
    );
    // Watching every section clears the highlight on ones without a nav link
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-latte/70 bg-cream/95 backdrop-blur-sm">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <a href="#home" className="py-2" onClick={() => setOpen(false)}>
          <span className="whitespace-nowrap font-serif text-2xl">{site.name}</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`relative block whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9rem] transition-colors duration-300 hover:text-berry ${
                    active === id ? "text-berry" : "text-cocoa"
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-blush"
                    />
                  )}
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-full bg-blush text-berry lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full border-b border-latte bg-cream shadow-soft lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="shell py-3">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block rounded-2xl px-4 py-3 font-serif text-xl ${
                      active === id ? "bg-blush text-berry" : ""
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
