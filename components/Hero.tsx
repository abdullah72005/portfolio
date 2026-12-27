"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { Snail } from "@/components/Snail";
import styles from "./Hero.module.css";

const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#/<>_=:";

function useSphereCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const SCALE = 1 / 8; // it is only soft light, so a small canvas stretched up looks the same
    let w = 0,
      h = 0;
    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = Math.ceil(w * SCALE);
      c.height = Math.ceil(h * SCALE);
    };
    resize();

    const cols: [number, number, number][] = [
      [58, 74, 38],
      [96, 104, 46],
      [44, 62, 52],
      [120, 96, 48],
      [52, 70, 84],
      [74, 88, 40],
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
    const paint = () => {
      // clear before scaling: the canvas is rounded up, so w and h stop just short of its last column
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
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
    };
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 32) return;
      t += Math.min(0.02, (now - last) * 0.00025);
      last = now;
      paint();
    };
    paint();
    const onResize = () => {
      resize();
      paint();
    };
    window.addEventListener("resize", onResize);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    seen.observe(c);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return ref;
}

function useRoleScramble(roleList: string[]) {
  const [roleWord, setRoleWord] = useState(roleList[0]);
  const [target, setTarget] = useState(roleList[0]);
  const roleIdxRef = useRef(0);
  const scrambleTimerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
            out += SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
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
      setTarget(roleList[roleIdxRef.current]);
      scrambleTo(roleList[roleIdxRef.current]);
    }, 2600);

    return () => {
      clearInterval(roleTimer);
      clearInterval(scrambleTimerRef.current);
    };
     
  }, [roleList]);

  return [roleWord, target];
}

export function Hero() {
  const { dict, lang } = useLanguage();
  const sphereRef = useSphereCanvas();
  const [roleWord, target] = useRoleScramble(dict.hero.roleList);
  const sizerRef = useRef<HTMLSpanElement | null>(null);
  const [wordWidth, setWordWidth] = useState<number>();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  // The box follows the width of the word it is heading for, not of the scrambled letters.
  useEffect(() => {
    const sizer = sizerRef.current;
    if (!sizer) return;
    const measure = new ResizeObserver(() => setWordWidth(Math.ceil(sizer.getBoundingClientRect().width)));
    measure.observe(sizer);
    return () => measure.disconnect();
  }, []);

  const rev = (delay: number) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? "none" : "translateY(24px)",
    transitionDelay: `${delay}s`,
  });

  const badge = (
    <span key="badge" className={styles.roleBadge} style={rev(0.14)} aria-hidden="true">
      <span className={styles.roleWord} style={{ width: wordWidth }}>
        {roleWord}
      </span>
      <span ref={sizerRef} className={`${styles.roleWord} ${styles.sizer}`}>
        {target}
      </span>
    </span>
  );
  const engineer = (
    <span key="engineer" className={styles.engineerRow} style={rev(0.22)} aria-hidden="true">
      <span className={styles.engineer}>{dict.hero.engineer}</span>
      <span className={styles.rule}>
        <Snail walk={0} />
      </span>
    </span>
  );

  return (
    <header
      id="top"
      className={styles.hero}
    >
      <canvas ref={sphereRef} className={styles.sphere} />
      <div className={styles.scrim} />
      <div className={styles.content}>
        <p className={styles.name} style={rev(0.05)}>
          {dict.hero.eyebrow}
        </p>
        <h1 className={styles.heading} aria-label={dict.hero.title}>
          {/* English reads "Backend Engineer", Arabic reads "مهندس Backend" */}
          {lang === "ar" ? [engineer, badge] : [badge, engineer]}
        </h1>
        <p className={styles.tagline} style={rev(0.34)}>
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
