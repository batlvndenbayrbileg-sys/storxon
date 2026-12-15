"use client";

import { useEffect } from "react";

/**
 * Landing-page scroll effects, progressively enhanced:
 * - reveals: elements with class "reveal" fade/slide in when they enter view
 *   (optional per-element delay via data-d="120ms").
 * - parallax: elements with [data-parallax] drift as you scroll (data-speed).
 * - chrome: toggles `sx-scrolled` on <html> once the page moves (header shadow)
 *   and feeds --sx-progress (0..1) for the top reading-progress bar.
 * - spotlight: cards with class "spot" get --mx/--my under a fine pointer.
 * The `fx` class is added to <html> by an inline script in the layout so the
 * hidden state is applied before first paint (no flash); this component only
 * animates. Both are disabled under prefers-reduced-motion.
 */
export default function ScrollFX() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- reveal on scroll ----
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    let io: IntersectionObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in"));
    } else {
      io = new IntersectionObserver(
        (entries, obs) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              obs.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      reveals.forEach((el) => {
        if (el.dataset.d) el.style.transitionDelay = el.dataset.d;
        io!.observe(el);
      });
    }

    // ---- parallax + scroll chrome ----
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const parallaxOn = !reduce && items.length > 0;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      root.classList.toggle("sx-scrolled", y > 8);
      const max = root.scrollHeight - vh;
      root.style.setProperty("--sx-progress", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
      if (!parallaxOn) return;
      for (const el of items) {
        const speed = parseFloat(el.dataset.speed || "0.15");
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const off = (center - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // ---- cursor spotlight on .spot cards (mouse/trackpad only) ----
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onPointer = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    if (finePointer && !reduce) document.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointer);
      root.classList.remove("sx-scrolled");
      root.style.removeProperty("--sx-progress");
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
