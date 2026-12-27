"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Nav.module.css";
import { useLanguage } from "@/components/LanguageProvider";
import { Logo as Picture } from "@/components/Logo";

type NavLink = { num: string; label: string; href: string; color?: string };

const GITHUB = "https://github.com/abdullah72005";
const LINKEDIN = "https://www.linkedin.com/in/abdullah72005/";

function Logo({ href, mobile }: { href: string; mobile?: boolean }) {
  return (
    <Link href={href} aria-label="Abdullah Hesham, home" className={`${mobile ? styles.logoMobile : styles.logo} tap`}>
      <Picture size={28} />
    </Link>
  );
}

function SocialIcons() {
  const { dict } = useLanguage();
  return (
    <>
      <a href={GITHUB} target="_blank" rel="noreferrer" aria-label={dict.githubLabel} className={styles.social}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 016 0C17 5 18 5.3 18 5.3c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
        </svg>
      </a>
      <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label={dict.linkedinLabel} className={styles.social}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V9h3v10zM6.5 7.5A1.75 1.75 0 116.5 4a1.75 1.75 0 010 3.5zM19 19h-3v-5.3c0-1.3-.5-2.2-1.6-2.2-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.8V19h-3V9h3v1.4c.4-.6 1.2-1.5 2.8-1.5 2 0 3.5 1.3 3.5 4.2V19z" />
        </svg>
      </a>
    </>
  );
}

function LangToggle({ mobile }: { mobile?: boolean }) {
  const { dict, toggleLang } = useLanguage();
  return (
    <button
      onClick={toggleLang}
      aria-label="Toggle language"
      className={`${mobile ? styles.langToggleMobile : styles.langToggle} tap`}
    >
      {dict.langToggleLabel}
    </button>
  );
}

export function Sidebar({
  homeHref = "/",
  links,
}: {
  homeHref?: string;
  links: NavLink[];
}) {
  return (
    <aside className={styles.sidebar}>
      <Logo href={homeHref} />
      <nav className={styles.links}>
        {links.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={styles.navlink}
            style={{ color: link.color ?? "var(--soft)" }}
          >
            <span className={styles.line} />
            {link.label}
          </Link>
        ))}
      </nav>
      <div className={styles.socials}>
        <SocialIcons />
        <LangToggle />
      </div>
    </aside>
  );
}

export function MobileNav({
  homeHref = "/",
  links,
}: {
  homeHref?: string;
  links: NavLink[];
}) {
  const { dict } = useLanguage();
  const [open, setOpen] = useState(false);

  // while the menu is open the page behind it stays put, and Escape closes it
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className={styles.topbar}>
        <Logo href={homeHref} mobile />
        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className={styles.menuBtn}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      <div
        className={`${styles.fullscreenMenu} ${open ? styles.menuOpen : ""}`}
      >
        {links.map((link) => (
          <Link key={link.label} href={link.href} onClick={() => setOpen(false)} className={styles.menuLink}>
            <span className={styles.menuNum}>{link.num}</span>
            {link.label}
          </Link>
        ))}
        <div className={styles.menuSocials}>
          <a className="tap" href={GITHUB} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            {dict.githubLabel}
          </a>
          <a className="tap" href={LINKEDIN} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
            {dict.linkedinLabel}
          </a>
          <LangToggle mobile />
        </div>
      </div>
    </>
  );
}
