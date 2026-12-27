"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Snail } from "@/components/Snail";
import styles from "./Contact.module.css";

const EMAIL = "abdullahhesham005@gmail.com";

export function Contact() {
  const { dict } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return; // don't claim it was copied
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className={styles.contact}>
      <Snail walk={0.7} />
      <div className={styles.wrap}>
        <span data-reveal className={styles.eyebrow}>
          {dict.contact.label}
        </span>
        <h2 data-reveal className={styles.heading}>
          {dict.contact.headingLine1}
          <br />
          {dict.contact.headingLine2} <span className={styles.accent}>{dict.contact.headingAccent}</span>
        </h2>
        <div className={styles.row}>
          <button onClick={copyEmail} className={styles.emailBtn}>
            <span className={styles.dot} />
            <span className="numeric">{EMAIL}</span>
            <span className={styles.copyLabel}>
              {copied ? (
                dict.contact.copyDone
              ) : (
                <>
                  <span className="mouse">{dict.contact.copyDefault}</span>
                  <span className="touch">{dict.contact.copyTouch}</span>
                </>
              )}
            </span>
          </button>
          <div className={styles.socials}>
            <a className="tap" href="https://github.com/abdullah72005" target="_blank" rel="noreferrer">
              {dict.githubLabel}
            </a>
            <a className="tap" href="https://www.linkedin.com/in/abdullah72005/" target="_blank" rel="noreferrer">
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
