"use client";

import { useEffect } from "react";

/**
 * Page-wide scroll effects for the server-rendered landing markup:
 * reveal-on-scroll, animated stat counters, hero logo parallax and
 * nav-offset smooth scrolling for in-page anchors.
 */
export default function PageEffects() {
  useEffect(() => {
    // Reveal once when scrolled into view.
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    // Count stats up from zero.
    const frames = new Set<number>();
    const animateCounter = (el: HTMLElement) => {
      const target = parseInt(el.dataset.target ?? "0", 10);
      const suffix = el.dataset.suffix ?? "";
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1800, 1);
        el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target) + suffix;
        if (p < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    };
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          animateCounter(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.5 },
    );
    document.querySelectorAll<HTMLElement>(".stat-num[data-target]").forEach((el) => counterObserver.observe(el));

    // Hero logo parallax.
    const heroLogo = document.getElementById("heroLogo");
    const hero = document.getElementById("hero");
    const onScroll = () => {
      if (!heroLogo || !hero) return;
      if (window.scrollY < hero.offsetHeight) heroLogo.style.transform = `translateY(${window.scrollY * 0.18}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Smooth-scroll in-page anchors, leaving room for the fixed nav.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href")!;
      if (href === "#") {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-h"), 10) || 70;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
      history.replaceState(null, "", href);
    };
    document.addEventListener("click", onClick);

    return () => {
      revealObserver.disconnect();
      counterObserver.disconnect();
      frames.forEach(cancelAnimationFrame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
