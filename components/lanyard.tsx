"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

/** Resting strap length in px, from the hook to the card's clip. */
const STRAP = 56;
/** Spring pull back to rest, and how quickly the bounce dies away. */
const STIFFNESS = 60;
const DAMPING = 7;
/** Fastest throw we keep, in px per second. */
const MAX_SPEED = 4200;

type Motion = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dragging: boolean;
  grabX: number;
  grabY: number;
  lastX: number;
  lastY: number;
  lastT: number;
  frame: number;
  calm: boolean;
};

/**
 * The hero ID card on its lanyard. It drops in on load, and you can grab it,
 * swing it about or throw it: a spring always brings it back to the hook.
 */
export function Lanyard({ children }: { children: ReactNode }) {
  const strapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    grabX: 0,
    grabY: 0,
    lastX: 0,
    lastY: 0,
    lastT: 0,
    frame: 0,
    calm: false,
  });

  function paint() {
    const m = motion.current;
    const length = Math.hypot(m.x, STRAP + m.y);
    const angle = Math.atan2(m.x, STRAP + m.y);
    // A little extra tilt from sideways speed makes the card feel like it has weight.
    const tilt = Math.max(-0.35, Math.min(0.35, -m.vx * 0.00012));
    if (strapRef.current) {
      strapRef.current.style.height = `${length}px`;
      strapRef.current.style.transform = `rotate(${-angle}rad)`;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = `translate(${m.x}px, ${m.y}px) rotate(${-angle + tilt}rad)`;
    }
  }

  function step(time: number) {
    const m = motion.current;
    const dt = Math.min(0.032, (time - m.lastT) / 1000 || 0.016);
    m.lastT = time;
    if (!m.dragging) {
      const damping = m.calm ? 2 * Math.sqrt(STIFFNESS) : DAMPING;
      m.vx += (-STIFFNESS * m.x - damping * m.vx) * dt;
      m.vy += (-STIFFNESS * m.y - damping * m.vy) * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (Math.abs(m.x) + Math.abs(m.y) < 0.3 && Math.abs(m.vx) + Math.abs(m.vy) < 3) {
        m.x = m.y = m.vx = m.vy = 0;
        paint();
        m.frame = 0;
        return;
      }
    }
    paint();
    m.frame = requestAnimationFrame(step);
  }

  function run() {
    const m = motion.current;
    if (m.frame) return;
    m.lastT = performance.now();
    m.frame = requestAnimationFrame(step);
  }

  useEffect(() => {
    const m = motion.current;
    m.calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: number | undefined;
    if (!m.calm) {
      // Start above the hook and let the spring drop it into place.
      m.y = -420;
      m.x = -30;
      paint();
      timer = window.setTimeout(run, 200);
    }
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
    // paint and run only touch refs, so this runs once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const m = motion.current;
    event.currentTarget.setPointerCapture(event.pointerId);
    m.dragging = true;
    m.grabX = event.clientX - m.x;
    m.grabY = event.clientY - m.y;
    m.lastX = event.clientX;
    m.lastY = event.clientY;
    m.lastT = performance.now();
    m.vx = m.vy = 0;
    event.currentTarget.dataset.dragging = "true";
    run();
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const m = motion.current;
    if (!m.dragging) return;
    const now = performance.now();
    const dt = Math.max(0.001, (now - m.lastT) / 1000);
    // Smooth the release speed over the last few moves.
    m.vx = m.vx * 0.6 + ((event.clientX - m.lastX) / dt) * 0.4;
    m.vy = m.vy * 0.6 + ((event.clientY - m.lastY) / dt) * 0.4;
    m.lastX = event.clientX;
    m.lastY = event.clientY;
    m.lastT = now;
    m.x = event.clientX - m.grabX;
    m.y = event.clientY - m.grabY;
    paint();
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    delete event.currentTarget.dataset.dragging;
    if (performance.now() - m.lastT > 80) m.vx = m.vy = 0; // held still before letting go
    const speed = Math.hypot(m.vx, m.vy);
    if (speed > MAX_SPEED) {
      m.vx *= MAX_SPEED / speed;
      m.vy *= MAX_SPEED / speed;
    }
    run();
  }

  return (
    <div className="relative z-20 w-[300px] max-w-full" style={{ paddingTop: STRAP }}>
      <div
        ref={strapRef}
        aria-hidden="true"
        className="absolute top-0 left-1/2 -ml-3.5 w-7 origin-top border-x-2 border-dashed border-accent bg-navy"
        style={{ height: STRAP }}
      />
      <div
        ref={cardRef}
        title="Grab the card and give it a throw"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex origin-top cursor-grab touch-pan-y flex-col items-center select-none data-[dragging=true]:cursor-grabbing"
      >
        <div aria-hidden="true" className="relative z-10 -mt-1 -mb-2.5 h-7 w-10 rounded-[8px_8px_14px_14px] border-4 border-line-strong" />
        {children}
      </div>
    </div>
  );
}
