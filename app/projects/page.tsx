"use client";

import Link from "next/link";
import { Sidebar, MobileNav, useIsMobile } from "@/components/Nav";
import { ProjectList } from "@/components/ProjectRow";
import { useReveal } from "@/components/useReveal";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./projects.module.css";

export default function ProjectsPage() {
  const { dict } = useLanguage();
  const isMobile = useIsMobile();
  useReveal([isMobile, dict]);

  const navLinks = [
    { num: "01", label: dict.nav.projects, href: "/projects", color: "#5fb6c2" },
    { num: "02", label: dict.nav.about, href: "/#about", color: "rgba(236,241,240,0.8)" },
    { num: "03", label: dict.nav.skills, href: "/#skills", color: "rgba(236,241,240,0.8)" },
    { num: "04", label: dict.nav.contact, href: "/#contact", color: "rgba(236,241,240,0.8)" },
  ];

  return (
    <div
      className={styles.page}
      style={{ paddingInlineStart: isMobile ? "0" : "clamp(58px,5vw,78px)" }}
    >
      <MobileNav links={navLinks} isMobile={isMobile} />
      <Sidebar links={navLinks} isMobile={isMobile} />

      <header
        className={styles.header}
        style={{
          paddingTop: isMobile ? "96px" : "150px",
          paddingLeft: isMobile ? "22px" : "clamp(24px,5vw,90px)",
          paddingRight: isMobile ? "22px" : "clamp(24px,5vw,90px)",
        }}
      >
        <div className={styles.wrap}>
          <Link href="/" data-reveal className={styles.backLink}>
            {dict.projectsPage.backHome}
          </Link>
          <div data-reveal className={styles.titleRow}>
            <h1 className={styles.title}>{dict.projectsPage.title}</h1>
            <span className={styles.count}>
              <span className="numeric">{String(dict.projects.length).padStart(2, "0")}</span>{" "}
              {dict.projectsPage.countSuffix}
            </span>
          </div>
          <p data-reveal className={styles.subtitle}>
            {dict.projectsPage.subtitle}
          </p>
        </div>
      </header>

      <section className={styles.listSection}>
        <div className={styles.wrap}>
          <ProjectList projects={dict.projects} isMobile={isMobile} />
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div data-reveal className={styles.ctaWrap}>
          <h2 className={styles.ctaHeading}>{dict.projectsPage.ctaHeading}</h2>
          <Link href="/#contact" className={styles.ctaLink}>
            {dict.projectsPage.ctaLink}
          </Link>
        </div>
      </section>
    </div>
  );
}
