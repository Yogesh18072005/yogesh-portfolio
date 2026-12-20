"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; z: number; size: number; hue: number; phase: number };
const COUNT = 1150;
const TAU = Math.PI * 2;

function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function createParticles(): Particle[] {
  return Array.from({ length: COUNT }, (_, i) => {
    const t = i / COUNT;
    const band = i % 3;
    const angle = t * TAU * 9 + band * 0.72;
    const spread = 0.18 + random(i + 4) * 0.42;
    return {
      x: Math.cos(angle) * spread + (random(i + 10) - 0.5) * 0.18,
      y: Math.sin(angle * 0.72) * (0.24 + random(i + 20) * 0.28) + (random(i + 30) - 0.5) * 0.16,
      z: (random(i + 40) - 0.5) * 1.8,
      size: 0.65 + random(i + 50) * 1.55,
      hue: random(i + 60),
      phase: random(i + 70) * TAU,
    };
  });
}

export default function HomeParticleWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = createParticles();
    let width = 0;
    let height = 0;
    let frame = 0;
    let scrollTarget = 0;
    let scrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let lastDraw = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    const readScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = Math.min(1, Math.max(0, window.scrollY / max));
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const render = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const mobile = width < 760;
      const progress = scrollProgress;
      const yaw = -0.48 + progress * 1.05;
      const pitch = 0.24 + Math.sin(progress * Math.PI) * 0.2;
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch), sinX = Math.sin(pitch);
      const focal = Math.min(width, height) * (mobile ? 0.92 : 1.02);
      const centerX = width * (mobile ? 0.5 : 0.73) + (pointerX - width * 0.5) * 0.018;
      const centerY = height * 0.52 + (pointerY - height * 0.5) * 0.018;
      const depthShift = progress * 0.52;
      const projected: Array<{ x: number; y: number; z: number; size: number; hue: number; alpha: number }> = [];

      for (const p of particles) {
        const drift = reduced.matches ? 0 : Math.sin(p.phase + progress * 5.2) * 0.035;
        let x = p.x + drift;
        let y = p.y + Math.cos(p.phase + progress * 4.1) * 0.025;
        let z = p.z + depthShift;
        const rx = x * cosY - z * sinY;
        const rz = x * sinY + z * cosY;
        const ry = y * cosX - rz * sinX;
        const depth = rz * cosX + y * sinX + 2.7;
        const perspective = focal / Math.max(0.55, depth);
        projected.push({
          x: centerX + rx * perspective * 1.42,
          y: centerY + ry * perspective * 1.42,
          z: depth,
          size: p.size * Math.max(0.45, perspective / 190),
          hue: p.hue,
          alpha: Math.min(0.78, Math.max(0.12, 1.05 - depth * 0.22)),
        });
      }

      projected.sort((a, b) => b.z - a.z);
      for (const p of projected) {
        ctx.beginPath();
        ctx.fillStyle = p.hue > 0.82
          ? `rgba(120, 83, 190, ${p.alpha})`
          : `rgba(49, 91, 123, ${p.alpha})`;
        ctx.arc(p.x, p.y, Math.max(0.55, p.size), 0, TAU);
        ctx.fill();
      }
    };

    const animate = (time: number) => {
      frame = 0;
      if (time - lastDraw < 15 && !reduced.matches) {
        frame = window.requestAnimationFrame(animate);
        return;
      }
      lastDraw = time;
      const delta = scrollTarget - scrollProgress;
      scrollProgress += reduced.matches ? delta : delta * 0.095;
      render();
      if (!reduced.matches && Math.abs(delta) > 0.0008) {
        frame = window.requestAnimationFrame(animate);
      }
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    resize();
    readScroll();
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    reduced.addEventListener("change", readScroll);

    return () => {
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      reduced.removeEventListener("change", readScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="home-particle-world" aria-hidden="true" />;
}
