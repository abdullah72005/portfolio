"use client";

import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { useLanguage } from "@/components/LanguageProvider";
import { Snail } from "@/components/Snail";
import styles from "./Skills.module.css";

type Body = Matter.Body & { _el?: HTMLElement; _w?: number; _h?: number };

const LONG_PRESS_MS = 180;
const MOVE_CANCEL_PX = 8;
const HINT_MS = 8000;

const side = (width: number) => (width < 500 ? 8 : 50);

export function Skills() {
  const { dict } = useLanguage();
  const boxRef = useRef<HTMLDivElement | null>(null);
  const skillEls = useRef<(HTMLSpanElement | null)[]>([]);
  const engineRef = useRef<Matter.Engine | null>(null);
  const runnerRef = useRef<Matter.Runner | null>(null);
  const bodiesRef = useRef<Body[]>([]);
  const [showHint, setShowHint] = useState(true);
  const [layout, setLayout] = useState(0); // goes up when the box changes width, e.g. a rotated phone
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const scheduleHintHide = () => {
    clearTimeout(hintTimerRef.current);
    hintTimerRef.current = setTimeout(() => setShowHint(false), HINT_MS);
  };

  useEffect(() => {
    let cancelled = false;
    const cleanupFns: (() => void)[] = [];

    const init = (tries: number) => {
      if (cancelled) return;
      const box = boxRef.current;
      const els = skillEls.current.filter(Boolean) as HTMLElement[];
      if (!box || els.length === 0) {
        if (tries < 40) setTimeout(() => init(tries + 1), 120);
        return;
      }

      const M = Matter;
      const W = box.clientWidth;
      const H = box.clientHeight;
      const engine = M.Engine.create();
      engine.gravity.x = 0;
      engine.gravity.y = 0;
      const world = engine.world;
      engineRef.current = engine;

      // Thick walls well outside the visible box so a hard fling can't tunnel through
      // before Matter's discrete collision step catches it.
      const t = 200;
      const wall = (x: number, y: number, w: number, h: number) =>
        M.Bodies.rectangle(x, y, w, h, { isStatic: true });
      M.Composite.add(world, [
        wall(W / 2, H + t / 2, W + t * 2, t),
        wall(W / 2, -t / 2, W + t * 2, t),
        wall(-t / 2, H / 2, t, H + t * 2),
        wall(W + t / 2, H / 2, t, H + t * 2),
      ]);

      const bodies: Body[] = [];
      els.forEach((el) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const x = side(W) + Math.random() * Math.max(1, W - side(W) * 2 - w);
        const y = 24 + Math.random() * Math.max(1, H - 70 - h);
        const body = M.Bodies.rectangle(x, y, w, h, {
          chamfer: { radius: 12 },
          restitution: 0.22,
          friction: 0.4,
          frictionAir: 0.045,
          density: 0.0014,
        }) as Body;
        M.Body.setVelocity(body, { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 1.5 });
        M.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);
        body._el = el;
        body._w = w;
        body._h = h;
        bodies.push(body);
        M.Composite.add(world, body);
      });
      bodiesRef.current = bodies;

      // --- Mouse (desktop): Matter's own Mouse/MouseConstraint handles this fine. ---
      const mouse = M.Mouse.create(box);
      const mc = M.MouseConstraint.create(engine, {
        mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });
      M.Events.on(mc, "startdrag", () => {
        setShowHint(false);
        clearTimeout(hintTimerRef.current);
      });
      M.Composite.add(world, mc);

      const onMouseDown = () => {
        box.style.cursor = "grabbing";
      };
      const onMouseUp = () => {
        if (box) box.style.cursor = "grab";
      };
      box.addEventListener("mousedown", onMouseDown);
      window.addEventListener("mouseup", onMouseUp);
      cleanupFns.push(() => box.removeEventListener("mousedown", onMouseDown));
      cleanupFns.push(() => window.removeEventListener("mouseup", onMouseUp));

      // Matter's Mouse also binds wheel + touch handlers on the element and calls
      // preventDefault() on all of them unconditionally. We want mouse-wheel and
      // touch scrolling to behave like normal page scroll, so unbind those and
      // drive touch dragging ourselves below (see the long-press handling).
      const rawMouse = mouse as unknown as {
        element: HTMLElement;
        mousewheel: EventListener;
        mousemove: EventListener;
        mousedown: EventListener;
        mouseup: EventListener;
      };
      rawMouse.element.removeEventListener("wheel", rawMouse.mousewheel);
      rawMouse.element.removeEventListener("touchmove", rawMouse.mousemove);
      rawMouse.element.removeEventListener("touchstart", rawMouse.mousedown);
      rawMouse.element.removeEventListener("touchend", rawMouse.mouseup);

      // --- Touch (mobile): long-press-to-drag so a quick swipe always scrolls. ---
      // A fast swipe anywhere in the box (including over a chip) is left alone and
      // scrolls the page like normal (touch-action: pan-y allows this immediately).
      // Only once the user holds still on a chip for LONG_PRESS_MS do we take over
      // and start dragging it; if they move more than a few px before that fires,
      // the press is treated as a scroll and we back off entirely.
      const findBodyAt = (clientX: number, clientY: number): Body | null => {
        const rect = box.getBoundingClientRect();
        const point = { x: clientX - rect.left, y: clientY - rect.top };
        for (const b of bodies) {
          if (M.Bounds.contains(b.bounds, point) && M.Vertices.contains(b.vertices, point)) {
            return b;
          }
        }
        return null;
      };

      type TouchDrag = {
        body: Body;
        pointerId: number;
        startX: number;
        startY: number;
        lastX: number;
        lastY: number;
        lastT: number;
        vx: number;
        vy: number;
        offsetX: number;
        offsetY: number;
        active: boolean;
        longPressTimer: ReturnType<typeof setTimeout>;
      };
      let touchDrag: TouchDrag | null = null;

      const onTouchStart = (e: TouchEvent) => {
        if (touchDrag) return;
        const touch = e.touches[0];
        if (!touch) return;
        const body = findBodyAt(touch.clientX, touch.clientY);
        if (!body) return;
        const rect = box.getBoundingClientRect();
        const localX = touch.clientX - rect.left;
        const localY = touch.clientY - rect.top;
        const pending: TouchDrag = {
          body,
          pointerId: touch.identifier,
          startX: touch.clientX,
          startY: touch.clientY,
          lastX: localX,
          lastY: localY,
          lastT: performance.now(),
          vx: 0,
          vy: 0,
          offsetX: localX - body.position.x,
          offsetY: localY - body.position.y,
          active: false,
          longPressTimer: setTimeout(() => {
            if (touchDrag === pending) {
              pending.active = true;
              box.style.cursor = "grabbing";
              setShowHint(false);
              clearTimeout(hintTimerRef.current);
            }
          }, LONG_PRESS_MS),
        };
        touchDrag = pending;
      };

      const onTouchMove = (e: TouchEvent) => {
        if (!touchDrag) return;
        const touch = Array.from(e.touches).find((t) => t.identifier === touchDrag!.pointerId);
        if (!touch) return;

        if (!touchDrag.active) {
          const dx = touch.clientX - touchDrag.startX;
          const dy = touch.clientY - touchDrag.startY;
          if (Math.hypot(dx, dy) <= MOVE_CANCEL_PX) return;

          clearTimeout(touchDrag.longPressTimer);
          // touch-action is pan-y, so the browser only ever claims *vertical*
          // scroll gestures natively -- a horizontal-dominant move can never
          // be a scroll, so start dragging immediately instead of waiting out
          // the long-press. This lets a normal continuous grab-and-drag work
          // without the finger having to pause first.
          if (Math.abs(dx) <= Math.abs(dy) * 1.5) {
            touchDrag = null;
            return;
          }
          touchDrag.active = true;
          box.style.cursor = "grabbing";
          setShowHint(false);
          clearTimeout(hintTimerRef.current);
        }

        e.preventDefault();
        const rect = box.getBoundingClientRect();
        const localX = touch.clientX - rect.left;
        const localY = touch.clientY - rect.top;
        const now = performance.now();
        const dt = Math.max(1, now - touchDrag.lastT);
        touchDrag.vx = ((localX - touchDrag.lastX) / dt) * 16.67;
        touchDrag.vy = ((localY - touchDrag.lastY) / dt) * 16.67;
        touchDrag.lastX = localX;
        touchDrag.lastY = localY;
        touchDrag.lastT = now;
        M.Body.setPosition(touchDrag.body, { x: localX - touchDrag.offsetX, y: localY - touchDrag.offsetY });
        M.Body.setVelocity(touchDrag.body, { x: 0, y: 0 });
      };

      const onTouchEnd = () => {
        if (!touchDrag) return;
        clearTimeout(touchDrag.longPressTimer);
        if (touchDrag.active) {
          M.Body.setVelocity(touchDrag.body, { x: touchDrag.vx, y: touchDrag.vy });
          box.style.cursor = "grab";
        }
        touchDrag = null;
      };

      box.addEventListener("touchstart", onTouchStart, { passive: true });
      box.addEventListener("touchmove", onTouchMove, { passive: false });
      box.addEventListener("touchend", onTouchEnd, { passive: true });
      box.addEventListener("touchcancel", onTouchEnd, { passive: true });
      cleanupFns.push(() => box.removeEventListener("touchstart", onTouchStart));
      cleanupFns.push(() => box.removeEventListener("touchmove", onTouchMove));
      cleanupFns.push(() => box.removeEventListener("touchend", onTouchEnd));
      cleanupFns.push(() => box.removeEventListener("touchcancel", onTouchEnd));

      // Safety net: clamp runaway velocity from a hard fling, and teleport back
      // any body that still manages to escape the box bounds.
      const MAX_SPEED = 40;
      M.Events.on(engine, "beforeUpdate", () => {
        for (const b of bodies) {
          const speed = Math.hypot(b.velocity.x, b.velocity.y);
          if (speed > MAX_SPEED) {
            const scale = MAX_SPEED / speed;
            M.Body.setVelocity(b, { x: b.velocity.x * scale, y: b.velocity.y * scale });
          }
        }
      });

      M.Events.on(engine, "afterUpdate", () => {
        for (const b of bodies) {
          if (!b._el) continue;
          const margin = 4;
          if (
            b.position.x < -margin ||
            b.position.x > W + margin ||
            b.position.y < -margin ||
            b.position.y > H + margin
          ) {
            M.Body.setPosition(b, { x: W / 2, y: H / 2 });
            M.Body.setVelocity(b, { x: 0, y: 0 });
            M.Body.setAngularVelocity(b, 0);
          }
          b._el.style.transform = `translate(${b.position.x - (b._w ?? 0) / 2}px, ${
            b.position.y - (b._h ?? 0) / 2
          }px) rotate(${b.angle}rad)`;
        }
      });

      const runner = M.Runner.create();
      runnerRef.current = runner;

      // Runs only while the box is on screen, and starts when it is first seen.
      let demoTimer: ReturnType<typeof setTimeout> | undefined;
      let running = false;
      const seen = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting === running) return;
        running = entry.isIntersecting;
        if (!running) return M.Runner.stop(runner);
        M.Runner.run(runner, engine);
        if (demoTimer) return;
        scheduleHintHide();
        demoTimer = setTimeout(nudge, 900);
      });
      cleanupFns.push(() => seen.disconnect());

      const width = box.clientWidth;
      const onResize = () => box.clientWidth !== width && setLayout((n) => n + 1);
      window.addEventListener("resize", onResize);
      cleanupFns.push(() => window.removeEventListener("resize", onResize));

      // Nudge a couple of chips shortly after load so the box visibly moves on
      // its own -- a cue that these are draggable, not just decorative labels.
      const nudge = () => {
        if (cancelled) return;
        const sample = [...bodies].sort(() => Math.random() - 0.5).slice(0, Math.min(2, bodies.length));
        sample.forEach((b) => {
          const angle = Math.random() * Math.PI * 2;
          const speed = 6 + Math.random() * 3;
          M.Body.setVelocity(b, { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed });
          M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.15);
        });
      };
      seen.observe(box);
      cleanupFns.push(() => clearTimeout(demoTimer));
    };

    init(0);

    return () => {
      cancelled = true;
      cleanupFns.forEach((fn) => fn());
      if (runnerRef.current) Matter.Runner.stop(runnerRef.current);
      if (engineRef.current) Matter.Engine.clear(engineRef.current);
    };
  }, [layout]);

  useEffect(() => () => clearTimeout(hintTimerRef.current), []);

  const resetSkills = () => {
    const box = boxRef.current;
    if (!box || bodiesRef.current.length === 0) return;
    const M = Matter;
    const W = box.clientWidth;
    const Hh = box.clientHeight;
    bodiesRef.current.forEach((b) => {
      M.Body.setPosition(b, { x: side(W) + (b._w ?? 0) / 2 + Math.random() * Math.max(1, W - side(W) * 2 - (b._w ?? 0)), y: 24 + Math.random() * (Hh - 70) });
      M.Body.setVelocity(b, { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 1.5 });
      M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.08);
    });
    setShowHint(true);
    scheduleHintHide();
  };

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.wrap}>
        <h2 data-reveal className={styles.heading}>
          {dict.skills.heading}
        </h2>
        <p data-reveal className={styles.lead}>
          {dict.skills.lead}
        </p>
        <div className={styles.controls}>
          <span className={styles.hint}>{dict.skills.helpHint}</span>
          <button onClick={resetSkills} aria-label="Shuffle skills" className={`${styles.shuffleBtn} tap`}>
            ↻
          </button>
          <span className={`${styles.hint} mouse`}>{dict.skills.dragHint}</span>
          <span className={`${styles.hint} touch`}>{dict.skills.dragHintTouch}</span>
        </div>
        <div ref={boxRef} className={styles.physicsBox}>
          {dict.skills.skillDefs.map((label, i) => (
            <span
              key={label}
              ref={(el) => {
                skillEls.current[i] = el;
              }}
              className={styles.skillChip}
              dir="ltr"
            >
              {label}
            </span>
          ))}
          <span
            ref={(el) => {
              skillEls.current[dict.skills.skillDefs.length] = el;
            }}
            className={styles.snailChip}
          >
            <Snail />
          </span>
          <div
            className={`${styles.dragHint} ${showHint ? styles.dragHintVisible : ""}`}
            aria-hidden="true"
          >
            <svg className={styles.dragHintIcon} viewBox="0 0 64 24" fill="none">
              <path d="M4 12h9m0 0-3.5-3.5M13 12l-3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="32" cy="12" r="6" fill="currentColor" />
              <path d="M60 12h-9m0 0 3.5-3.5M51 12l3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={styles.dragHintLabel}>{dict.skills.tryHint}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
