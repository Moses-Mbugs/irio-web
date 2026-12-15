"use client";

import { useEffect, useRef, useState } from "react";
import { APK_HREF, APK_SIZE, NAV_LINKS } from "@/lib/content";

/** Top nav, scroll progress line and mobile menu. */
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      setScrolled(y > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on any click outside it.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!navRef.current?.contains(t) && !mobileRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div id="scroll-progress" ref={progressRef} />

      <nav id="nav" ref={navRef} className={scrolled ? "scrolled" : undefined}>
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <img src="/images/Irio.svg" alt="Irio" />
            <span>Irio</span>
          </a>
          <ul className="nav-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a href={APK_HREF} className="nav-cta" download>
            Get the App
          </a>
          <button
            className={"hamburger" + (open ? " open" : "")}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={"mobile-nav" + (open ? " open" : "")} ref={mobileRef}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="mobile-link" onClick={close}>
            {l.label}
          </a>
        ))}
        <a href={APK_HREF} className="mobile-cta" download onClick={close}>
          Download APK — Free · {APK_SIZE}
        </a>
      </div>
    </>
  );
}
