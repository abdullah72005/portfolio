"use client";

import Link from "next/link";
import { Sidebar, MobileNav } from "@/components/Nav";
import { ProjectList } from "@/components/ProjectRow";
import { Snail } from "@/components/Snail";
import { useReveal } from "@/components/useReveal";
import { useLanguage } from "@/components/LanguageProvider";
import { projects } from "@/lib/projects";
import styles from "./projects.module.css";

export default function ProjectsPage() {
  const { dict } = useLanguage();
  useReveal([dict]);

  const navLinks = [
    { num: "01", label: dict.nav.projects, href: "/projects", color: "var(--blue)" },
    { num: "02", label: dict.nav.about, href: "/#about", color: "var(--soft)" },
    { num: "03", label: dict.nav.skills, href: "/#skills", color: "var(--soft)" },
    { num: "04", label: dict.nav.contact, href: "/#contact", color: "var(--soft)" },
  ];

  return (
    <div className={styles.page}>
      <MobileNav links={navLinks} />
      <Sidebar links={navLinks} />

      <header className={styles.header}>
        <div className={styles.wrap}>
          <Link href="/" data-reveal className={`${styles.backLink} tap`}>
            {dict.projectsPage.backHome}
          </Link>
          <div data-reveal className={styles.titleRow}>
            <h1 className={styles.title}>{dict.projectsPage.title}</h1>
          </div>
          <p data-reveal className={styles.subtitle}>
            {dict.projectsPage.subtitle}
          </p>
        </div>
      </header>

      <section className={styles.listSection}>
        <div className={styles.wrap}>
          <ProjectList projects={projects} />
        </div>
      </section>

      <section className={styles.ctaSection}>
        <Snail walk={0.2} />
        <div data-reveal className={styles.ctaWrap}>
          <h2 className={styles.ctaHeading}>{dict.projectsPage.ctaHeading}</h2>
          <Link href="/#contact" className={`${styles.ctaLink} tap`}>
            {dict.projectsPage.ctaLink}
          </Link>
        </div>
      </section>
    </div>
  );
}
