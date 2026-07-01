"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./Contact.module.css";

const EMAIL = "abdullahhesham005@gmail.com";

export function Contact({ isMobile }: { isMobile: boolean }) {
  const { dict } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copyLabel = copied ? dict.contact.copyDone : dict.contact.copyDefault;

  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(EMAIL);
    } catch {
      // ignore
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.wrap}>
        <span data-reveal className={styles.eyebrow}>
          {dict.contact.label}
        </span>
        <h2
          data-reveal
          className={styles.heading}
          style={{ fontSize: isMobile ? "clamp(32px,12vw,108px)" : "clamp(40px,8vw,108px)" }}
        >
          {dict.contact.headingLine1}
          <br />
          {dict.contact.headingLine2} <span className={styles.accent}>{dict.contact.headingAccent}</span>.
        </h2>
        <div className={styles.row}>
          <button onClick={copyEmail} className={styles.emailBtn}>
            <span className={styles.dot} />
            <span className="numeric">{EMAIL}</span>
            <span className={styles.copyLabel}>{copyLabel}</span>
          </button>
          <div className={styles.socials}>
            <a href="https://github.com/abdullah72005" target="_blank" rel="noreferrer">
              {dict.githubLabel}
            </a>
            <a href="https://www.linkedin.com/in/abdullah72005/" target="_blank" rel="noreferrer">
              {dict.linkedinLabel}
            </a>
          </div>
        </div>
        <div className={styles.footer}>
          <span>{dict.contact.footerLeft}</span>
          <span>{dict.contact.footerRight}</span>
        </div>
      </div>
    </section>
  );
}
