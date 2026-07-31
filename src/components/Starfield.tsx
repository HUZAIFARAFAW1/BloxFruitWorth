"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
};

type ShootingStar = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
};

export default function Starfield({
  density = 0.00018,
  className = "",
  interactive = true,
}: {
  density?: number;
  className?: string;
  interactive?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let stars: Star[] = [];
    const shooting: ShootingStar[] = [];
    let w = 0;
    let h = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor(w * h * density);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 1.6,
      }));
    };

    const spawnShootingStar = () => {
      const fromLeft = Math.random() > 0.5;
      const startX = fromLeft ? -50 : w + 50;
      const startY = Math.random() * h * 0.45;
      const angle = fromLeft ? Math.PI / 4 + (Math.random() - 0.5) * 0.3 : Math.PI - Math.PI / 4 + (Math.random() - 0.5) * 0.3;
      const speed = 6 + Math.random() * 5;
      shooting.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 90 + Math.random() * 60,
      });
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, t - last);
      last = t;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(s.phase + t * 0.001 * s.speed));
        const mx = interactive ? Math.max(0, 1 - Math.hypot(mouseRef.current.x - s.x, mouseRef.current.y - s.y) / 220) : 0;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (1 + mx * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 253, 255, ${tw * 0.85})`;
        ctx.fill();
      }

      if (Math.random() < 0.0035 && shooting.length < 3) spawnShootingStar();

      for (let i = shooting.length - 1; i >= 0; i--) {
        const m = shooting[i];
        m.life += dt;
        m.x += m.vx * (dt / 16.7);
        m.y += m.vy * (dt / 16.7);
        const fade = Math.max(0, 1 - m.life / m.maxLife);
        if (fade <= 0 || m.x < -200 || m.x > w + 200 || m.y > h + 100) {
          shooting.splice(i, 1);
          continue;
        }
        const tailX = m.x - m.vx * 7;
        const tailY = m.y - m.vy * 7;
        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 215, 0, ${fade})`);
        grad.addColorStop(1, "rgba(255, 215, 0, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(m.x, m.y, 2 * fade, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 243, 200, ${fade})`;
        ctx.fill();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    resize();
    window.addEventListener("resize", resize);
    if (interactive) window.addEventListener("mousemove", onMouseMove);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      if (interactive) window.removeEventListener("mousemove", onMouseMove);
    };
  }, [density, interactive]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
