"use client";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./rbac-saas.module.css";

const accentBorder = "rgba(79,168,181,0.4)";
const alt = "rgba(79,168,181,0.08)";
const plain = "rgba(255,255,255,0.03)";
const plainBorder = "rgba(255,255,255,0.1)";

export default function RbacSaasCaseStudy() {
  const { dict } = useLanguage();
  const cs = dict.caseStudy;

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.back}>
          <span className={styles.arrow}>←</span>
          <span className={styles.logo}>
            <span className={styles.accent}>{"{"}</span>ah<span className={styles.accent}>{"}"}</span>
          </span>
        </Link>
        <div className={styles.navRight}>
          <span className={styles.caseLabel}>{cs.navCaseLabel}</span>
          <a href="https://github.com/abdullah72005" target="_blank" rel="noreferrer" className={styles.sourceLink}>
            {cs.navSource}
          </a>
        </div>
      </nav>

      <header className={styles.hero}>
        <div className={styles.kicker}>
          <span className={styles.kickerLine} />
          <span className={styles.kickerText}>{cs.kicker}</span>
        </div>
        <h1 className={styles.title}>
          {cs.title[0]}
          <span className={styles.accent}>{cs.titleAccent}</span>
          {cs.title[1]}
        </h1>
        <p className={styles.lede}>{cs.lede}</p>

        <div className={styles.metaGrid}>
          <div>
            <div className={styles.metaLabel}>{cs.meta.role}</div>
            <div className={styles.metaValue}>{cs.metaValues.role}</div>
          </div>
          <div>
            <div className={styles.metaLabel}>{cs.meta.timeline}</div>
            <div className={styles.metaValue}>
              <span className="numeric">{cs.metaValues.timeline}</span>
            </div>
          </div>
          <div>
            <div className={styles.metaLabel}>{cs.meta.domain}</div>
            <div className={styles.metaValue}>{cs.metaValues.domain}</div>
          </div>
          <div>
            <div className={styles.metaLabel}>{cs.meta.status}</div>
            <div className={styles.metaValue}>{cs.metaValues.status}</div>
          </div>
        </div>
      </header>

      <div className={styles.visualWrap}>
        <div className={styles.visual}>
          <div className={styles.visualGlow} />
          <span className={styles.visualCaption}>{cs.visualCaption}</span>
        </div>
      </div>

      <section className={`${styles.section} ${styles.gridSection}`}>
        <div>
          <span className={styles.sectionLabel}>{cs.problemLabel}</span>
        </div>
        <div className={styles.problemCopy}>
          <p className={styles.problemHeadline}>{cs.problemHeadline}</p>
          <p className={styles.problemBody}>{cs.problemBody}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.gridSection}`}>
        <div>
          <span className={styles.sectionLabel}>{cs.approachLabel}</span>
        </div>
        <div className={styles.steps}>
          {cs.steps.map((s) => (
            <div key={s.n} className={styles.step}>
              <span className={`${styles.stepN} numeric`}>{s.n}</span>
              <div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepBody}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <span className={styles.sectionLabel}>{cs.lifecycleLabel}</span>
        <div className={styles.pipelineBox}>
          <div className={styles.pipelineRow}>
            {cs.pipeline.map((node, i) => (
              <div
                key={node.tag}
                className={styles.pipelineNode}
                style={{ borderColor: i % 2 === 1 ? accentBorder : plainBorder, background: i % 2 === 1 ? alt : plain }}
              >
                <div className={styles.nodeTag}>{node.tag}</div>
                <div className={styles.nodeTitle}>{node.title}</div>
                <div className={styles.nodeNote}>{node.note}</div>
              </div>
            ))}
          </div>
          <p className={styles.pipelineCaption}>{cs.pipelineCaption}</p>
        </div>
      </section>

      <section className={styles.section}>
        <span className={styles.sectionLabel}>{cs.outcomeLabel}</span>
        <div className={styles.statsGrid}>
          {cs.stats.map((st) => (
            <div key={st.label} className={styles.stat}>
              <div className={`${styles.statValue} numeric`}>{st.value}</div>
              <div className={styles.statLabel}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.gridSection} ${styles.stackSection}`}>
        <div>
          <span className={styles.sectionLabel}>{cs.stackLabel}</span>
        </div>
        <div className={styles.stackTags}>
          {cs.stack.map((t) => (
            <span key={t} className={styles.stackTag}>
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className={styles.nextSection}>
        <Link href="/projects/rbac-saas" className={styles.nextLink}>
          <div className={styles.nextLabel}>{cs.nextProjectLabel}</div>
          <div className={styles.nextTitle}>{cs.nextProjectTitle}</div>
        </Link>
        <div className={styles.allWorkWrap}>
          <Link href="/" className={styles.allWork}>
            {cs.allWork}
          </Link>
        </div>
      </section>
    </div>
  );
}
