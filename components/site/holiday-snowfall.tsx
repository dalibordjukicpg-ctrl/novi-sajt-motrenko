"use client";

/**
 * Pahulje koje padaju preko cijelog sajta (novogodišnja tema).
 * Canvas preko sadržaja, ne hvata klikove i pauzira kad tab nije vidljiv.
 * Ako korisnik u sistemu traži manje animacija (npr. Windows "Animation effects"
 * isključeno), pahulje i dalje padaju, ali ih je manje i padaju sporije.
 *
 * KONTROLA:
 *  • Broj pahulja  → FLAKES_DESKTOP / FLAKES_MOBILE
 *  • Brzina        → SPEED
 *  • Vidljivost    → boje u drawFlake (sajt je svijetao, pa pahulje imaju blagu sjenku)
 */

import { useEffect, useRef } from "react";

const FLAKES_DESKTOP = 70;
const FLAKES_MOBILE = 32;
const SPEED = 1;

type Flake = {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  rot: number;
  vrot: number;
  crystal: boolean;
  alpha: number;
};

function makeFlake(w: number, h: number, anywhere: boolean): Flake {
  const r = 1.6 + Math.random() * Math.random() * 6;
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -12 - Math.random() * 40,
    r,
    vy: (0.35 + r * 0.12 + Math.random() * 0.35) * SPEED,
    sway: 0.3 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI,
    vrot: (Math.random() - 0.5) * 0.01,
    crystal: r > 3.6,
    alpha: 0.65 + Math.random() * 0.35,
  };
}

function drawFlake(ctx: CanvasRenderingContext2D, f: Flake) {
  ctx.save();
  ctx.globalAlpha = f.alpha;
  ctx.translate(f.x, f.y);
  ctx.shadowColor = "rgba(70, 100, 150, 0.6)";
  ctx.shadowBlur = 4;

  if (!f.crystal) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, f.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(150, 175, 210, 0.55)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  } else {
    // Šestokraka pahulja
    ctx.rotate(f.rot);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(1, f.r / 4);
    ctx.lineCap = "round";
    const L = f.r * 1.7;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -L);
      ctx.moveTo(0, -L * 0.55);
      ctx.lineTo(L * 0.28, -L * 0.8);
      ctx.moveTo(0, -L * 0.55);
      ctx.lineTo(-L * 0.28, -L * 0.8);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function HolidaySnowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const base = w < 768 ? FLAKES_MOBILE : FLAKES_DESKTOP;
      const target = reduceMotion ? Math.round(base * 0.5) : base;
      if (flakes.length > target) flakes = flakes.slice(0, target);
      while (flakes.length < target) flakes.push(makeFlake(w, h, true));
    };

    const drawAll = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) drawFlake(ctx, f);
    };

    const tick = (now: number) => {
      // dt normalizovan na 60 fps, ograničen da pahulje ne "skoče" poslije pauze
      const dt = Math.min((now - last) / 16.67, 3) * (reduceMotion ? 0.5 : 1);
      last = now;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.012 * dt;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.sway * 0.5 * dt;
        f.rot += f.vrot * dt;
        if (f.y > h + 12 || f.x < -20 || f.x > w + 20) flakes[i] = makeFlake(w, h, false);
      }
      drawAll();
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    resize();
    start();

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[300] select-none"
    />
  );
}
