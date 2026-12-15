"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

/** Resting cord length in px, from the reel to the card's clip. */
const STRAP = 40;
/** Height of the badge reel; the cord leaves it at its bottom edge. */
const REEL = 64;
/** The cord starts this far inside the reel's exit, so no gap shows. */
const TUCK = 6;
/** Where the reel hangs from its belt clip, and how far it can swing either way. */
const PIVOT = 8;
const MAX_SWIVEL = 1.1;
/** Spring pull back to rest, and how quickly the bounce dies away. */
const STIFFNESS = 60;
const DAMPING = 11;
/** Fastest throw we keep, in px per second. */
const MAX_SPEED = 2600;
/** How far the card can be pulled from rest before the cord resists, in px. */
const MAX_PULL = 240;
/** The card's clip never rises above this point, just under the reel. */
const MIN_Y = -(STRAP - 12);
/** The card never turns further than this, so it can't flip over. */
const MAX_TURN = 1.1;

/** Keep the card within reach of the reel and below it. */
function constrain(m: { x: number; y: number }) {
  const d = Math.hypot(m.x, m.y);
  if (d > MAX_PULL) {
    // Past the limit the cord stretches only a little, like elastic near its end.
    const eased = Math.min(MAX_PULL + 40, MAX_PULL + (d - MAX_PULL) * 0.15);
    m.x *= eased / d;
    m.y *= eased / d;
  }
  if (m.y < MIN_Y) m.y = MIN_Y;
}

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
 * The hero ID card on its lanyard. It eases in on load (see .lanyard-in in
 * globals.css), and you can grab it, swing it about or throw it: a spring
 * always brings it back to the hook.
 */
export function Lanyard({ children }: { children: ReactNode }) {
  const strapRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);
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
    // Everything is measured from the top centre of the lanyard. The card's
    // clip sits at (ax, ay); the reel hangs from its belt clip at (0, PIVOT).
    const ax = m.x;
    const ay = REEL + STRAP + m.y;
    // The reel swings on its clip to point at the card, within a natural range.
    const swivel = Math.max(-MAX_SWIVEL, Math.min(MAX_SWIVEL, Math.atan2(ax, ay - PIVOT)));
    // The cord leaves from the reel's exit, which moves as the reel swings.
    const reach = REEL - TUCK - PIVOT;
    const ex = reach * Math.sin(swivel);
    const ey = PIVOT + reach * Math.cos(swivel);
    const length = Math.hypot(ax - ex, ay - ey);
    const angle = Math.atan2(ax - ex, ay - ey);
    // A little extra tilt from sideways speed makes the card feel like it has weight.
    const tilt = Math.max(-0.35, Math.min(0.35, -m.vx * 0.00012));
    if (reelRef.current) {
      reelRef.current.style.transform = `rotate(${-swivel}rad)`;
    }
    if (strapRef.current) {
      strapRef.current.style.height = `${length}px`;
      strapRef.current.style.transform = `translate(${ex}px, ${ey - (REEL - TUCK)}px) rotate(${-angle}rad)`;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = `translate(${m.x}px, ${m.y}px) rotate(${Math.max(-MAX_TURN, Math.min(MAX_TURN, -angle + tilt))}rad)`;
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
      if (m.y < MIN_Y) {
        // Bump softly against the reel instead of flying over it.
        m.y = MIN_Y;
        if (m.vy < 0) m.vy *= -0.2;
      }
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
    return () => {
      cancelAnimationFrame(m.frame);
      m.frame = 0;
    };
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
    const px = m.x;
    const py = m.y;
    m.lastX = event.clientX;
    m.lastY = event.clientY;
    m.lastT = now;
    m.x = event.clientX - m.grabX;
    m.y = event.clientY - m.grabY;
    constrain(m);
    // Release speed comes from how the card actually moved, not the pointer,
    // so pulling hard against the cord's limit doesn't fling it on release.
    m.vx = m.vx * 0.6 + ((m.x - px) / dt) * 0.4;
    m.vy = m.vy * 0.6 + ((m.y - py) / dt) * 0.4;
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
    <div className="lanyard-in relative z-20 w-[300px] max-w-full" style={{ paddingTop: REEL + STRAP }}>
      <div
        ref={strapRef}
        aria-hidden="true"
        className="absolute left-1/2 -ml-[1.5px] w-[3px] origin-top rounded-full bg-navy"
        style={{ top: REEL - TUCK, height: STRAP + TUCK }}
      />
      <div ref={reelRef} aria-hidden="true" className="absolute top-0 left-1/2 z-10 -ml-[26px] origin-[26px_8px]">
        <BadgeReel />
      </div>
      <div
        ref={cardRef}
        title="Grab the card and give it a throw"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex origin-top cursor-grab touch-pan-y flex-col items-center select-none data-[dragging=true]:cursor-grabbing"
      >
        <div aria-hidden="true" className="relative z-10 -mt-1 -mb-2.5 h-7 w-10 rounded-[8px_8px_14px_14px] border-4 border-[#98a0ac]" />
        {children}
      </div>
    </div>
  );
}

/** A retractable badge reel: a belt clip on top and a round body the cord pulls out of. */
function BadgeReel() {
  return (
    <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
      <defs>
        <linearGradient id="reel-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f2a4d" />
          <stop offset="1" stopColor="#0c1633" />
        </linearGradient>
        <linearGradient id="reel-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef1f5" />
          <stop offset="1" stopColor="#98a0ac" />
        </linearGradient>
      </defs>
      {/* Belt clip, sitting behind the body. */}
      <rect x="17" y="0" width="18" height="22" rx="4" fill="url(#reel-metal)" />
      <rect x="21" y="4" width="10" height="3" rx="1.5" fill="#c7cdd6" />
      {/* Body. */}
      <circle cx="26" cy="36" r="23" fill="url(#reel-body)" />
      <circle cx="26" cy="36" r="23" stroke="#2348d8" strokeWidth="2" />
      <circle cx="26" cy="36" r="16" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
      {/* Centre cap with a soft highlight. */}
      <circle cx="26" cy="36" r="9" fill="url(#reel-metal)" />
      <circle cx="23.5" cy="33.5" r="3" fill="#ffffff" fillOpacity="0.55" />
      {/* Cord exit at the bottom. */}
      <rect x="21" y="55" width="10" height="7" rx="3" fill="#0c1633" stroke="#2348d8" strokeWidth="1.5" />
    </svg>
  );
}
