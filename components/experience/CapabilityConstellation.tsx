"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const layers = [
  { id: "client", index: "01", name: "Product interface", kind: "CLIENT", title: "Where people interact.", copy: "The browser owns presentation, navigation, input validation and interaction state. It calls the application API rather than reaching into data stores directly.", details: ["Component boundaries", "Accessible interaction", "Loading and error states"], tools: ["Next.js", "React", "TypeScript"] },
  { id: "api", index: "02", name: "API boundary", kind: "HTTP / CONTRACT", title: "A clear boundary between UI and logic.", copy: "The API validates incoming data, applies authentication and authorization where required, and translates requests into application operations with predictable responses.", details: ["Request validation", "Typed contracts", "Consistent errors"], tools: ["REST", "FastAPI", "Node.js"] },
  { id: "services", index: "03", name: "Application services", kind: "BUSINESS LOGIC", title: "Rules live outside the interface.", copy: "Services coordinate the actual use case: enforce business rules, call domain operations and keep the request lifecycle understandable and testable.", details: ["Single-purpose services", "Domain rules", "Dependency boundaries"], tools: ["Python", "TypeScript", "Modular design"] },
  { id: "data", index: "04", name: "Data layer", kind: "PERSISTENCE", title: "Store facts with a deliberate model.", copy: "A persistence layer owns durable records, relationships, constraints and query patterns. The service layer decides what to store; the database guarantees consistency.", details: ["Schema design", "Indexes and constraints", "Transactions"], tools: ["PostgreSQL", "MongoDB", "Supabase"] },
  { id: "jobs", index: "05", name: "Queue & workers", kind: "ASYNC EXECUTION", title: "Move slow work out of the request.", copy: "Long-running tasks can be queued and handled by workers. Retries, idempotency and job status make asynchronous workflows observable and recoverable.", details: ["Background jobs", "Retry policies", "Progress and checkpoints"], tools: ["Celery", "Redis", "Task orchestration"] },
  { id: "ai", index: "06", name: "AI services", kind: "MODEL INTEGRATION", title: "Treat models as dependencies.", copy: "AI capabilities sit behind explicit interfaces. Prompts, model selection, timeouts, output validation and fallback behavior belong in the application design.", details: ["Provider abstraction", "Structured outputs", "Evaluation and fallback"], tools: ["LLM APIs", "Ollama", "RAG patterns"] },
];

export default function CapabilityConstellation() {
  const [active, setActive] = useState("api");
  const reduceMotion = useReducedMotion();
  const selected = layers.find((layer) => layer.id === active) ?? layers[1];

  return <section className="capability-scene scene-section" id="capabilities">
    <div className="section-content content-shell">
      <motion.div className="capability-heading architecture-heading" initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: .25 }} variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: .7 } } }}>
        <div><div className="section-kicker"><span>02</span> / HOW SOFTWARE FITS TOGETHER</div><h2>From interface<br/>to <span className="gradient-type">intelligence.</span></h2></div>
        <p>A practical map of the layers behind a modern application. Select a layer to inspect its responsibility, design concerns and the tools commonly used to implement it.</p>
      </motion.div>

      <div className="architecture-layout">
        <div className="architecture-flow" aria-label="Application architecture layers">
          <div className="architecture-flow-label"><span>REQUEST / DATA FLOW</span><span>SELECT ANY LAYER ↘</span></div>
          {layers.map((layer, index) => <div className="architecture-flow-row" key={layer.id}>
            <button type="button" className={`architecture-node ${active === layer.id ? "is-active" : ""}`} aria-pressed={active === layer.id} onClick={() => setActive(layer.id)}>
              <span className="architecture-node-index">{layer.index}</span><span className="architecture-node-copy"><small>{layer.kind}</small><strong>{layer.name}</strong></span><span className="architecture-node-arrow">↗</span>
            </button>
            {index < layers.length - 1 && <div className="architecture-connector"><i/><span>{index === 3 ? "PERSIST / DISPATCH" : index === 4 ? "ASYNC / INFERENCE" : "REQUEST / RESPONSE"}</span></div>}
          </div>)}
          <div className="architecture-flow-foot"><span>MODULARITY</span><span>OBSERVABILITY</span><span>RELIABILITY</span></div>
        </div>

        <motion.aside className="architecture-detail" key={selected.id} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>
          <div className="architecture-detail-top"><span>COMPONENT / {selected.index}</span><span><i/> INSPECTING LAYER</span></div>
          <div className="architecture-detail-title"><small>{selected.kind}</small><h3>{selected.title}</h3></div>
          <p>{selected.copy}</p>
          <div className="architecture-concerns"><span>ENGINEERING CONCERNS</span>{selected.details.map((detail) => <div key={detail}><i/> {detail}</div>)}</div>
          <div className="architecture-tools-label">RELATED TECHNOLOGIES</div>
          <div className="architecture-tools">{selected.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
          <div className="architecture-note">REFERENCE ARCHITECTURE · NOT A CLAIM THAT EVERY PROJECT USES EVERY LAYER</div>
        </motion.aside>
      </div>
    </div>
  </section>;
}
