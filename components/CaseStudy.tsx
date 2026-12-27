"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Snail } from "@/components/Snail";
import { useLanguage } from "@/components/LanguageProvider";
import { projects } from "@/lib/projects";
import styles from "./CaseStudy.module.css";

export function CaseStudy({ slug }: { slug: string }) {
  const { dict, lang, toggleLang } = useLanguage();
  const i = projects.findIndex((p) => p.slug === slug);
  const project = projects[i];
  const next = projects[(i + 1) % projects.length];
  const s = project.copy[lang].study;

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <Link href="/" className={`${styles.logo} tap`} aria-label="Abdullah Hesham, home">
          <Logo size={28} />
        </Link>
        <div className={styles.navRight}>
          <Link href="/projects" className="tap">{dict.study.all}</Link>
          <button onClick={toggleLang} aria-label="Toggle language" className={`${styles.lang} tap`}>
            {dict.langToggleLabel}
          </button>
        </div>
      </nav>

      <header className={styles.hero}>
        <h1 className={styles.title}>{s.title}</h1>
        <p className={styles.lede}>{s.lede}</p>
        {s.link && (
          <a href={s.link.href} target="_blank" rel="noreferrer" className={`${styles.link} tap`}>
            {s.link.label} ↗
          </a>
        )}
        <div className={styles.factsLine}>
          <Snail walk={0.3} />
          <dl className={styles.facts}>
            {s.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {s.shots && (
        <figure className={`${styles.figure} ${styles.shots}`}>
          <div className={styles.shotGrid}>
            {s.shots.items.map(({ file, alt }) => (
              <picture key={file}>
                <source media="(max-width: 700px)" srcSet={`/${slug}/${file}-${lang}-phone.webp`} />
                <img src={`/${slug}/${file}-${lang}.webp`} alt={alt} />
              </picture>
            ))}
          </div>
          <figcaption>{s.shots.caption}</figcaption>
        </figure>
      )}

      <section className={styles.section}>
        <h2 className={styles.problemHeading}>{s.problem.heading}</h2>
        <p className={styles.problemBody}>{s.problem.body}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>{s.workHeading ?? dict.study.work}</h2>
        <div className={styles.work}>
          {s.work.map((w) => (
            <div key={w.title} className={styles.item}>
              <h3>{w.title}</h3>
              <p>{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {s.figure && (
        <figure className={styles.figure}>
          <picture>
            <source media="(max-width: 700px)" srcSet="/sanatry-issues-phone.svg" />
            <img src="/sanatry-issues.svg" alt={s.figure.alt} width={846} height={266} />
          </picture>
          <figcaption>{s.figure.caption}</figcaption>
        </figure>
      )}

      {s.flow && (
        <section className={styles.section}>
          <h2 className={styles.sectionHeading}>{dict.study.flow}</h2>
          <ol className={styles.flow}>
            {s.flow.steps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.note}</span>
              </li>
            ))}
          </ol>
          <p className={styles.flowCaption}>{s.flow.caption}</p>
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>{dict.study.stack}</h2>
        <p className={styles.stack} dir="ltr">
          {project.stack.join(", ")}
        </p>
      </section>

      <Link href={`/projects/${next.slug}`} className={styles.next}>
        <Snail walk={0.6} />
        <span className={styles.nextInner}>
          <span className={styles.nextLabel}>{dict.study.next}</span>
          <span className={styles.nextTitle}>{next.copy[lang].name}</span>
        </span>
      </Link>
    </div>
  );
}
