"use client";

import { useMemo, useState } from "react";

const modes = [
  { id: "neural", label: "NEURAL NETWORK", title: "Signals become predictions.", body: "A simplified feed-forward network: inputs are transformed through weighted connections and activations to produce an output. Change the input signal and watch the activation pattern respond.", tags: ["Input features", "Weights", "Activation", "Output"] },
  { id: "rag", label: "RETRIEVAL / RAG", title: "Ground generation in evidence.", body: "A retrieval-augmented generation workflow separates finding relevant context from composing an answer. Documents are chunked, embedded, retrieved and passed to a language model with citations.", tags: ["Chunk", "Embed", "Retrieve", "Generate"] },
  { id: "evaluation", label: "MODEL EVALUATION", title: "Measure more than accuracy.", body: "A useful ML system needs evaluation beyond a single score. Precision, recall, F1, latency and dataset quality reveal different failure modes and trade-offs.", tags: ["Precision", "Recall", "F1", "Latency"] },
];

function NetworkDiagram({ signal }: { signal: number }) {
  const layers = [[0, 1, 2, 3], [0, 1, 2, 3, 4], [0, 1, 2], [0, 1]];
  const points = layers.map((layer, x) => layer.map((node, y) => ({ x: 38 + x * 112, y: 35 + y * (150 / (layer.length - 1 || 1)), key: x + "-" + node })));
  const strength = (a: number, b: number, c: number) => Math.max(0.12, Math.min(1, 0.18 + signal * 0.62 + Math.sin(a * 7 + b * 3 + c) * 0.18));
  return <svg className="lab-network-svg" viewBox="0 0 390 220" role="img" aria-label="Custom animated neural network diagram">
    <defs><linearGradient id="signal-gradient"><stop stopColor="#a99aff"/><stop offset="1" stopColor="#dfff9c"/></linearGradient></defs>
    {points.slice(0, -1).map((layer, x) => layer.flatMap((point, a) => points[x + 1].map((next, b) => <line key={point.key + next.key} x1={point.x} y1={point.y} x2={next.x} y2={next.y} stroke="url(#signal-gradient)" strokeWidth={strength(a,b,x) * 2.2} opacity={strength(a,b,x) * .68}/>)))}
    {points.flatMap((layer, x) => layer.map((point, y) => <g key={point.key}><circle cx={point.x} cy={point.y} r={x === 3 ? 8 : 6.5} fill="#11131c" stroke={x === 3 ? "#dfff9c" : "#b7a8ff"} strokeWidth="1.5"/><circle cx={point.x} cy={point.y} r={2 + strength(x,y,signal) * 2.5} fill={x === 3 ? "#dfff9c" : "#b7a8ff"} opacity={.35 + strength(x,y,signal) * .65}/></g>)))}
    {["INPUT","HIDDEN 01","HIDDEN 02","OUTPUT"].map((label, i) => <text key={label} x={38 + i * 112} y="207" textAnchor="middle" fill="#918ba2" fontSize="8" letterSpacing="1.1">{label}</text>)}
  </svg>;
}

export default function EngineeringLab() {
  const [mode, setMode] = useState("neural");
  const [signal, setSignal] = useState(62);
  const selected = modes.find((item) => item.id === mode) ?? modes[0];
  const output = useMemo(() => Math.round(100 / (1 + Math.exp(-((signal - 50) / 13)))), [signal]);
  return <section className="engineering-lab scene-section" id="lab">
    <div className="section-content content-shell">
      <div className="section-kicker"><span>03</span> / INTERACTIVE ENGINEERING LAB</div>
      <div className="lab-heading"><h2>Don't take my word.<br/><span className="gradient-type">Explore the mechanics.</span></h2><p>Small, original technical visualizations. Concepts are simplified for exploration, not presented as production model benchmarks.</p></div>
      <div className="lab-shell">
        <div className="lab-sidebar" role="tablist" aria-label="Engineering demonstrations">
          {modes.map((item, i) => <button key={item.id} role="tab" aria-selected={mode === item.id} onClick={() => setMode(item.id)}><span>0{i + 1}</span>{item.label}<b>↗</b></button>)}
          <div className="lab-sidebar-note"><i/> LIVE CONCEPT EXPLORER <span>LOCAL / INTERACTIVE</span></div>
        </div>
        <div className="lab-main" role="tabpanel">
          <div className="lab-main-top"><span>{selected.label} / VISUAL MODEL</span><span>FIG. 0{modes.findIndex((item) => item.id === mode) + 1}</span></div>
          <div className="lab-visual">
            {mode === "neural" ? <><NetworkDiagram signal={signal / 100}/><div className="lab-output"><span>ILLUSTRATIVE ACTIVATION</span><strong>{output}<small>%</small></strong><div><i style={{width: output + "%"}}/></div></div></> : mode === "rag" ? <div className="rag-flow">{["SOURCE DOCS","CHUNKING","EMBEDDINGS","VECTOR SEARCH","LLM CONTEXT","RESPONSE"].map((step,i)=><div className="rag-step" key={step}><span>0{i+1}</span><b>{step}</b>{i!==5&&<i>→</i>}</div>)}</div> : <div className="metric-grid">{[{n:"PRECISION",v:"TP / (TP + FP)"},{n:"RECALL",v:"TP / (TP + FN)"},{n:"F1 SCORE",v:"2PR / (P + R)"},{n:"LATENCY",v:"p50 · p95 · p99"}].map(m=><div key={m.n}><span>{m.n}</span><strong>{m.v}</strong><i/></div>)}</div>}
          </div>
          {mode === "neural" && <div className="lab-control"><label htmlFor="signal-range">INPUT SIGNAL <strong>{signal}%</strong></label><input id="signal-range" type="range" min="0" max="100" value={signal} onChange={(e) => setSignal(Number(e.target.value))}/><span>Adjust the input to change the illustrative activation.</span></div>}
          <div className="lab-explanation"><div><span>HOW IT WORKS</span><h3>{selected.title}</h3><p>{selected.body}</p></div><div className="lab-tags">{selected.tags.map((tag,i)=><span key={tag}><i>0{i+1}</i>{tag}</span>)}</div></div>
        </div>
      </div>
    </div>
  </section>;
}
