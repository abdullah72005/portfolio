"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import Link from "next/link";
import type { ProjectCopy } from "@/lib/i18n";
import styles from "./ProjectRow.module.css";

export function ProjectList({ projects, isMobile }: { projects: ProjectCopy[]; isMobile: boolean }) {
  const { dict } = useLanguage();
  const [hover, setHover] = useState(-1);
  return (
    <div className={styles.list}>
      {projects.map((p, i) => {
        const hov = hover === i;
        return (
          <Link
            key={p.num + p.name}
            href={p.href}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(-1)}
            data-reveal
            className={styles.row}
            style={{
              background: hov ? "rgba(79,168,181,0.05)" : "transparent",
              paddingInlineStart: hov ? "clamp(26px,3.2vw,44px)" : "clamp(8px,1.5vw,20px)",
              gridTemplateColumns: isMobile ? "40px 1fr" : "64px 1fr auto",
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
              {p.num}
            </span>
            <span className={styles.num} style={{ color: hov ? "#5fb6c2" : "#4f7d83" }}>
              {p.num}
            </span>
            <div className={styles.body}>
              <div className={styles.meta}>
                <span className={styles.category} style={{ color: hov ? "#5fb6c2" : "#7d8987" }}>
                  {p.category}
                </span>
                <span className={styles.dot} />
                <span className={styles.year}>{p.year}</span>
              </div>
              <h3 className={styles.title} style={{ color: hov ? "#eafafd" : "#e8edec" }}>
                {p.name}
              </h3>
              <p className={styles.problem}>{p.problem}</p>
              <div className={styles.stack}>
                {p.stack.map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
              {isMobile && <div className={styles.mobileCta}>{dict.selectedWork.viewCaseStudy}</div>}
            </div>
            {!isMobile && (
              <span
                className={styles.arrow}
                style={{
                  opacity: hov ? 1 : 0.35,
                  transform: `translateX(${hov ? "0px" : "-6px"})`,
                }}
              >
                {dict.selectedWork.viewCaseStudy}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
