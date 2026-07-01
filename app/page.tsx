"use client";

import Link from "next/link";
import { Sidebar, MobileNav, useIsMobile } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ProjectList } from "@/components/ProjectRow";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { useReveal } from "@/components/useReveal";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./page.module.css";

export default function Home() {
  const { dict, lang } = useLanguage();
  const isMobile = useIsMobile();
  useReveal([isMobile, dict]);

  const navLinks = [
    { num: "01", label: dict.nav.projects, href: "#projects" },
    { num: "02", label: dict.nav.about, href: "#about" },
    { num: "03", label: dict.nav.skills, href: "#skills" },
    { num: "04", label: dict.nav.contact, href: "#contact" },
  ];

  return (
    <div
      className={styles.page}
      style={{ paddingInlineStart: isMobile ? "0" : "clamp(58px,5vw,78px)" }}
    >
      <MobileNav links={navLinks} isMobile={isMobile} />
      <Sidebar links={navLinks} isMobile={isMobile} />

      <Hero key={lang} isMobile={isMobile} />

      <section id="projects" className={styles.projects}>
        <div className={styles.wrap}>
          <div data-reveal className={styles.headerRow}>
            <h2 className={styles.heading}>{dict.selectedWork.heading}</h2>
            <Link href="/projects" className={styles.viewAll}>
              {dict.selectedWork.viewAll}
            </Link>
          </div>
          <ProjectList projects={dict.projects} isMobile={isMobile} />
        </div>
      </section>

      <About />
      <Skills />
      <Contact isMobile={isMobile} />
    </div>
  );
}
