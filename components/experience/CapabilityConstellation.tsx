"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Braces, BrainCircuit, Boxes, Code2, Database, Orbit } from "lucide-react";

const domains = [
  { id: "frontend", label: "Frontend systems", code: "01 / INTERFACE", icon: Code2, headline: "Interfaces with intent.", copy: "Building responsive product experiences with component-driven architecture, thoughtful interaction and strong visual systems.", tools: ["React", "Next.js", "TypeScript", "JavaScript", "CSS"] },
  { id: "backend", label: "Backend engineering", code: "02 / SYSTEMS", icon: Braces, headline: "Reliable foundations.", copy: "Connecting interfaces to APIs, services, background jobs and data flows that make products work end to end.", tools: ["Python", "FastAPI", "Node.js", "Express", "REST APIs"] },
  { id: "ai", label: "AI & machine learning", code: "03 / INTELLIGENCE", icon: BrainCircuit, headline: "Useful intelligence.", copy: "Exploring LLM-powered applications, model integration and AI-assisted workflows with an emphasis on practical outcomes.", tools: ["LLM integration", "Ollama", "RAG concepts", "AI workflows"] },
  { id: "data", label: "Data & infrastructure", code: "04 / DATA", icon: Database, headline: "Data that connects.", copy: "Working with structured data, persistence layers and developer tooling across application workflows.", tools: ["PostgreSQL", "MongoDB", "Supabase", "Git"] },
  { id: "creative", label: "Creative technology", code: "05 / REALTIME", icon: Orbit, headline: "Engineering meets expression.", copy: "Experimenting with generative media, 3D experiences, animation and programmatic creative tooling.", tools: ["Three.js", "Blender", "FFmpeg", "Framer Motion"] },
  { id: "architecture", label: "Product thinking", code: "06 / EXECUTION", icon: Boxes, headline: "From idea to system.", copy: "Breaking ambitious product ideas into clear workflows, modular components and iterative implementation.", tools: ["System design", "API design", "Automation", "UI/UX"] },
];

export default function CapabilityConstellation() {
  const [active, setActive] = useState("frontend");
  const reduceMotion = useReducedMotion();
  const selected = domains.find((item) => item.id === active) ?? domains[0];
  const SelectedIcon = selected.icon;

  return (
    <section className="capability-scene scene-section" id="capabilities">
      <div className="section-content content-shell">
        <motion.div className="capability-heading" initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}>
          <div>
            <div className="section-kicker"><span>02</span> / CAPABILITY CONSTELLATION</div>
            <h2>One curiosity.<br /><span className="gradient-type">Many dimensions.</span></h2>
          </div>
          <p>Explore the areas I work across. Select a node to reveal the tools, thinking and craft behind it.</p>
        </motion.div>

        <div className="capability-interface">
          <div className="capability-orbit" role="tablist" aria-label="Explore capabilities">
            <div className="orbit-ring orbit-ring-one" />
            <div className="orbit-ring orbit-ring-two" />
            <div className="orbit-core"><span>Y.</span><small>BUILD / EXPLORE</small></div>
            {domains.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === domain.id}
                  aria-controls="capability-detail"
                  className={`orbit-node orbit-node-${index + 1} ${active === domain.id ? "selected" : ""}`}
                  key={domain.id}
                  onClick={() => setActive(domain.id)}
                  title={domain.label}
                >
                  <Icon size={19} />
                  <span>{domain.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div className="capability-detail" id="capability-detail" key={selected.id} initial={reduceMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.32 }}>
            <div className="capability-detail-top"><span>{selected.code}</span><span>SELECTED NODE <i /></span></div>
            <div className="capability-detail-icon"><SelectedIcon size={22} /></div>
            <h3>{selected.headline}</h3>
            <p>{selected.copy}</p>
            <div className="capability-tools-label">TOOLS & CONCEPTS</div>
            <div className="capability-tools">{selected.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
            <a href="#work" className="capability-next">SEE SELECTED BUILDS <ArrowUpRight size={14} /></a>
          </motion.div>
        </div>
      </div>
      <div className="scene-caption">A CONNECTED VIEW OF THE WAY I BUILD</div>
    </section>
  );
}
