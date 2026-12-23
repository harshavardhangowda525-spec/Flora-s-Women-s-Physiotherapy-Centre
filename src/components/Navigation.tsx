"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { links, navigation, site, whatsappGreeting } from "@/lib/site";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";

export function Navigation() {
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of navigation) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const lit = hovered ?? active;

  return (
    <header className="hero-fade fixed inset-x-0 top-3 z-50 px-3 md:top-5">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pr-2 pl-4 md:pl-5">
        <a href="#top" className="rounded-full py-1">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block" onPointerLeave={() => setHovered(null)}>
          <ul className="flex">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  onPointerEnter={() => setHovered(id)}
                  className="relative block rounded-full px-4 py-2.5 text-[1.05rem] leading-none font-medium"
                >
                  {lit === id && (
                    <m.span
                      layoutId="nav-light"
                      className="absolute inset-0 rounded-full bg-white/65 shadow-[inset_0_1px_0_white]"
                      transition={{ type: "spring", stiffness: 320, damping: 32 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="max-lg:hidden">
            <a href="#enquire" className="btn btn-dark min-h-12 px-6 py-2">
              Book an appointment
            </a>
          </Magnetic>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="grid size-12 place-items-center rounded-full bg-sage-deep text-ivory lg:hidden"
          >
            <span className="relative block h-2.5 w-5" aria-hidden>
              <span className={`absolute inset-x-0 top-0 h-px bg-current transition duration-500 ease-silk ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute inset-x-0 bottom-0 h-px bg-current transition duration-500 ease-silk ${open ? "-translate-y-1 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mt-2 rounded-[2rem] bg-ivory p-7 shadow-2xl shadow-ink/20 lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0% round 2rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0% round 2rem)" }}
          >
            <ul>
              {navigation.map(({ id, label }, index) => (
                <m.li
                  key={id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + index * 0.05 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-[2.1rem] leading-tight font-light tracking-tight"
                  >
                    {label}
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3">
              <a href="#enquire" onClick={() => setOpen(false)} className="btn btn-dark">
                Book an appointment
              </a>
              <a href={links.whatsapp(whatsappGreeting)} target="_blank" rel="noopener" className="btn btn-line">
                WhatsApp us
              </a>
              <a href={links.call} className="btn btn-line">
                Call {site.phoneDisplay}
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
