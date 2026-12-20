"use client";

import { useEffect, useRef } from "react";

type V3 = { x: number; y: number; z: number };
type Particle = V3 & { size: number; phase: number; kind: number; seed: number };
const COUNT = 2600;
const TAU = Math.PI * 2;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const rand = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function ellipsoid(i: number, total: number, rx: number, ry: number, rz: number, y0 = 0, z0 = 0): V3 {
  const u = (i + .5) / total, y = 1 - 2 * u, r = Math.sqrt(Math.max(0, 1 - y * y));
  const a = i * 2.3999632297 + rand(i + total) * .05;
  return { x: Math.cos(a) * r * rx, y: y * ry + y0, z: Math.sin(a) * r * rz + z0 };
}
function segment(i: number, total: number, a: V3, b: V3, spread = .01): V3 {
  const t = (i + rand(i + 93) * .8) / total;
  return { x: mix(a.x,b.x,t)+(rand(i+3)-.5)*spread, y: mix(a.y,b.y,t)+(rand(i+7)-.5)*spread, z: mix(a.z,b.z,t)+(rand(i+11)-.5)*spread };
}
function ringPoint(i: number, total: number, rx: number, ry: number, y: number, z: number, wobble = 0): V3 {
  const a = i / total * TAU;
  return { x: Math.cos(a) * (rx + Math.sin(a * 7) * wobble), y: y + Math.sin(a) * ry, z: z + Math.cos(a * 3) * wobble };
}
function machinePoint(i: number): V3 {
  const group = i % 13, n = Math.floor(i / 13), total = Math.ceil(COUNT / 13), r = rand(n + group * 191);
  // Layered titanium cranial shell and rear armour.
  if (group < 4) {
    const p = ellipsoid(n, total, .39, .47, .30, -.22, -.02);
    const plate = group * .012;
    return { x: p.x * (1 + plate), y: p.y, z: p.z - .035 };
  }
  // Open, exposed internal chassis: a crown-to-neck structural spine.
  if (group === 4) return segment(n,total,{x:0,y:-.02,z:.23},{x:0,y:-.93,z:.12},.045);
  // Central neural core: dense, layered orange particle volume.
  if (group === 5 || group === 6) {
    const p = ellipsoid(n,total,.205,.205,.19,.015,.205);
    return { x:p.x, y:p.y, z:p.z };
  }
  // Precision sensor aperture and concentric titanium retaining rings.
  if (group === 7) return ringPoint(n,total,.255,.155,-.23,.268,.008);
  if (group === 8) return ringPoint(n,total,.305,.205,-.23,.205,.012);
  // Paired side actuator housings and exposed rotary joints.
  if (group === 9) {
    const side = n % 2 ? 1 : -1;
    const p = ellipsoid(Math.floor(n/2),Math.ceil(total/2),.105,.22,.13,-.22,-.02);
    return { x:side*(.34+Math.abs(p.x)), y:p.y, z:p.z };
  }
  // Shoulder frame / upper chassis, deliberately open rather than a human torso.
  if (group === 10) {
    const side = n % 2 ? 1 : -1;
    return segment(n,total,{x:side*.24,y:-.58,z:-.02},{x:side*.57,y:-.88,z:.02},.045);
  }
  // Articulated cable looms and fine neural filaments.
  if (group === 11) {
    const side = n % 2 ? 1 : -1, t = r;
    return segment(n,total,{x:side*.16,y:.02,z:.29},{x:side*(.31+t*.19),y:-.54-t*.22,z:.12},.025);
  }
  // Rear cooling fins / structural ribs.
  const side = n % 2 ? 1 : -1;
  return segment(n,total,{x:side*.27,y:.18,z:-.10},{x:side*(.43+r*.08),y:-.55,z:-.12},.025);
}
function activePoint(i: number): V3 {
  const p = machinePoint(i), group = i % 13, n = Math.floor(i / 13);
  if (group === 5 || group === 6) {
    const pulse = .018 * Math.sin(n * .17);
    return { x:p.x*(1+pulse), y:p.y*(1+pulse), z:p.z+.012 };
  }
  if (group === 11 && rand(n+51) > .38) {
    const side = n % 2 ? 1 : -1;
    return segment(n,Math.ceil(COUNT/13),{x:side*.18,y:.02,z:.31},{x:side*(.34+rand(n)*.16),y:-.58,z:.16},.012);
  }
  return p;
}
function assemblyPoint(i: number): V3 {
  const p = machinePoint(i), group = i % 13, n = Math.floor(i / 13);
  if (group === 9 || group === 10) {
    const side = n % 2 ? 1 : -1;
    return { x:p.x + side*.10, y:p.y-.12, z:p.z };
  }
  return p;
}
function scattered(i: number): V3 {
  const a=rand(i+2001)*TAU, r=.48+rand(i+2011)*1.22;
  return {x:Math.cos(a)*r*1.2,y:(rand(i+2021)-.5)*2.1,z:Math.sin(a)*r};
}

export default function HomeParticleWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas=canvasRef.current, ctx=canvas?.getContext("2d",{alpha:true});
    if(!canvas||!ctx) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const data: Particle[]=Array.from({length:COUNT},(_,i)=>({
      ...scattered(i),size:.48+rand(i+19)*1.25,phase:rand(i+39)*TAU,
      kind:i%13===5||i%13===6?1:i%13===11?2:0,seed:rand(i+71)
    }));
    const from=data.map((_,i)=>scattered(i)), formed=data.map((_,i)=>machinePoint(i)), awake=data.map((_,i)=>activePoint(i)), built=data.map((_,i)=>assemblyPoint(i));
    let w=0,h=0,raf=0,last=0,target=0,progress=0,pointerX=0,pointerY=0;
    const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);draw();};
    const onScroll=()=>{const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);target=clamp(window.scrollY/max,0,1);if(!raf)raf=requestAnimationFrame(animate);};
    const interpolate=(i:number,t:number):V3=>{
      const a=t<.27?from[i]:t<.58?formed[i]:awake[i], b=t<.27?formed[i]:t<.58?awake[i]:built[i];
      const k=t<.27?t/.27:t<.58?(t-.27)/.31:(t-.58)/.34;
      return {x:mix(a.x,b.x,clamp(k,0,1)),y:mix(a.y,b.y,clamp(k,0,1)),z:mix(a.z,b.z,clamp(k,0,1))};
    };
    const draw=()=>{
      if(!w||!h)return;
      ctx.clearRect(0,0,w,h);
      const mobile=w<720, yaw=-.16+progress*.22, pitch=.08+Math.sin(progress*Math.PI)*.035;
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
      const scale=Math.min(w,h)*(mobile?.57:.77), focal=Math.min(w,h)*(mobile?.95:1.15);
      const ox=w*(mobile?.50:.74)+(pointerX-w*.5)*.009, oy=h*.51+(pointerY-h*.5)*.008;
      const projected=data.map((p,i)=>{
        const q=interpolate(i,progress), drift=reduced.matches?0:Math.sin(p.phase+progress*4)*.004;
        const x=q.x+drift,y=q.y+Math.cos(p.phase+progress*3)*.003,z=q.z;
        const rx=x*cy-z*sy,rz=x*sy+z*cy,ry=y*cx-rz*sx,depth=rz*cx+y*sx+3.3;
        const perspective=focal/Math.max(1.2,depth);
        return {x:ox+rx*scale*perspective/focal,y:oy+ry*scale*perspective/focal,z:depth,r:p.size*clamp(perspective/165,.5,1.5),a:clamp(.98-depth*.15,.25,.8),kind:p.kind,seed:p.seed};
      }).sort((a,b)=>b.z-a.z);
      // Thin silver structural traces give the assembly a machined, engineered silhouette.
      if(progress>.2){
        const alpha=clamp((progress-.2)*2.7,0,1);
        ctx.lineWidth=.55;
        for(let i=0;i<projected.length-1;i+=29){
          const a=projected[i],b=projected[Math.min(projected.length-1,i+12)];
          ctx.strokeStyle=`rgba(170,184,195,${.10*alpha})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
      // Neural pathways and the core's energy pulse emerge after the structure is assembled.
      const active=clamp((progress-.42)/.24,0,1);
      if(active>0){
        ctx.lineWidth=.75;
        for(let i=0;i<projected.length-1;i+=47){
          const a=projected[i],b=projected[Math.min(projected.length-1,i+18)];
          ctx.strokeStyle=`rgba(235,133,54,${.16*active})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
      for(const p of projected){
        let color=p.kind===1?"232,126,49":p.kind===2?"199,207,214":"178,190,201";
        let alpha=p.a;
        if(p.kind===1){alpha*=.8+Math.sin(last*.004+p.seed*12)*.2;}
        ctx.beginPath();ctx.fillStyle=`rgba(${color},${alpha})`;ctx.arc(p.x,p.y,Math.max(.45,p.r*(p.kind===1?1.12:1)),0,TAU);ctx.fill();
        if(p.kind===1&&active>.1&&p.seed>.82){
          ctx.beginPath();ctx.fillStyle=`rgba(255,166,82,${.12*active})`;ctx.arc(p.x,p.y,p.r*4.5,0,TAU);ctx.fill();
        }
      }
      // Small manufacturing sparks travel inward only during the assembly phase.
      if(progress<.34&&!reduced.matches){
        const sparkAlpha=clamp((.34-progress)*3,0,1);
        for(let i=0;i<22;i++){
          const a=last*.00025+i*2.399, r=1.15+Math.sin(last*.001+i)*.12;
          const x=ox+Math.cos(a)*r*scale*.48,y=oy+Math.sin(a*1.31)*r*scale*.43;
          ctx.fillStyle=`rgba(241,143,66,${.38*sparkAlpha})`;ctx.fillRect(x,y,1.5,1.5);
        }
      }
    };
    const animate=(time:number)=>{raf=0;if(time-last<16&&!reduced.matches){raf=requestAnimationFrame(animate);return;}last=time;const d=target-progress;progress+=reduced.matches?d:d*.075;draw();if(!reduced.matches&&(Math.abs(d)>.0006||progress<.34))raf=requestAnimationFrame(animate);};
    const onPointer=(e:PointerEvent)=>{pointerX=e.clientX;pointerY=e.clientY;if(!raf)raf=requestAnimationFrame(animate);};
    resize();onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});window.addEventListener("resize",resize);window.addEventListener("pointermove",onPointer,{passive:true});
    reduced.addEventListener("change",onScroll);
    return()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",onPointer);reduced.removeEventListener("change",onScroll);if(raf)cancelAnimationFrame(raf);};
  },[]);
  return <canvas ref={canvasRef} className="home-particle-world" aria-hidden="true" />;
}
