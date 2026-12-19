"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
const COUNT = 620;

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
  const identity = sampleScene((ctx, w) => {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "800 112px Arial";
    ctx.fillText("YOGESH", w / 2, 300);
    ctx.font = "600 54px Arial";
    ctx.fillText("CHHIKARA", w / 2, 390);
    ctx.beginPath();
    ctx.moveTo(190, 465); ctx.lineTo(710, 465); ctx.stroke();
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
    let current = 0;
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      ctx.clearRect(0,0,width,height);
      const maxScene = shapes.length-1;
      const p = Math.max(0,Math.min(maxScene,progress));
      const a = Math.floor(p), b = Math.min(maxScene,a+1), mix = p-a;
      const left = width > 760 ? width*0.61 : width*0.5;
      const scale = Math.min(width*0.00083, height*0.0009, 0.82);
      const originX = left - 450*scale;
      const originY = height*0.5 - 350*scale;
      const s1=shapes[a], s2=shapes[b];
      for(let i=0;i<COUNT;i++) {
        const p1=s1[i % s1.length] || {x:0.5,y:0.5};
        const p2=s2[i % s2.length] || p1;
        const tx=p1.x+(p2.x-p1.x)*mix, ty=p1.y+(p2.y-p1.y)*mix;
        const particle=particles[i];
        const x=originX+tx*900*scale, y=originY+ty*700*scale;
        const dx=particle.x-x, dy=particle.y-y;
        particle.x += (x-particle.x)*0.075;
        particle.y += (y-particle.y)*0.075;
        const distance=Math.hypot(x-pointer.x,y-pointer.y);
        const repel=distance<90 && !reduced.matches ? (90-distance)/90*8 : 0;
        const angle=Math.atan2(y-pointer.y,x-pointer.x);
        const px=particle.x+Math.cos(angle)*repel, py=particle.y+Math.sin(angle)*repel;
        const alpha=0.32 + (i%5)*0.085;
        ctx.fillStyle = i%7===0 ? `rgba(118,87,216,${alpha})` : `rgba(50,108,138,${alpha})`;
        ctx.beginPath();
        ctx.arc(px,py, i%11===0?2.1:1.25,0,Math.PI*2);
        ctx.fill();
      }
      const targetScene = Math.round(p);
      canvas.dataset.scene = String(targetScene);
      const moving = particles.some((particle,i) => {
        const point=(shapes[targetScene][i % shapes[targetScene].length] || {x:.5,y:.5});
        const tx=originX+point.x*900*scale, ty=originY+point.y*700*scale;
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
