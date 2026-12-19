"use client";

import { useMemo, useState } from "react";

const modes = [
  { id: "neural", label: "NEURAL NETWORK", title: "A tiny network, calculated live.", body: "Two input features pass through two sigmoid neurons and one output neuron. The weights are fixed demonstration values, not learned parameters. Move either input and inspect the intermediate activations.", tags: ["Weighted sum", "Sigmoid", "Hidden activations", "Output"] },
  { id: "rag", label: "RETRIEVAL / RAG", title: "Find context before generating.", body: "This local demo splits three sample notes into small passages and ranks them using transparent keyword overlap. Real RAG systems usually use embedding similarity and may add reranking; this example deliberately exposes a simple baseline.", tags: ["Sample corpus", "Query terms", "Passage scoring", "Top result"] },
  { id: "evaluation", label: "MODEL EVALUATION", title: "Calculate the cost of mistakes.", body: "Enter a confusion matrix for a binary classifier. Precision measures how many positive predictions were correct; recall measures how many actual positives were found. F1 balances the two.", tags: ["True positives", "False positives", "False negatives", "F1 score"] },
];

const sigmoid = (value: number) => 1 / (1 + Math.exp(-value));
const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

const documents = [
  { id: "DOC-01", title: "Reliable background jobs", text: "A worker queue moves long running tasks outside the web request. Retries, idempotency keys and job status help recover from transient failures." },
  { id: "DOC-02", title: "Retrieval augmented generation", text: "A retrieval augmented generation pipeline finds relevant document chunks and supplies that context to a language model before it creates an answer." },
  { id: "DOC-03", title: "Frontend performance", text: "Responsive interfaces benefit from smaller bundles, lazy loading, measured animation and accessible loading and error states." },
];

function NeuralNetwork({ inputA, inputB, hiddenA, hiddenB, output }: { inputA: number; inputB: number; hiddenA: number; hiddenB: number; output: number }) {
  const nodes = [{ x: 52, y: 76, value: inputA }, { x: 52, y: 164, value: inputB }, { x: 190, y: 76, value: hiddenA }, { x: 190, y: 164, value: hiddenB }, { x: 328, y: 120, value: output }];
  const edges = [[0,2],[0,3],[1,2],[1,3],[2,4],[3,4]];
  return <svg className="lab-network-svg" viewBox="0 0 380 240" role="img" aria-label="Two input, two hidden neuron, one output feed-forward network with live activation values">
    <defs><linearGradient id="network-edge"><stop stopColor="#a99aff"/><stop offset="1" stopColor="#dfff9c"/></linearGradient></defs>
    {edges.map(([from,to], index) => <line key={index} x1={nodes[from].x} y1={nodes[from].y} x2={nodes[to].x} y2={nodes[to].y} stroke="url(#network-edge)" strokeWidth={1 + nodes[to].value * 2} opacity={.22 + nodes[to].value * .68}/>)}
    {nodes.map((node,index) => <g key={index}><circle cx={node.x} cy={node.y} r="22" fill="#11131c" stroke={index===4?"#dfff9c":"#b7a8ff"} strokeWidth="1.5"/><circle cx={node.x} cy={node.y} r={5 + node.value * 11} fill={index===4?"#dfff9c":"#b7a8ff"} opacity=".8"/><text x={node.x} y={node.y+39} fill="#aaa4b8" fontSize="12" textAnchor="middle">{node.value.toFixed(2)}</text></g>)}
    {["INPUT","HIDDEN","OUTPUT"].map((label,i)=><text key={label} x={[52,190,328][i]} y="224" fill="#918ba2" fontSize="12" textAnchor="middle" letterSpacing="1.1">{label}</text>)}
  </svg>;
}

function Metric({ label, value, formula }: { label: string; value: string; formula: string }) {
  return <div className="computed-metric"><span>{label}</span><strong>{value}</strong><small>{formula}</small></div>;
}

export default function EngineeringLab() {
  const [mode, setMode] = useState("neural");
  const [inputA, setInputA] = useState(0.7);
  const [inputB, setInputB] = useState(0.35);
  const [query, setQuery] = useState("How do I make background jobs reliable?");
  const [tp, setTp] = useState(42);
  const [fp, setFp] = useState(8);
  const [fn, setFn] = useState(12);
  const selected = modes.find((item) => item.id === mode) ?? modes[0];

  const network = useMemo(() => {
    const hiddenA = sigmoid(inputA * 1.2 + inputB * -0.8 + 0.15);
    const hiddenB = sigmoid(inputA * -0.4 + inputB * 1.1 - 0.1);
    const output = sigmoid(hiddenA * 1.4 + hiddenB * -1.05 + 0.05);
    return { hiddenA, hiddenB, output };
  }, [inputA, inputB]);

  const retrieval = useMemo(() => {
    const terms = query.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 2) ?? [];
    return documents.map((doc) => {
      const text = `${doc.title} ${doc.text}`.toLowerCase();
      const matched = [...new Set(terms)].filter((term) => text.includes(term));
      return { ...doc, matched, score: terms.length ? matched.length / new Set(terms).size : 0 };
    }).sort((a,b) => b.score - a.score);
  }, [query]);

  const metrics = useMemo(() => {
    const precision = tp + fp ? tp / (tp + fp) : 0;
    const recall = tp + fn ? tp / (tp + fn) : 0;
    const f1 = precision + recall ? 2 * precision * recall / (precision + recall) : 0;
    return { precision, recall, f1, tn: 100 - tp - fp - fn };
  }, [tp, fp, fn]);

  const changeCount = (setter: (value: number) => void, value: string, remaining: number) => setter(Math.max(0, Math.min(remaining, Number(value) || 0)));

  return <section className="engineering-lab scene-section" id="lab">
    <div className="section-content content-shell">
      <div className="section-kicker"><span>03</span> / INTERACTIVE ENGINEERING LAB</div>
      <div className="lab-heading"><h2>Understand the<br/><span className="gradient-type">machinery underneath.</span></h2><p>Three small experiments. Change the inputs, inspect the intermediate steps and see how the outputs are calculated.</p></div>
      <div className="lab-shell">
        <div className="lab-sidebar" role="tablist" aria-label="Engineering demonstrations">
          {modes.map((item, i) => <button key={item.id} type="button" role="tab" aria-selected={mode === item.id} onClick={() => setMode(item.id)}><span>0{i + 1}</span>{item.label}<b>↗</b></button>)}
          <div className="lab-sidebar-note"><i/> LIVE CALCULATIONS <span>RUNNING IN YOUR BROWSER</span></div>
        </div>
        <div className="lab-main" role="tabpanel">
          <div className="lab-main-top"><span>{selected.label} / INTERACTIVE MODEL</span><span>FIG. 0{modes.findIndex((item) => item.id === mode) + 1}</span></div>

          {mode === "neural" && <>
            <div className="lab-visual neural-visual">
              <NeuralNetwork inputA={inputA} inputB={inputB} {...network}/>
              <div className="lab-output"><span>NETWORK OUTPUT</span><strong>{percent(network.output)}</strong><div><i style={{width: percent(network.output)}}/></div><small>Sigmoid activation</small></div>
            </div>
            <div className="experiment-controls neural-controls">
              <label>INPUT X₁ <strong>{inputA.toFixed(2)}</strong><input aria-label="Input feature one" type="range" min="0" max="1" step=".01" value={inputA} onChange={(event) => setInputA(Number(event.target.value))}/></label>
              <label>INPUT X₂ <strong>{inputB.toFixed(2)}</strong><input aria-label="Input feature two" type="range" min="0" max="1" step=".01" value={inputB} onChange={(event) => setInputB(Number(event.target.value))}/></label>
              <div className="calculation-readout"><span>HIDDEN 01 <b>{network.hiddenA.toFixed(3)}</b></span><span>HIDDEN 02 <b>{network.hiddenB.toFixed(3)}</b></span><span>OUTPUT <b>{network.output.toFixed(3)}</b></span></div>
            </div>
            <div className="lab-formula">h₁ = σ(1.2x₁ − 0.8x₂ + 0.15) · h₂ = σ(−0.4x₁ + 1.1x₂ − 0.1) · y = σ(1.4h₁ − 1.05h₂ + 0.05)</div>
          </>}

          {mode === "rag" && <>
            <div className="rag-experiment">
              <label htmlFor="rag-query">SEARCH QUERY</label>
              <input id="rag-query" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ask about the sample notes..."/>
              <div className="retrieval-meta"><span>LOCAL SAMPLE CORPUS / 03 DOCUMENTS</span><span>RANKED BY KEYWORD OVERLAP</span></div>
              <div className="retrieval-results">{retrieval.map((doc,index)=><article className="retrieval-result" key={doc.id}>
                <div className="retrieval-result-top"><span>{doc.id} / {doc.title}</span><strong>#{index+1} · {(doc.score*100).toFixed(0)}%</strong></div>
                <p>{doc.text}</p>
                <div className="matched-terms">{doc.matched.length ? doc.matched.map((term)=><span key={term}>{term}</span>) : <small>No query terms matched</small>}</div>
              </article>)}</div>
            </div>
            <div className="lab-formula">DEMO SCORING: unique query terms found in title or passage ÷ unique query terms</div>
          </>}

          {mode === "evaluation" && <>
            <div className="evaluation-experiment">
              <div className="confusion-matrix">
                <div className="matrix-axis">ACTUAL ↓ / PREDICTED →</div>
                <div className="matrix-cell matrix-head">POSITIVE</div><div className="matrix-cell matrix-head">NEGATIVE</div>
                <div className="matrix-cell matrix-label">POSITIVE</div><div className="matrix-cell matrix-value"><small>TRUE POSITIVE</small><strong>{tp}</strong></div><div className="matrix-cell matrix-value"><small>FALSE NEGATIVE</small><strong>{fn}</strong></div>
                <div className="matrix-cell matrix-label">NEGATIVE</div><div className="matrix-cell matrix-value"><small>FALSE POSITIVE</small><strong>{fp}</strong></div><div className="matrix-cell matrix-value"><small>TRUE NEGATIVE</small><strong>{metrics.tn}</strong></div>
              </div>
              <div className="matrix-controls">
                <label>TRUE POSITIVE<input type="number" min="0" max="100" value={tp} onChange={(event) => changeCount(setTp,event.target.value,100-fp-fn)}/></label>
                <label>FALSE POSITIVE<input type="number" min="0" max="100" value={fp} onChange={(event) => changeCount(setFp,event.target.value,100-tp-fn)}/></label>
                <label>FALSE NEGATIVE<input type="number" min="0" max="100" value={fn} onChange={(event) => changeCount(setFn,event.target.value,100-tp-fp)}/></label>
                <small>Each count is capped at 100. True negatives are the remainder of a 100-case example.</small>
              </div>
            </div>
            <div className="computed-metrics">
              <Metric label="PRECISION" value={percent(metrics.precision)} formula="TP / (TP + FP)"/>
              <Metric label="RECALL" value={percent(metrics.recall)} formula="TP / (TP + FN)"/>
              <Metric label="F1 SCORE" value={percent(metrics.f1)} formula="2 × P × R / (P + R)"/>
            </div>
          </>}

          <div className="lab-explanation"><div><span>WHAT YOU ARE EXPLORING</span><h3>{selected.title}</h3><p>{selected.body}</p></div><div className="lab-tags">{selected.tags.map((tag,i)=><span key={tag}><i>0{i+1}</i>{tag}</span>)}</div></div>
        </div>
      </div>
    </div>
  </section>;
}
