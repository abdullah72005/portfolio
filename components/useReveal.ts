"use client";

import { useEffect } from "react";

export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      if (nodes.length === 0) return;

      nodes.forEach((el) => {
        if (el.dataset.revealed === "true") return;
        el.style.opacity = "0";
        el.style.transform = "translateY(34px)";
        el.style.transition =
          "opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)";
        el.style.willChange = "opacity, transform";
      });

      if (!("IntersectionObserver" in window)) {
        nodes.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
              el.dataset.revealed = "true";
              io.unobserve(el);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
      );
      nodes.forEach((el) => io.observe(el));

      return () => io.disconnect();
    }, 80);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
