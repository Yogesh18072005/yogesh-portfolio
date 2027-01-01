"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

type InspectPanelProps = {
  eyebrow: string;
  title: string;
  decision: string;
  tradeoff: string;
  implementation: string;
  evidence: string;
};

export default function InspectPanel(props: InspectPanelProps) {
  const [open, setOpen] = useState(false);
  return (
    <section className="inspect-panel" aria-label={props.eyebrow + " engineering notes"}>
      <button className="inspect-panel-trigger" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <span><span className="inspect-panel-mark">i</span><span><small>{props.eyebrow}</small><strong>{props.title}</strong></span></span>
        <span>{open ? "Close inspection" : "Inspect the decisions"} {open ? <ArrowUpRight size={15}/> : <ArrowDownRight size={15}/>}</span>
      </button>
      {open && <div className="inspect-panel-grid">
        <article><small>01 / DECISION</small><p>{props.decision}</p></article>
        <article><small>02 / TRADE-OFF</small><p>{props.tradeoff}</p></article>
        <article><small>03 / IMPLEMENTATION</small><p>{props.implementation}</p></article>
        <article><small>04 / EVIDENCE</small><p>{props.evidence}</p></article>
      </div>}
    </section>
  );
}
