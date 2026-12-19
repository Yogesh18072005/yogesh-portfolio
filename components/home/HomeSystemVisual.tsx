"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";

const stages = [
  {
    id: "01",
    name: "Understand",
    label: "PROBLEM",
    title: "Start with the friction.",
    detail: "Identify who the workflow serves, what slows them down and what a useful outcome should look like.",
    output: "A clearly framed problem",
  },
  {
    id: "02",
    name: "Connect",
    label: "SYSTEM",
    title: "Make the parts work together.",
    detail: "Shape the data, interfaces, APIs and background work into a flow with clear responsibilities.",
    output: "A coherent system",
  },
  {
    id: "03",
    name: "Build",
    label: "INTERFACE",
    title: "Make complexity feel usable.",
    detail: "Turn system behaviour into clear screens, meaningful feedback and interactions that explain what is happening.",
    output: "A usable product experience",
  },
  {
    id: "04",
    name: "Evaluate",
    label: "EVIDENCE",
    title: "Check the result, not the promise.",
    detail: "Use tests, accessibility checks and performance measurements to understand what works and what needs to improve.",
    output: "Evidence for the next decision",
  },
];

export default function HomeSystemVisual() {
  const [active, setActive] = useState(1);
  const [inspecting, setInspecting] = useState(false);
  const stage = stages[active];

  return (
    <section className="home-system-visual" aria-label="Interactive engineering process">
      <div className="system-visual-top">
        <span><i /> SYSTEM MAP / 001</span>
        <span className="system-visual-status"><Check size={12} /> HUMAN-LED · ITERATIVE</span>
      </div>

      <div className="system-map">
        <div className="system-map-axis" aria-hidden="true"><span>INPUT</span><span>OUTPUT</span></div>
        <div className="system-flow" role="group" aria-label="Select an engineering stage">
          {stages.map((item, index) => (
            <div className="system-flow-step" key={item.id}>
              <button
                type="button"
                className={"system-node" + (active === index ? " is-active" : "")}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <span className="system-node-index">{item.id}</span>
                <span className="system-node-name">{item.name}</span>
                <span className="system-node-label">{item.label}</span>
              </button>
              {index < stages.length - 1 && <span className="system-connector" aria-hidden="true"><ChevronRight size={15} /></span>}
            </div>
          ))}
        </div>
        <div className="system-map-baseline"><span>DEFINE</span><span>DESIGN</span><span>IMPLEMENT</span><span>VERIFY</span></div>
      </div>

      <div className="system-detail" aria-live="polite">
        <div className="system-detail-index">STAGE {stage.id} <span>/</span> {stage.label}</div>
        <div className="system-detail-copy">
          <h2>{stage.title}</h2>
          <p>{stage.detail}</p>
        </div>
        <div className="system-detail-output"><span>EXPECTED OUTPUT</span><strong>{stage.output}</strong></div>
      </div>

      <div className="system-visual-bottom">
        <span>SELECT A NODE TO TRACE THE THINKING</span>
        <button type="button" aria-expanded={inspecting} onClick={() => setInspecting((value) => !value)}>
          {inspecting ? "Close inspection" : "Inspect the method"}
          {inspecting ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
        </button>
      </div>

      {inspecting && (
        <div className="system-inspection">
          <div><span>DECISION</span><strong>Make the problem explicit before choosing the technology.</strong></div>
          <div><span>TRADE-OFF</span><strong>Prefer a smaller, understandable system over complexity without evidence.</strong></div>
          <div><span>QUALITY BAR</span><strong>Usability, accessibility and measured performance belong in the build—not after it.</strong></div>
        </div>
      )}
    </section>
  );
}
