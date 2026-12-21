"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    name: "Understand",
    label: "THE PROBLEM",
    question: "Who needs this, and what are they struggling to do?",
    work: "I identify the user, the friction in their current process and what a useful result should look like.",
    example: "For AutoTubeAI: making video production easier to manage from research through final review.",
    output: "A clear problem and a defined outcome",
  },
  {
    number: "02",
    name: "Plan",
    label: "THE SYSTEM",
    question: "What needs to happen, and how do the parts connect?",
    work: "I map the user journey, data, screens, APIs and background tasks before deciding how to build them.",
    example: "For AutoTubeAI: connecting research, scripting, narration, visuals, rendering and review into one workflow.",
    output: "A workflow and technical plan",
  },
  {
    number: "03",
    name: "Build",
    label: "THE PRODUCT",
    question: "How does the idea become something people can use?",
    work: "I build the interface and backend, connect services and data, and make system progress understandable to the user.",
    example: "Using a web interface, APIs and background processing to coordinate longer-running production steps.",
    output: "Working features connected end to end",
  },
  {
    number: "04",
    name: "Test & improve",
    label: "THE RESULT",
    question: "Does it work reliably for the person using it?",
    work: "I run complete workflows, check edge cases and improve clarity, accessibility and performance.",
    example: "Checking that each production stage completes and the resulting video can be reviewed.",
    output: "A tested product and a list of next improvements",
  },
];

export default function HomeSystemVisual() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section className="home-system-visual" aria-label="How I turn an idea into a working product">
      <div className="system-visual-top">
        <span><i /> HOW I WORK</span>
        <span className="system-visual-status"><CheckCircle2 size={13} /> PROBLEM TO PRODUCT</span>
      </div>

      <div className="process-intro">
        <h2>How an idea becomes a working product</h2>
        <p>A practical example, using my AutoTubeAI project.</p>
      </div>

      <div className="system-flow" role="group" aria-label="Choose a step in my development process">
        {steps.map((item, index) => (
          <div className="system-flow-step" key={item.number}>
            <button
              type="button"
              className={"system-node" + (active === index ? " is-active" : "")}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span className="system-node-index">{item.number}</span>
              <span className="system-node-name">{item.name}</span>
              <span className="system-node-label">{item.label}</span>
            </button>
            {index < steps.length - 1 && <span className="system-connector" aria-hidden="true"><ArrowRight size={14} /></span>}
          </div>
        ))}
      </div>

      <div className="system-detail" aria-live="polite">
        <div className="system-detail-index">STEP {step.number}</div>
        <div className="system-detail-copy">
          <h3>{step.question}</h3>
          <p>{step.work}</p>
        </div>
        <div className="system-example">
          <span>IN PRACTICE</span>
          <p>{step.example}</p>
        </div>
        <div className="system-detail-output">
          <span>WHAT THIS PRODUCES</span>
          <strong>{step.output}</strong>
        </div>
      </div>
      <p className="system-visual-bottom"><span>SELECT EACH STEP TO SEE WHAT I ACTUALLY DO.</span></p>
    </section>
  );
}
