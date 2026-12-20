"use client";

import { useEffect, useRef } from "react";

type Point3 = { x: number; y: number; z: number; size: number; phase: number; hue: number };
type Vec3 = { x: number; y: number; z: number };
const COUNT = 1450;
const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const seeded = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

function shellPoint(i: number, total: number, rx: number, ry: number, rz: number, yOffset = 0): Vec3 {
  const u = (i + 0.5) / total;
  const v = seeded(i + total * 3);
  const y = 1 - 2 * u;
  const ring = Math.sqrt(Math.max(0, 1 - y * y));
  const angle = i * 2.399963229728653 + v * 0.12;
  return { x: Math.cos(angle) * ring * rx, y: y * ry + yOffset, z: Math.sin(angle) * ring * rz };
}

function linePoint(i: number, total: number, a: Vec3, b: Vec3, spread = 0.012): Vec3 {
  const t = (i + seeded(i + 91) * 0.8) / total;
  return {
    x: mix(a.x, b.x, t) + (seeded(i + 4) - 0.5) * spread,
    y: mix(a.y, b.y, t) + (seeded(i + 8) - 0.5) * spread,
    z: mix(a.z, b.z, t) + (seeded(i + 12) - 0.5) * spread,
  };
}

function robotPoint(i: number): Vec3 {
  const band = i % 10;
  const n = Math.floor(i / 10);
  const total = Math.ceil(COUNT / 10);
  if (band <= 3) return shellPoint(n, total, 0.37, 0.34, 0.27, -0.30); // head shell
  if (band === 4) return shellPoint(n, total, 0.29, 0.15, 0.23, -0.58); // jaw
  if (band === 5) return shellPoint(n, total, 0.43, 0.36, 0.22, 0.47); // shoulders / torso
  if (band === 6) {
    const side = n % 2 ? 1 : -1;
    const t = seeded(n + 40);
    const a = { x: side * 0.34, y: 0.36, z: 0 };
    const b = { x: side * (0.68 + t * 0.06), y: 0.88 - t * 0.24, z: 0.02 };
    return linePoint(n, total, a, b, 0.12);
  }
  if (band === 7) {
    const side = n % 2 ? 1 : -1;
    const t = seeded(n + 80);
    return shellPoint(n, total, 0.10, 0.15, 0.12, 0.88 + t * 0.08).x
      ? { ...shellPoint(n, total, 0.10, 0.15, 0.12, 0.88), x: side * (0.66 + Math.abs(shellPoint(n, total, 0.10, 0.15, 0.12, 0.88).x)) }
      : { x: side * 0.7, y: 0.88, z: 0 };
  }
  if (band === 8) {
    const side = n % 2 ? 1 : -1;
    const eye = { x: side * 0.145, y: -0.30, z: 0.255 };
    const angle = seeded(n + 130) * TAU;
    return { x: eye.x + Math.cos(angle) * 0.065, y: eye.y + Math.sin(angle) * 0.047, z: eye.z + 0.018 };
  }
  const angle = seeded(n + 180) * TAU;
  return { x: Math.cos(angle) * 0.13, y: -0.49 + Math.sin(angle) * 0.025, z: 0.265 };
}

function activePoint(i: number): Vec3 {
  const p = robotPoint(i);
  // Fine neural traces radiate from the temples and chest once the robot wakes.
  if (i % 10 === 8 || i % 10 === 9) return { ...p, z: p.z + 0.045 };
  const t = seeded(i + 701);
  if (t > 0.72) {
    const side = i % 2 ? 1 : -1;
    const a = { x: side * 0.18, y: -0.28, z: 0.25 };
    const b = { x: side * (0.32 + t * 0.28), y: 0.18 + t * 0.55, z: 0.12 };
    return linePoint(i, COUNT, a, b, 0.018);
  }
  return p;
}

function buildPoint(i: number): Vec3 {
  const p = robotPoint(i);
  const side = i % 2 ? 1 : -1;
  // One arm extends toward a small floating component: the robot is building, not posing.
  if (i % 10 === 6 || i % 10 === 7) {
    const t = seeded(i + 911);
    const a = { x: side * 0.34, y: 0.36, z: 0 };
    const b = { x: side * (0.90 + t * 0.06), y: -0.12 + t * 0.10, z: 0.08 };
    return linePoint(i, COUNT, a, b, 0.075);
  }
  if (i % 10 === 5 && seeded(i + 333) > 0.78) {
    const angle = seeded(i + 555) * TAU;
    return { x: 0.95 + Math.cos(angle) * 0.13, y: -0.04 + Math.sin(angle) * 0.13, z: 0.08 + Math.sin(angle * 2) * 0.08 };
  }
  return p;
}

function scatterPoint(i: number): Vec3 {
  const angle = seeded(i + 2001) * TAU;
  const radius = 0.45 + seeded(i + 2011) * 1.15;
  return {
    x: Math.cos(angle) * radius * 1.15,
    y: (seeded(i + 2021) - 0.5) * 2.2,
    z: Math.sin(angle) * radius * 0.85,
  };
}

export default function HomeParticleWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles: Point3[] = Array.from({ length: COUNT }, (_, i) => ({
      ...scatterPoint(i), size: 0.7 + seeded(i + 19) * 1.45,
      phase: seeded(i + 39) * TAU, hue: seeded(i + 59),
    }));
    const destinations = Array.from({ length: COUNT }, (_, i) => ({
      scattered: scatterPoint(i), robot: robotPoint(i), awake: activePoint(i), building: buildPoint(i),
    }));
    let width = 0, height = 0, frame = 0, lastDraw = 0;
    let scrollTarget = 0, scrollProgress = 0, pointerX = 0, pointerY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px"; canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    };

    const readScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollTarget = clamp(window.scrollY / max, 0, 1);
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    const stagePoint = (i: number, progress: number): Vec3 => {
      const d = destinations[i];
      if (progress < 0.22) {
        const t = clamp(progress / 0.22, 0, 1);
        return { x: mix(d.scattered.x, d.robot.x, t), y: mix(d.scattered.y, d.robot.y, t), z: mix(d.scattered.z, d.robot.z, t) };
      }
      if (progress < 0.53) {
        const t = clamp((progress - 0.22) / 0.31, 0, 1);
        return { x: mix(d.robot.x, d.awake.x, t), y: mix(d.robot.y, d.awake.y, t), z: mix(d.robot.z, d.awake.z, t) };
      }
      const t = clamp((progress - 0.53) / 0.34, 0, 1);
      return { x: mix(d.awake.x, d.building.x, t), y: mix(d.awake.y, d.building.y, t), z: mix(d.awake.z, d.building.z, t) };
    };

    const render = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      const mobile = width < 760;
      const progress = scrollProgress;
      const yaw = -0.12 + progress * 0.34;
      const pitch = 0.10 + Math.sin(progress * Math.PI) * 0.055;
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw), cosX = Math.cos(pitch), sinX = Math.sin(pitch);
      const focal = Math.min(width, height) * (mobile ? 0.92 : 1.02);
      const centerX = width * (mobile ? 0.5 : 0.73) + (pointerX - width * 0.5) * 0.012;
      const centerY = height * 0.52 + (pointerY - height * 0.5) * 0.01;
      const scale = Math.min(width, height) * (mobile ? 0.30 : 0.36);
      const projected: Array<{ x: number; y: number; z: number; size: number; alpha: number; hue: number }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const target = stagePoint(i, progress);
        const drift = reduced.matches ? 0 : Math.sin(p.phase + progress * 5) * 0.012;
        const x = target.x + drift, y = target.y + Math.cos(p.phase + progress * 4) * 0.009, z = target.z;
        const rx = x * cosY - z * sinY;
        const rz = x * sinY + z * cosY;
        const ry = y * cosX - rz * sinX;
        const depth = rz * cosX + y * sinX + 3.2;
        const perspective = focal / Math.max(1.1, depth);
        projected.push({
          x: centerX + rx * scale * perspective / focal,
          y: centerY + ry * scale * perspective / focal,
          z: depth,
          size: p.size * clamp(perspective / 170, 0.55, 1.55),
          alpha: clamp(0.95 - depth * 0.16, 0.24, 0.78),
          hue: p.hue,
        });
      }

      projected.sort((a, b) => b.z - a.z);
      // Restrained neural links appear only after the robot has assembled.
      if (progress > 0.43) {
        const strength = clamp((progress - 0.43) / 0.22, 0, 1);
        ctx.lineWidth = 0.7;
        for (let i = 0; i < projected.length - 1; i += 19) {
          const a = projected[i], b = projected[Math.min(projected.length - 1, i + 8)];
          ctx.strokeStyle = `rgba(91, 66, 165, ${0.12 * strength})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }

      for (const p of projected) {
        const active = progress > 0.43 && p.hue > 0.72;
        ctx.beginPath();
        ctx.fillStyle = active ? `rgba(110, 82, 192, ${p.alpha})` : `rgba(49, 91, 123, ${p.alpha})`;
        ctx.arc(p.x, p.y, Math.max(0.6, p.size), 0, TAU);
        ctx.fill();
      }
    };

    const animate = (time: number) => {
      frame = 0;
      if (time - lastDraw < 15 && !reduced.matches) { frame = window.requestAnimationFrame(animate); return; }
      lastDraw = time;
      const delta = scrollTarget - scrollProgress;
      scrollProgress += reduced.matches ? delta : delta * 0.085;
      render();
      if (!reduced.matches && Math.abs(delta) > 0.0007) frame = window.requestAnimationFrame(animate);
    };

    const onPointer = (event: PointerEvent) => {
      pointerX = event.clientX; pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };

    resize(); readScroll();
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
