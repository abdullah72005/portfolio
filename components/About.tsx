"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./About.module.css";

export function About() {
  const { dict } = useLanguage();
  const aboutRef = useRef<HTMLElement | null>(null);
  const wordEls = useRef<(HTMLSpanElement | null)[]>([]);
  const words = dict.about.bio.split(" ");

  useEffect(() => {
    const onScroll = () => {
      const el = aboutRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = wordEls.current.length || 1;
      const p = (vh * 0.62 - rect.top) / (rect.height * 0.72);
      const lead = Math.max(0, Math.min(1, p)) * (total + 8);
      for (let i = 0; i < wordEls.current.length; i++) {
        const node = wordEls.current[i];
        if (!node) continue;
        const wp = Math.max(0, Math.min(1, lead - i));
        node.style.opacity = (0.14 + 0.86 * wp).toFixed(3);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [dict.about.bio]);

  return (
    <section id="about" ref={aboutRef} className={styles.about}>
      <div className={styles.wrap}>
        <div data-reveal className={styles.eyebrowRow}>
          <span className={styles.eyebrow}>{dict.about.label}</span>
        </div>
        <p className={styles.bio}>
          {words.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                wordEls.current[i] = el;
              }}
              className={styles.word}
            >
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
