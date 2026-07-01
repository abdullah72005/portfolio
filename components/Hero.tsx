"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./Hero.module.css";

const LATIN_SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#/<>_=:";
const ARABIC_SCRAMBLE = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي٠١٢٣٤٥٦٧٨٩";

function useSphereCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0,
      h = 0;
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * DPR;
      c.height = h * DPR;
    };
    resize();
    window.addEventListener("resize", resize);

    const cols: [number, number, number][] = [
      [64, 128, 140],
      [95, 182, 194],
      [150, 196, 200],
      [38, 66, 74],
      [110, 162, 170],
      [80, 140, 150],
    ];
    const blobs = Array.from({ length: 6 }).map((_, i) => ({
      ox: 0.36 + Math.random() * 0.58,
      oy: 0.14 + Math.random() * 0.72,
      ax: 0.1 + Math.random() * 0.15,
      ay: 0.1 + Math.random() * 0.17,
      sp: 0.4 + Math.random() * 0.6,
      ph: Math.random() * Math.PI * 2,
      r: 0.34 + Math.random() * 0.22,
      col: cols[i % cols.length],
    }));

    let t = 0;
    let raf = 0;
    const loop = () => {
      t += 0.0042;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const b of blobs) {
        const x = (b.ox + Math.sin(t * b.sp + b.ph) * b.ax) * w;
        const y = (b.oy + Math.cos(t * b.sp * 0.8 + b.ph) * b.ay) * h;
        const rad = b.r * Math.min(w, h) * (0.92 + 0.16 * Math.sin(t * 0.7 + b.ph));
        const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, rad));
        const col = b.col;
        g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},0.40)`);
        g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1, rad), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return ref;
}

function useRoleScramble(roleList: string[], lang: string) {
  const [roleWord, setRoleWord] = useState(roleList[0]);
  const roleIdxRef = useRef(0);
  const scrambleTimerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    const chars = lang === "ar" ? ARABIC_SCRAMBLE : LATIN_SCRAMBLE;

    const scrambleTo = (target: string) => {
      let frame = 0;
      clearInterval(scrambleTimerRef.current);
      scrambleTimerRef.current = setInterval(() => {
        frame += 1;
        const settled = frame * 0.62;
        let out = "";
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          if (i < settled || ch === " " || ch === "&" || ch === "-") {
            out += ch;
          } else {
            out += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        setRoleWord(out);
        if (settled > target.length) {
          clearInterval(scrambleTimerRef.current);
          setRoleWord(target);
        }
      }, 38);
    };

    const roleTimer = setInterval(() => {
      roleIdxRef.current = (roleIdxRef.current + 1) % roleList.length;
      scrambleTo(roleList[roleIdxRef.current]);
    }, 2600);

    return () => {
      clearInterval(roleTimer);
      clearInterval(scrambleTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return roleWord;
}

export function Hero({ isMobile }: { isMobile: boolean }) {
  const { dict, lang } = useLanguage();
  const sphereRef = useSphereCanvas();
  const roleWord = useRoleScramble(dict.hero.roleList, lang);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  const revTf = loaded ? "translateY(0)" : "translateY(24px)";
  const revOp = loaded ? 1 : 0;

  return (
    <header
      id="top"
      className={styles.hero}
      style={{
        paddingTop: isMobile ? "96px" : "110px",
        paddingLeft: isMobile ? "22px" : "clamp(24px,5vw,90px)",
        paddingRight: isMobile ? "22px" : "clamp(24px,5vw,90px)",
      }}
    >
      <canvas ref={sphereRef} className={styles.sphere} />
      <div className={styles.scrim} />
      <div className={styles.content}>
        <div
          className={styles.reveal}
          style={{ opacity: revOp, transform: revTf, transitionDelay: "0.05s" }}
        >
          <span
            className={styles.eyebrow}
            style={{
              fontSize: isMobile ? "11px" : "clamp(14px,1.4vw,19px)",
              letterSpacing: isMobile ? "0.18em" : "0.3em",
            }}
          >
            {dict.hero.eyebrow}
          </span>
        </div>
        <div
          className={styles.reveal}
          style={{
            opacity: revOp,
            transform: revTf,
            transitionDelay: "0.14s",
            marginTop: "clamp(10px,1.4vh,20px)",
          }}
        >
          <div
            className={styles.roleBadge}
            style={{
              padding: isMobile ? "4px 16px" : "clamp(2px,0.5vh,8px) clamp(16px,1.6vw,30px)",
              minWidth: isMobile ? "auto" : "clamp(240px,34vw,560px)",
            }}
          >
            <span
              className={styles.roleWord}
              style={{ fontSize: isMobile ? "clamp(30px,15vw,58px)" : "clamp(40px,8vw,118px)" }}
            >
              {roleWord}
            </span>
          </div>
        </div>
        <div
          className={styles.engineerRow}
          style={{
            gap: isMobile ? "14px" : "clamp(16px,2vw,38px)",
            opacity: revOp,
            transform: revTf,
            transitionDelay: "0.22s",
            marginTop: "clamp(10px,1.4vh,20px)",
          }}
        >
          <h1
            className={styles.engineer}
            style={{ fontSize: isMobile ? "clamp(34px,15vw,58px)" : "clamp(54px,10vw,148px)" }}
          >
            {dict.hero.engineer}
          </h1>
          <span className={styles.rule} />
        </div>
        <p
          className={`${styles.tagline} ${styles.reveal}`}
          style={{ opacity: revOp, transform: revTf, transitionDelay: "0.34s" }}
        >
          {dict.hero.tagline}
        </p>
      </div>
      <a href="#projects" className={styles.scrollCue}>
        <span>{dict.hero.scroll}</span>
        <span className={styles.arrowBob}>↓</span>
      </a>
    </header>
  );
}
