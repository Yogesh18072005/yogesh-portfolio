"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
const COUNT = 980;

function sampleScene(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void): Point[] {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#000";
  ctx.fillStyle = "#000";
  ctx.lineWidth = 3;
  draw(ctx, canvas.width, canvas.height);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const points: Point[] = [];
  for (let y = 0; y < canvas.height; y += 5) {
    for (let x = 0; x < canvas.width; x += 5) {
      const i = (y * canvas.width + x) * 4;
      if (pixels[i] < 100) points.push({ x: x / canvas.width, y: y / canvas.height });
    }
  }
  if (points.length <= COUNT) return points;
  const sampled: Point[] = [];
  const stride = points.length / COUNT;
  for (let i = 0; i < COUNT; i++) sampled.push(points[Math.floor(i * stride)]);
  return sampled;
}

function scenes() {
  const identity = sampleScene((ctx) => {
    // A luminous idea-core: layered crystalline petals converging on a bright centre.
    // It represents curiosity turning into a connected technical idea, not a name/logo.
    ctx.lineWidth = 5;
    const cx = 450, cy = 350;
    for (let ring = 0; ring < 4; ring++) {
      const rx = 92 + ring * 38;
      const ry = 118 + ring * 25;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, (ring - 1.5) * 0.22, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const x1 = cx + Math.cos(angle) * 58;
      const y1 = cy + Math.sin(angle) * 76;
      const x2 = cx + Math.cos(angle + 0.38) * 255;
      const y2 = cy + Math.sin(angle + 0.38) * 205;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx + Math.cos(angle + 0.8) * 330, cy + Math.sin(angle + 0.8) * 260, x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x2, y2, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 68, 0, Math.PI * 2);
    ctx.stroke();
  });
  const network = sampleScene((ctx) => {
    const nodes = [
      [190, 190], [360, 130], [545, 190], [700, 310],
      [545, 440], [360, 500], [190, 440], [360, 315], [545, 315],
    ];
    const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[0,7],[1,7],[2,8],[7,8],[8,3],[8,4],[7,5]];
    edges.forEach(([a,b]) => { ctx.beginPath(); ctx.moveTo(nodes[a][0], nodes[a][1]); ctx.lineTo(nodes[b][0], nodes[b][1]); ctx.stroke(); });
    nodes.forEach(([x,y], i) => { ctx.beginPath(); ctx.arc(x,y,i===7||i===8?23:15,0,Math.PI*2); ctx.fill(); });
  });
  const projects = sampleScene((ctx) => {
    // Three distinct product marks: a video frame, an insight pulse, and a vertical clip.
    ctx.lineWidth = 9;
    ctx.strokeRect(90, 190, 190, 145);
    ctx.beginPath(); ctx.moveTo(165,225); ctx.lineTo(165,300); ctx.lineTo(225,262); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(355,330); ctx.lineTo(395,280); ctx.lineTo(440,300); ctx.lineTo(500,205); ctx.lineTo(550,235); ctx.stroke();
    [355,395,440,500,550].forEach((x,i)=>{ctx.beginPath();ctx.arc(x,[330,280,300,205,235][i],9,0,Math.PI*2);ctx.fill();});
    ctx.strokeRect(645, 165, 125, 220);
    ctx.beginPath(); ctx.moveTo(675,215); ctx.lineTo(740,215); ctx.moveTo(675,245); ctx.lineTo(740,245); ctx.moveTo(675,275); ctx.lineTo(725,275); ctx.stroke();
    ctx.beginPath(); ctx.arc(707,345,17,0,Math.PI*2); ctx.stroke();
  });
  const potential = sampleScene((ctx) => {
    ctx.lineWidth = 3;
    [65,105,145,185,225].forEach((r) => { ctx.beginPath(); ctx.ellipse(450,350,r*1.65,r,0,0,Math.PI*2); ctx.stroke(); });
    for (let i=0;i<28;i++) {
      const a=(i/28)*Math.PI*2;
      const x=450+Math.cos(a)*340, y=350+Math.sin(a)*220;
      ctx.beginPath();ctx.moveTo(450,350);ctx.lineTo(x,y);ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();
    }
  });
  return [identity, network, projects, potential];
}

export default function HomeParticleWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shapes = scenes();
    let width = 0, height = 0, frame = 0, progress = 0;
    let pointer = { x: -1000, y: -1000 };
    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: 0.5 + Math.sin(i * 12.9898) * 0.04,
      y: 0.5 + Math.cos(i * 4.1414) * 0.04,
      seed: i * 2.399,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const stagePositions = () => {
      const els = ["understand","plan","build","improve"].map(id => document.querySelector<HTMLElement>(`[data-scroll-stage="${id}"]`)).filter(Boolean) as HTMLElement[];
      return els.map(el => Math.max(0, el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * 0.45 - window.innerHeight * 0.5));
    };
    let positions = stagePositions();
    const getProgress = () => {
      positions = stagePositions();
      const y = window.scrollY;
      if (positions.length < 2) return 0;
      if (y <= positions[0]) return 0;
      for (let i=0;i<positions.length-1;i++) {
        if (y <= positions[i+1]) {
          const span = Math.max(1, positions[i+1]-positions[i]);
          return i + (y-positions[i])/span;
        }
      }
      return positions.length-1;
    };
    const draw = () => {
      if (!ctx || !width || !height) return;
      ctx.clearRect(0,0,width,height);
      const maxScene = shapes.length-1;
      const p = Math.max(0,Math.min(maxScene,progress));
      const a = Math.floor(p), b = Math.min(maxScene,a+1), mix = p-a;
      const left = width > 760 ? width*0.72 : width*0.5;
      const scale = Math.min(width*0.00096, height*0.00102, 0.94);
      const originX = left - 450*scale;
      const originY = height*0.5 - 350*scale;
      const s1=shapes[a], s2=shapes[b];
      for(let i=0;i<COUNT;i++) {
        const p1=s1[i % s1.length] || {x:0.5,y:0.5};
        const p2=s2[i % s2.length] || p1;
        const tx=p1.x+(p2.x-p1.x)*mix, ty=p1.y+(p2.y-p1.y)*mix;
        const particle=particles[i];
        const x=originX+tx*900*scale, y=originY+ty*700*scale;
        const easing = reduced.matches ? 1 : 0.075;
        particle.x += (x-particle.x)*easing;
        particle.y += (y-particle.y)*easing;
        const distance=Math.hypot(x-pointer.x,y-pointer.y);
        const repel=distance<90 && !reduced.matches ? (90-distance)/90*8 : 0;
        const angle=Math.atan2(y-pointer.y,x-pointer.x);
        const px=particle.x+Math.cos(angle)*repel, py=particle.y+Math.sin(angle)*repel;
        const alpha=0.62 + (i%5)*0.075;
        ctx.fillStyle = i%6===0 ? `rgba(105,65,210,${alpha})` : `rgba(26,78,112,${alpha})`;
        ctx.beginPath();
        ctx.arc(px,py, i%9===0?2.8:1.8,0,Math.PI*2);
        ctx.fill();
      }
      canvas.dataset.scene = String(Math.round(p));
      const moving = particles.some((particle,i) => {
        const p1=s1[i % s1.length] || {x:.5,y:.5};
        const p2=s2[i % s2.length] || p1;
        const tx=originX+(p1.x+(p2.x-p1.x)*mix)*900*scale;
        const ty=originY+(p1.y+(p2.y-p1.y)*mix)*700*scale;
        return Math.abs(particle.x-tx)+Math.abs(particle.y-ty)>1.2;
      });
      if (moving && !reduced.matches) frame=window.requestAnimationFrame(draw);
      else frame=0;
    };
    const update = () => {
      const next = reduced.matches ? Math.round(getProgress()) : getProgress();
      progress=next;
      if (!frame) frame=window.requestAnimationFrame(draw);
    };
    const onPointer=(event:PointerEvent)=>{pointer={x:event.clientX,y:event.clientY}; if(!frame) frame=window.requestAnimationFrame(draw);};
    const onLeave=()=>{pointer={x:-1000,y:-1000};};
    resize();
    update();
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",resize);
    window.addEventListener("pointermove",onPointer,{passive:true});
    window.addEventListener("pointerleave",onLeave);
    reduced.addEventListener("change",update);
    return ()=>{
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",resize);
      window.removeEventListener("pointermove",onPointer);
      window.removeEventListener("pointerleave",onLeave);
      reduced.removeEventListener("change",update);
      if(frame) window.cancelAnimationFrame(frame);
    };
  },[]);
  return <canvas ref={canvasRef} className="home-particle-world" aria-hidden="true" />;
}
