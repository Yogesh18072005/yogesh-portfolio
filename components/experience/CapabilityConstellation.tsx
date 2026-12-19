"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const domains = [
  { id: "frontend", label: "Frontend systems", code: "01 / INTERFACE", title: "Interfaces with intent.", copy: "Responsive product experiences built with component-driven architecture, accessible interaction and deliberate visual systems.", tools: ["React", "Next.js", "TypeScript", "JavaScript", "CSS"] },
  { id: "backend", label: "Backend engineering", code: "02 / SYSTEMS", title: "Reliable foundations.", copy: "Application services, APIs, background jobs and data flows that connect product experiences end to end.", tools: ["Python", "FastAPI", "Node.js", "REST APIs", "Celery"] },
  { id: "ai", label: "AI & machine learning", code: "03 / INTELLIGENCE", title: "Useful intelligence.", copy: "Exploring LLM-powered applications, model integration, retrieval workflows and practical AI automation.", tools: ["LLM integration", "Ollama", "RAG concepts", "Embeddings", "Evaluation"] },
  { id: "data", label: "Data engineering", code: "04 / DATA", title: "Data that connects.", copy: "Working with persistence layers, structured information and the foundations behind dependable application workflows.", tools: ["PostgreSQL", "MongoDB", "Supabase", "Data modelling"] },
  { id: "creative", label: "Creative computing", code: "05 / REALTIME", title: "Engineering meets expression.", copy: "Procedural visuals, 3D experiences, animation and programmatic media workflows.", tools: ["Three.js", "Blender", "FFmpeg", "WebGL"] },
  { id: "architecture", label: "Product engineering", code: "06 / EXECUTION", title: "From idea to system.", copy: "Breaking ambitious ideas into modular components, explicit contracts, observable workflows and iterative delivery.", tools: ["System design", "API design", "Automation", "UI/UX"] },
];

const coords = [[50,8],[84,29],[84,70],[50,91],[16,70],[16,29]];
export default function CapabilityConstellation() {
  const [active,setActive] = useState("frontend");
  const reduceMotion = useReducedMotion();
  const selected = domains.find((d)=>d.id===active) ?? domains[0];
  return <section className="capability-scene scene-section" id="capabilities">
    <div className="section-content content-shell">
      <motion.div className="capability-heading" initial={reduceMotion?false:"hidden"} whileInView="visible" viewport={{once:true,amount:.25}} variants={{hidden:{opacity:0,y:28},visible:{opacity:1,y:0,transition:{duration:.7}}}}>
        <div><div className="section-kicker"><span>02</span> / ENGINEERING DOMAINS</div><h2>One discipline.<br/><span className="gradient-type">Connected systems.</span></h2></div>
        <p>Select a domain. Explore how its tools, principles and implementation concerns connect to the wider engineering picture.</p>
      </motion.div>
      <div className="capability-interface">
        <div className="capability-orbit" role="group" aria-label="Interactive engineering domains">
          <svg className="capability-circuit" viewBox="0 0 500 500" aria-hidden="true">
            <defs><linearGradient id="circuit-line"><stop stopColor="#a99aff" stopOpacity=".1"/><stop offset=".5" stopColor="#b8a8ff" stopOpacity=".9"/><stop offset="1" stopColor="#dfff9c" stopOpacity=".25"/></linearGradient></defs>
            <circle cx="250" cy="250" r="185" fill="none" stroke="#b9aaff" strokeOpacity=".2" strokeDasharray="2 8"/><circle cx="250" cy="250" r="120" fill="none" stroke="#dfff9c" strokeOpacity=".16"/>
            {coords.map(([x,y],i)=><g key={i}><path d={`M250 250 L${x*5} ${y*5}`} stroke="url(#circuit-line)" strokeWidth="1.2" strokeDasharray="4 5"/><circle cx={x*5} cy={y*5} r="4" fill="#dfff9c"/><circle cx={x*5} cy={y*5} r="10" fill="none" stroke="#b8a8ff" strokeOpacity=".5"/></g>)}
            <path d="M250 35 V10 H290 M465 250 H490 V220 M250 465 V490 H210 M35 250 H10 V280" stroke="#a99aff" strokeOpacity=".35" fill="none"/>
          </svg>
          <div className="orbit-core"><div className="core-crosshair"/><strong>Y.</strong><small>ENGINEERING / CORE</small></div>
          {domains.map((domain,i)=><button key={domain.id} type="button" aria-pressed={active===domain.id} className={`orbit-node orbit-node-${i+1} ${active===domain.id?"selected":""}`} onClick={()=>setActive(domain.id)}><span className="node-index">0{i+1}</span><span>{domain.label}</span><i/></button>)}
        </div>
        <motion.div className="capability-detail" key={selected.id} initial={reduceMotion?false:{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{duration:.3}}>
          <div className="capability-detail-top"><span>{selected.code}</span><span>DOMAIN SELECTED <i/></span></div>
          <div className="detail-coordinate">SYS / 0{domains.findIndex((d)=>d.id===active)+1}</div>
          <h3>{selected.title}</h3><p>{selected.copy}</p>
          <div className="capability-tools-label">TOOLS & CONCEPTS</div><div className="capability-tools">{selected.tools.map((tool)=><span key={tool}>{tool}</span>)}</div>
          <a href={active==="ai"?"#lab":"#work"} className="capability-next">{active==="ai"?"EXPLORE INTERACTIVE AI LAB":"SEE ENGINEERING BUILDS"} <span>↗</span></a>
        </motion.div>
      </div>
    </div>
    <div className="scene-caption">DOMAIN KNOWLEDGE / VISUALIZED AS A SYSTEM</div>
  </section>;
}
