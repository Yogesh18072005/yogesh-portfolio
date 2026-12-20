"use client";

import { useEffect, useRef } from "react";

type Dot = { x:number; y:number; r:number; alpha:number; speed:number; phase:number };
const TAU=Math.PI*2;
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const rand=(n:number)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};

function rounded(ctx:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);
}
function metal(ctx:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number=12){
  const g=ctx.createLinearGradient(x,y,x+w,y+h);
  g.addColorStop(0,"#f0f2f3");g.addColorStop(.22,"#9ba5ad");g.addColorStop(.48,"#39434b");g.addColorStop(.72,"#c4cbd0");g.addColorStop(1,"#59636b");
  rounded(ctx,x,y,w,h,r);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="rgba(244,247,249,.48)";ctx.lineWidth=1.2;ctx.stroke();
}
function joint(ctx:CanvasRenderingContext2D,x:number,y:number,r:number){
  const g=ctx.createRadialGradient(x-r*.3,y-r*.35,r*.08,x,y,r);
  g.addColorStop(0,"#dce1e4");g.addColorStop(.35,"#69747c");g.addColorStop(.72,"#20272c");g.addColorStop(1,"#0b0e10");
  ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="#c1c9ce";ctx.lineWidth=2;ctx.stroke();
  ctx.beginPath();ctx.arc(x,y,r*.42,0,TAU);ctx.strokeStyle="rgba(235,240,243,.58)";ctx.lineWidth=1;ctx.stroke();
  ctx.beginPath();ctx.arc(x,y,r*.13,0,TAU);ctx.fillStyle="#e58a48";ctx.fill();
}
function link(ctx:CanvasRenderingContext2D,a:{x:number;y:number},b:{x:number;y:number},width:number){
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx);
  ctx.save();ctx.translate(a.x,a.y);ctx.rotate(ang);
  const g=ctx.createLinearGradient(0,-width/2,0,width/2);g.addColorStop(0,"#e0e4e6");g.addColorStop(.3,"#59636b");g.addColorStop(.58,"#252d33");g.addColorStop(1,"#aeb7bd");
  rounded(ctx,0,-width/2,len,width,width*.22);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="rgba(236,241,244,.48)";ctx.lineWidth=1.1;ctx.stroke();
  ctx.fillStyle="rgba(13,17,20,.75)";ctx.fillRect(len*.22,-width*.17,len*.56,width*.34);
  ctx.restore();
}
function drawRobot(ctx:CanvasRenderingContext2D,cx:number,cy:number,scale:number,stage:number,time:number){
  ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
  const bob=Math.sin(time*.0012)*1.4;
  // Grounded mobile chassis: this is a complete machine from the first frame.
  ctx.save();ctx.translate(0,bob);
  ctx.shadowColor="rgba(0,0,0,.55)";ctx.shadowBlur=24;ctx.shadowOffsetY=18;
  metal(ctx,-92,178,184,84,18);ctx.shadowColor="transparent";ctx.shadowBlur=0;ctx.shadowOffsetY=0;
  ctx.fillStyle="#151b20";rounded(ctx,-77,245,154,24,8);ctx.fill();
  for(const x of [-58,0,58]){ctx.beginPath();ctx.arc(x,257,12,0,TAU);ctx.fillStyle="#080b0d";ctx.fill();ctx.strokeStyle="#9da7ae";ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(x,257,4,0,TAU);ctx.fillStyle="#e58a48";ctx.fill();}
  // Main chassis and open service bay.
  metal(ctx,-76,24,152,162,18);
  ctx.fillStyle="#151c21";rounded(ctx,-57,45,114,116,9);ctx.fill();
  ctx.strokeStyle="#7e8991";ctx.lineWidth=2;ctx.stroke();
  // Internal processor and amber compute core.
  const pulse=.5+.5*Math.sin(time*.003);
  const glow=ctx.createRadialGradient(0,101,5,0,101,64);glow.addColorStop(0,"rgba(255,171,91,.46)");glow.addColorStop(1,"rgba(229,130,57,0)");
  ctx.fillStyle=glow;ctx.fillRect(-64,38,128,126);
  rounded(ctx,-34,67,68,68,9);ctx.fillStyle="#242a2e";ctx.fill();ctx.strokeStyle="#e58a48";ctx.lineWidth=1.6;ctx.stroke();
  rounded(ctx,-22,79,44,44,5);ctx.fillStyle="#11171b";ctx.fill();ctx.strokeStyle="rgba(255,174,103,.8)";ctx.stroke();
  ctx.beginPath();ctx.arc(0,101,13+ pulse*2,0,TAU);ctx.fillStyle="rgba(239,139,68,.22)";ctx.fill();ctx.strokeStyle="#ffad69";ctx.lineWidth=2;ctx.stroke();
  for(let i=0;i<5;i++){ctx.strokeStyle="rgba(228,143,79,.65)";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-49+i*7,58);ctx.lineTo(-38+i*7,58);ctx.stroke();}
  // Exposed circuit boards, connectors and cable harnesses.
  for(const side of [-1,1]){
    ctx.strokeStyle="#c1cbd1";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(side*48,56);ctx.bezierCurveTo(side*64,70,side*54,120,side*69,145);ctx.stroke();
    ctx.strokeStyle="#e58a48";ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(side*42,83);ctx.bezierCurveTo(side*57,94,side*52,124,side*64,135);ctx.stroke();
    for(let j=0;j<3;j++){ctx.beginPath();ctx.arc(side*(51+j*5),73+j*25,2.2,0,TAU);ctx.fillStyle="#d8dee2";ctx.fill();}
  }
  // Shoulder cross-member and neck.
  metal(ctx,-105,9,210,25,8);metal(ctx,-24,-20,48,48,10);joint(ctx,0,-2,18);
  // Sensor head: industrial optical/camera array, not a human face.
  ctx.save();const headTurn=stage===0?Math.sin(time*.0007)*.13:stage===1?-.12:stage===2?.10:Math.sin(time*.001)*.08;ctx.translate(0,-64);ctx.rotate(headTurn);
  metal(ctx,-59,-49,118,91,15);
  ctx.fillStyle="#11181d";rounded(ctx,-45,-35,90,57,8);ctx.fill();
  for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(-26+i*26,-7,10,0,TAU);ctx.fillStyle="#080d11";ctx.fill();ctx.strokeStyle="#aeb8bf";ctx.lineWidth=1.4;ctx.stroke();ctx.beginPath();ctx.arc(-26+i*26,-7,4.2,0,TAU);ctx.fillStyle=i===1?"#e58a48":"#79a8c0";ctx.fill();}
  ctx.fillStyle="#c8d0d5";rounded(ctx,-17,-44,34,6,3);ctx.fill();
  ctx.restore();
  // Left articulated arm holds a stable sensor/tool assembly.
  const leftShoulder={x:-91,y:30},leftElbow={x:-145,y:stage===1?89:stage===2?112:96},leftWrist={x:-166,y:stage===2?155:135};
  link(ctx,leftShoulder,leftElbow,24);joint(ctx,leftShoulder.x,leftShoulder.y,17);joint(ctx,leftElbow.x,leftElbow.y,13);
  link(ctx,leftElbow,leftWrist,17);joint(ctx,leftWrist.x,leftWrist.y,10);
  metal(ctx,leftWrist.x-10,leftWrist.y,20,36,5);ctx.strokeStyle="#e2a06c";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(leftWrist.x,leftWrist.y+30);ctx.lineTo(leftWrist.x-8,leftWrist.y+45);ctx.moveTo(leftWrist.x,leftWrist.y+30);ctx.lineTo(leftWrist.x+8,leftWrist.y+45);ctx.stroke();
  // Right arm changes task with the current section: scan, connect, build, inspect.
  const shoulder={x:91,y:30};
  const elbow=stage===0?{x:150,y:82}:stage===1?{x:150,y:125}:stage===2?{x:169,y:61}:{x:145,y:104};
  const wrist=stage===0?{x:169,y:137}:stage===1?{x:184,y:174}:stage===2?{x:207,y:104}:{x:190,y:155};
  link(ctx,shoulder,elbow,25);joint(ctx,shoulder.x,shoulder.y,17);joint(ctx,elbow.x,elbow.y,14);
  link(ctx,elbow,wrist,18);joint(ctx,wrist.x,wrist.y,10);
  // Precision parallel gripper / end effector.
  ctx.save();ctx.translate(wrist.x,wrist.y);ctx.rotate(Math.atan2(wrist.y-elbow.y,wrist.x-elbow.x));
  metal(ctx,-2,-8,26,16,5);ctx.strokeStyle="#d9e0e4";ctx.lineWidth=4;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(19,-5);ctx.lineTo(36,-13);ctx.moveTo(19,5);ctx.lineTo(36,13);ctx.stroke();ctx.restore();
  // External status lights and service fasteners.
  for(const x of [-62,62]){ctx.beginPath();ctx.arc(x,174,3,0,TAU);ctx.fillStyle="#e58a48";ctx.fill();}
  for(let y=0;y<4;y++)for(let x=0;x<3;x++){ctx.beginPath();ctx.arc(-48+x*48,195+y*0,1.6,0,TAU);ctx.fillStyle="rgba(226,233,237,.55)";ctx.fill();}
  // Stage-specific task cues are purely mechanical; no labels or floating UI.
  if(stage===0){ctx.save();ctx.translate(0,-64);ctx.rotate(headTurn);ctx.strokeStyle="rgba(229,138,72,.32)";ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,-4,76, -.5,.5);ctx.stroke();ctx.restore();}
  if(stage===1){ctx.strokeStyle="rgba(229,138,72,.55)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-45,102);ctx.lineTo(-68,122);ctx.lineTo(-59,145);ctx.stroke();}
  if(stage===2){ctx.strokeStyle="rgba(229,138,72,.35)";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(207,104,27,0,TAU);ctx.stroke();}
  if(stage===3){ctx.strokeStyle="rgba(229,138,72,.45)";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,101,49,0,TAU);ctx.stroke();}
  ctx.restore();ctx.restore();
}

export default function HomeParticleWorld(){
  const canvasRef=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=canvasRef.current,ctx=canvas?.getContext("2d",{alpha:true});
    if(!canvas||!ctx)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    const dots:Dot[]=Array.from({length:440},(_,i)=>({x:rand(i+3),y:rand(i+71),r:.45+rand(i+17)*1.05,alpha:.16+rand(i+31)*.28,speed:.000025+rand(i+43)*.00008,phase:rand(i+91)*TAU}));
    let w=0,h=0,raf=0,last=0,pointerX=0,pointerY=0,stage=0,scrollTarget=0;
    const sections=()=>Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-stage]"));
    const updateStage=()=>{
      const nodes=sections();let best=Infinity,next=0;
      for(let i=0;i<nodes.length;i++){const r=nodes[i].getBoundingClientRect(),d=Math.abs((r.top+r.height*.5)-h*.5);if(d<best){best=d;next=i;}}
      scrollTarget=next;
      if(!raf)raf=requestAnimationFrame(animate);
    };
    const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);draw(performance.now());};
    const draw=(time:number)=>{
      if(!w||!h)return;ctx.clearRect(0,0,w,h);
      // Ambient solid dots: deliberately unstructured, unlabelled and independent of the robot.
      for(const p of dots){
        const drift=reduced.matches?0:time*p.speed;
        const x=((p.x*w+Math.sin(p.phase+drift*TAU)*8+w)%w);
        const y=((p.y*h+Math.cos(p.phase*.7+drift*TAU)*9+h)%h);
        ctx.beginPath();ctx.arc(x,y,p.r,0,TAU);ctx.fillStyle="rgba(196,207,215,"+p.alpha+")";ctx.fill();
      }
      // The complete robot is present on the initial frame; scroll changes its task, never its existence.
      const mobile=w<720,scale=Math.min(h*.78/520,(w*(mobile?.88:.48))/400);
      const cx=w*(mobile?.72:.76)+(pointerX-w*.5)*.006,cy=h*.53+(pointerY-h*.5)*.004;
      drawRobot(ctx,cx,cy,scale,stage,time);
    };
    const animate=(time:number)=>{raf=0;if(time-last<16&&!reduced.matches){raf=requestAnimationFrame(animate);return;}last=time;stage=reduced.matches?scrollTarget:mix(stage,scrollTarget,.075);draw(time);if(!reduced.matches&&(Math.abs(stage-scrollTarget)>.002||true))raf=requestAnimationFrame(animate);};
    const onPointer=(e:PointerEvent)=>{pointerX=e.clientX;pointerY=e.clientY;if(!raf)raf=requestAnimationFrame(animate);};
    resize();updateStage();
    window.addEventListener("scroll",updateStage,{passive:true});window.addEventListener("resize",resize);window.addEventListener("pointermove",onPointer,{passive:true});
    return()=>{window.removeEventListener("scroll",updateStage);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",onPointer);if(raf)cancelAnimationFrame(raf);};
  },[]);
  return <canvas ref={canvasRef} className="home-particle-world" aria-hidden="true"/>;
}
