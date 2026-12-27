"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";
import { Snail } from "@/components/Snail";
import type { Project } from "@/lib/projects";
import styles from "./ProjectRow.module.css";

export function ProjectList({ projects }: { projects: Project[] }) {
  const { dict, lang } = useLanguage();
  const [hover, setHover] = useState(-1);
  return (
    <div className={styles.list}>
      <Snail walk={0.45} />
      {projects.map((p, i) => {
        const hov = hover === i;
        const num = String(i + 1).padStart(2, "0");
        const c = p.copy[lang];
        return (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(-1)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(-1)}
            data-reveal
            className={styles.row}
            style={{
              background: hov ? "rgba(127,178,221,0.06)" : "transparent",
              paddingInlineStart: hov ? "clamp(26px,3.2vw,44px)" : "clamp(8px,1.5vw,20px)",
            }}
          >
            <span className={styles.bar} style={{ transform: `scaleY(${hov ? 1 : 0})` }} />
            <span
              aria-hidden="true"
              className={styles.ghost}
              style={{
                opacity: hov ? 0.06 : 0,
                transform: `translateY(-50%) translateX(${hov ? "0px" : "30px"})`,
              }}
            >
              {num}
            </span>
            <span className={styles.num} style={{ color: hov ? "var(--blue)" : "#6f8ea8" }}>
              {num}
            </span>
            <div className={styles.body}>
              <div className={styles.meta}>
                <span className={styles.category} style={{ color: hov ? "var(--blue)" : "var(--muted)" }}>
                  {c.category}
                </span>
                <span className={styles.dot} />
                <span className={`${styles.year} numeric`}>{p.year}</span>
              </div>
              <h3 className={styles.title} style={{ color: hov ? "#ffffff" : "var(--text)" }}>
                {c.name}
              </h3>
              <p className={styles.problem}>{c.summary}</p>
              <div className={styles.stack} dir="ltr">
                {p.stack.slice(0, 5).map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
              <div className={styles.mobileCta}>{dict.selectedWork.viewCaseStudy}</div>
            </div>
            <span
              className={styles.arrow}
              style={{
                opacity: hov ? 1 : 0.35,
                transform: `translateX(${hov ? "0px" : "-6px"})`,
              }}
            >
              {dict.selectedWork.viewCaseStudy}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
