import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import AskPortfolio from "@/components/assistant/AskPortfolio";
import InspectPanel from "@/components/inspect/InspectPanel";
import { ArrowUpRight, Gauge, ShieldCheck, Workflow } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build Notes — Yogesh Chhikara",
  description: "Technology choices, engineering decisions, performance budgets and accessibility principles behind this portfolio.",
};

const decisions = [
  { number: "01", title: "Separate routes, connected experience", choice: "Keep Home, About, Projects, Tech Lab and Contact as distinct pages, with shared navigation and a consistent visual language.", reason: "Visitors can go directly to the information they need without traversing one long page." },
  { number: "02", title: "CSS-led visual system", choice: "Use plain CSS and small, purposeful interactions instead of adding a component framework or animation dependency.", reason: "The interface remains inspectable and avoids unnecessary runtime and bundle cost." },
  { number: "03", title: "Load experiments when needed", choice: "Keep the heavier interactive Lab modules behind dynamic imports.", reason: "The standard portfolio routes should not pay the initial loading cost of technical demonstrations." },
  { number: "04", title: "Local portfolio guide", choice: "Start with a small, transparent keyword index in the browser.", reason: "No browser API key, external model request or unsupported generated claim is needed for basic portfolio questions." },
];

const quality = [
  { icon: Gauge, title: "Performance", text: "Measure route transitions, Largest Contentful Paint, JavaScript transfer and interaction responsiveness on real builds. No performance score is claimed until a report is attached." },
  { icon: ShieldCheck, title: "Accessibility", text: "Use semantic landmarks, visible keyboard focus, labelled controls, readable contrast and reduced-motion support. Automated and manual checks are still required." },
  { icon: Workflow, title: "Reliability", text: "Keep route destinations valid, project descriptions bounded by repository evidence and interactive demos explicit about their simplified assumptions." },
];

export default function BuildNotes() {
  return <main id="main-content" className="page-wrap page-build">
    <SiteNav />
    <header className="page-hero">
      <div className="page-kicker">05 / THE ENGINEERING RECORD</div>
      <h1 className="page-title">The work behind<br/><em>the work.</em></h1>
      <p className="page-lede">A transparent record of the decisions, constraints and quality checks behind this portfolio. Targets are separated from measurements; assumptions are called out rather than dressed up as results.</p>
      <div className="route-hero-meta"><span>BUILD NOTES / 05</span><span>DECISIONS · TRADE-OFFS · EVIDENCE</span><span>INSPECT THE SYSTEM ↓</span></div>
    </header>
    <section className="page-body">
      <InspectPanel eyebrow="PORTFOLIO ARCHITECTURE" title="Why this site is built this way" decision="Prioritize clear information architecture and fast access to verified work over visual effects that do not explain the engineering." tradeoff="A CSS-led, multi-page site gives up some cinematic 3D spectacle in exchange for lower runtime complexity and more predictable rendering." implementation="Next.js App Router, React, TypeScript, plain CSS, route-level metadata and dynamically loaded Lab experiments." evidence="Source: https://github.com/Yogesh18072005/yogesh-portfolio/tree/feat/inspectable-system. Browser and accessibility measurements: not measured yet."/>
      <section className="build-section">
        <div className="section-kicker">01 / TECHNOLOGY & RATIONALE</div>
        <h2>A small stack with clear jobs.</h2>
        <div className="build-stack-grid">
          <article><span>FRAMEWORK</span><strong>Next.js 15</strong><p>App Router, route metadata and production rendering.</p></article>
          <article><span>UI</span><strong>React 19 + TypeScript</strong><p>Component boundaries and typed interactive state.</p></article>
          <article><span>STYLING</span><strong>Plain CSS</strong><p>Explicit design tokens, responsive rules and motion budgets.</p></article>
          <article><span>ICONS</span><strong>Lucide</strong><p>Consistent interface iconography without a large UI kit.</p></article>
        </div>
      </section>
      <section className="build-section">
        <div className="section-kicker">02 / PERFORMANCE BUDGET</div>
        <h2>Targets are not results.</h2>
        <p className="build-intro">These are engineering goals for the next verification pass. They are not measured Lighthouse scores or claims about the current deployed site.</p>
        <div className="build-metrics">
          <article><span>LIGHTHOUSE PERFORMANCE</span><strong>≥ 95</strong><small>Target · mobile and desktop reports required</small></article>
          <article><span>ACCESSIBILITY</span><strong>≥ 95</strong><small>Target · automated plus manual review</small></article>
          <article><span>LCP</span><strong>≤ 1.5 s</strong><small>Target · fast connection test profile</small></article>
          <article><span>ROUTE INTERACTION</span><strong>≤ 300 ms</strong><small>Target · 4× CPU throttle, measured in browser</small></article>
        </div>
        <div className="evidence-placeholder"><div><span>MEASUREMENT STATUS</span><strong>Browser measurements not recorded yet</strong><p>This page separates target thresholds from actual measurements. Lighthouse reports, browser contrast results and 4× CPU route timings will be added only after the production-browser QA workflow completes.</p></div><span className="evidence-stamp">NOT YET MEASURED</span></div>
      </section>
      <section className="build-section">
        <div className="section-kicker">03 / DECISION LOG</div>
        <h2>Decisions with consequences.</h2>
        <div className="decision-log">{decisions.map((item)=><article key={item.number}><span>{item.number} / DECISION</span><div><h3>{item.title}</h3><p><strong>Choice:</strong> {item.choice}</p><p><strong>Reason:</strong> {item.reason}</p></div></article>)}</div>
      </section>
      <section className="build-section">
        <div className="section-kicker">04 / QUALITY PRINCIPLES</div>
        <h2>Quality is part of the implementation.</h2>
        <div className="build-quality-grid">{quality.map(({icon:Icon,title,text})=><article key={title}><Icon size={22}/><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="build-section build-next"><div><div className="section-kicker">05 / KEEP EXPLORING</div><h2>Want to inspect a real build?</h2><p>Open a project case study to see its problem, workflow, architecture decisions and known boundaries.</p></div><Link href="/projects" className="button-bright">Explore projects <ArrowUpRight size={16}/></Link></section>
      <AskPortfolio />
    </section>
    <footer className="site-footer"><Link href="/" className="footer-brand">Y<span>.</span></Link><span>BUILD NOTES / 05</span><Link href="/contact">LET’S CONNECT ↗</Link></footer>
  </main>;
}
