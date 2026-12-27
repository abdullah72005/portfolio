"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "./Snail.module.css";

/*
  The pixel snail from the GitHub profile chart. Same size and speed everywhere.
  He wanders, stops to look around, and walks towards the cursor when it is near his line.
  Come too close and he hides, then peeks out once you hold still.

  Keep it to one on the first line of a page, one on the last, and the one in the skills box.
*/

const PX = 3; // one art pixel
const W = 13 * PX;
const H = 8 * PX;
const TICK = 110; // ms per step of one art pixel

// o shell, x spiral, b body, e eyes
const FRAMES = {
  stand: [
    "..........e.e",
    "...oooo...e.e",
    "..ooxxoo..b.b",
    ".ooxooxoo.bbb",
    ".ooxoxxoo.bbb",
    ".oooxoooobbb.",
    "..oooooobbbb.",
    "bbbbbbbbbbb..",
  ],
  step: [
    "...oooo......",
    "..ooxxoo..e.e",
    ".ooxooxoo.e.e",
    ".ooxoxxoo.bbb",
    ".oooxoooo.bbb",
    "..oooooobbbb.",
    "..bbbbbbbbbb.",
    ".bbbbbbbbbb..",
  ],
  // looking back over his shoulder
  look: [
    ".........e.e.",
    "...oooo..e.e.",
    "..ooxxoo..b.b",
    ".ooxooxoo.bbb",
    ".ooxoxxoo.bbb",
    ".oooxoooobbb.",
    "..oooooobbbb.",
    "bbbbbbbbbbb..",
  ],
  peek: [
    ".............",
    "...oooo......",
    "..ooxxoo.....",
    ".ooxooxoo....",
    ".ooxoxxoo.e.e",
    ".oooxoooo.e.e",
    "..oooooo.bbb.",
    "..bbbbbbbbb..",
  ],
  hide: [
    ".............",
    ".............",
    "...oooo......",
    "..ooxxoo.....",
    ".ooxooxoo....",
    ".ooxoxxoo....",
    ".oooxoooo....",
    "..oooooo.....",
  ],
};
type Frame = keyof typeof FRAMES;

const path = (rows: string[], ch: string) =>
  rows.flatMap((row, y) => [...row].map((c, x) => (c === ch ? `M${x} ${y}h1v1h-1z` : ""))).join("");
const ART = (Object.keys(FRAMES) as Frame[]).map((name) => ({
  name,
  layers: (["b", "e", "o", "x"] as const).map((ch) => ({ ch, d: path(FRAMES[name], ch) })),
}));

const mouse = { x: -9999, y: -9999, moved: 0 };
let users = 0;
const track = (e: PointerEvent) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.moved = performance.now();
};

/** `walk` puts him on the top edge of his parent (which needs position: relative), starting at 0 to 1 along it. */
export function Snail({ walk }: { walk?: number }) {
  const rtl = useLanguage().lang === "ar";
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const walkerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const line = lineRef.current;
    const walker = walkerRef.current;
    if (!line || !walker) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const room = () => Math.max(0, line.clientWidth - W);

    let heading = rtl ? -1 : 1;
    let x = walk === undefined ? 0 : (rtl ? 1 - walk : walk) * room();
    let ticks = 0;
    let hiding = 0;
    let resting = 0;

    const draw = (frame: Frame, walking = false) => {
      walker.dataset.frame = frame;
      walker.dataset.walking = String(walking);
      if (walk !== undefined) walker.style.transform = `translateX(${Math.round(x)}px) scaleX(${heading})`;
    };
    draw("stand");
    if (still) return;

    const tick = () => {
      ticks++;
      x = Math.min(x, room());
      const box = walker.getBoundingClientRect();
      const dx = mouse.x - (box.left + box.width / 2);
      const dy = mouse.y - (box.top + box.height / 2);
      const near = Math.hypot(dx, dy) < 58;
      const since = performance.now() - mouse.moved;

      if (near && since < 250) hiding = 18;
      if (hiding > 0) {
        hiding--;
        return draw(hiding > 9 ? "hide" : "peek");
      }
      if (walk === undefined) return draw(ticks % 40 < 6 ? "look" : "stand");

      const curious = Math.abs(dy) < 260 && since < 8000;
      if (curious) {
        if (Math.abs(dx) > PX) heading = Math.sign(dx);
        if (near || Math.abs(dx) < 24) return draw("stand");
      } else if (resting > 0) {
        resting--;
        return draw(resting % 14 > 6 ? "look" : "stand");
      } else if (ticks > 60 && Math.random() < 0.008) {
        resting = 28;
      }

      const next = x + heading * PX * (curious ? 1.5 : 1);
      const max = room();
      x = Math.min(max, Math.max(0, next));
      if (next !== x) {
        if (curious) return draw("stand"); // end of the line, he just stares
        heading = -heading;
      }
      draw(ticks % 4 < 2 ? "step" : "stand", true);
    };

    // only awake while he is on screen
    let timer: ReturnType<typeof setInterval> | undefined;
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      timer = entry.isIntersecting ? setInterval(tick, TICK) : undefined;
    });
    seen.observe(line); // not the walker: if the line shrinks he can be clipped out of view, and he has to walk back
    if (users++ === 0) {
      window.addEventListener("pointermove", track, { passive: true });
      window.addEventListener("pointerdown", track, { passive: true });
    }
    return () => {
      clearInterval(timer);
      seen.disconnect();
      if (--users === 0) {
        window.removeEventListener("pointermove", track);
        window.removeEventListener("pointerdown", track);
      }
    };
  }, [walk, rtl]);

  return (
    <span ref={lineRef} className={walk === undefined ? styles.sitting : styles.line} aria-hidden="true">
      <span ref={walkerRef} className={styles.snail} data-frame="stand">
        <svg width={W} height={H} viewBox="0 0 13 8" shapeRendering="crispEdges">
          {ART.map(({ name, layers }) => (
            <g key={name} className={styles[name]}>
              {layers.map(({ ch, d }) => d && <path key={ch} className={styles[ch]} d={d} />)}
            </g>
          ))}
        </svg>
      </span>
    </span>
  );
}
