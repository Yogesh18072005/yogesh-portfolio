import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowRight, ArrowUpRight, Github, Search, FileText, Clapperboard, ShieldCheck, CheckCircle2 } from "lucide-react";


const projects = [
  {
    name: "AutoTubeAI",
    tag: "GENERATIVE MEDIA / WORKFLOW ORCHESTRATION",
    desc: "A local-first workspace that connects research, scripting, narration, rendering and review in one production flow.",
    logo: "/project-logos/autotubeai.svg",
    href: "/projects/autotubeai",
    tone: "orange",
  },
  {
    name: "BrandPulse",
    tag: "AI VISIBILITY / BUSINESS INTELLIGENCE",
    desc: "An evidence-led platform for understanding how AI assistants represent a business and where its visibility can improve.",
    logo: "/project-logos/brandpulse.svg",
    href: "/projects/brandpulse",
    tone: "violet",
  },
  {
    name: "ViralCut",
    tag: "AI CREATIVE TOOLING",
    desc: "A video workflow for finding meaningful moments, shaping vertical clips and building polished exports.",
    logo: "/project-logos/viralcut.svg",
    href: "/projects/viralcut",
    tone: "lime",
  },
];

const principles = [
  { number: "01", title: "Understand the problem", text: "Start with the person using the product, the friction they face and the outcome that would actually help." },
  { number: "02", title: "Design the system", text: "Connect interfaces, APIs, data and background work into a flow that can be understood and improved." },
  { number: "03", title: "Make it usable", text: "Treat clarity, feedback, performance and the small interaction details as part of the engineering." },
];

export default function Home() {
  return (
    <main className="site-shell home-page portfolio-world immersive-home">
      <SiteNav />

      <section className="home-hero">
        <div className="hero-grid-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><i /> COMPUTER SCIENCE · FULL-STACK · AI/ML</div>
          <p className="hero-index">INDEPENDENTLY CURIOUS. INTENTIONALLY BUILT.</p>
          <h1>Ideas deserve<br />more than <em>ordinary.</em><br /><span>They deserve engineering.</span></h1>
          <p className="hero-summary">I’m Yogesh Chhikara — a computer science student exploring how thoughtful software, intelligent workflows and strong interfaces can turn useful ideas into real products.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/projects">Explore selected work <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/about">How I think and build <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span>01 / 05</span><span>BUILT AROUND REAL PROBLEMS</span></div>
        </div>

        <div className="hero-art pipeline-art" aria-label="AutoTubeAI production pipeline: research, script, render and human approval">
          <div className="pipeline-panel">
            <div className="pipeline-panel-top">
              <div>
                <span className="pipeline-kicker">AUTOTUBEAI / PRODUCTION FLOW</span>
                <h2>From idea to <em>finished video.</em></h2>
              </div>
              <span className="pipeline-live"><i /> PIPELINE</span>
            </div>
            <div className="pipeline-track" aria-label="Four production stages">
              <article className="pipeline-stage">
                <span className="pipeline-stage-icon"><Search size={19} /></span>
                <div className="pipeline-stage-copy"><span>01 / DISCOVER</span><h3>Research</h3><p>Gather sources and useful evidence.</p></div>
                <CheckCircle2 className="pipeline-check" size={17} />
              </article>
              <div className="pipeline-connector"><i /></div>
              <article className="pipeline-stage">
                <span className="pipeline-stage-icon"><FileText size={19} /></span>
                <div className="pipeline-stage-copy"><span>02 / STRUCTURE</span><h3>Script</h3><p>Shape the story, narration and scenes.</p></div>
                <CheckCircle2 className="pipeline-check" size={17} />
              </article>
              <div className="pipeline-connector"><i /></div>
              <article className="pipeline-stage">
                <span className="pipeline-stage-icon"><Clapperboard size={19} /></span>
                <div className="pipeline-stage-copy"><span>03 / PRODUCE</span><h3>Render</h3><p>Bring visuals, motion and audio together.</p></div>
                <span className="pipeline-stage-state">RENDER</span>
              </article>
              <div className="pipeline-connector"><i /></div>
              <article className="pipeline-stage approval-stage">
                <span className="pipeline-stage-icon"><ShieldCheck size={19} /></span>
                <div className="pipeline-stage-copy"><span>04 / QUALITY GATE</span><h3>Human approval</h3><p>Review the assembled video before delivery.</p></div>
                <span className="pipeline-stage-state approval-state">REVIEW</span>
              </article>
            </div>
            <div className="pipeline-panel-foot"><span>ONE CONNECTED WORKFLOW</span><span><i /> FINAL VIDEO REVIEW</span></div>
          </div>
          <span className="pipeline-orbit orbit-one" />
          <span className="pipeline-orbit orbit-two" />
        </div>

      </section>

      <section className="home-strip" aria-label="Areas of interest">
        <div><span className="strip-number">01</span><strong>Build</strong><small>PRODUCTS WITH PURPOSE</small></div>
        <div><span className="strip-number">02</span><strong>Connect</strong><small>AI / DATA / SYSTEMS</small></div>
        <div><span className="strip-number">03</span><strong>Refine</strong><small>INTERACTION & EXPERIENCE</small></div>
      </section>

      <section className="featured-home">
        <div className="section-topline"><span>SELECTED WORK / PROJECTS</span><Link href="/projects">EXPLORE ALL PROJECTS <ArrowUpRight size={14} /></Link></div>
        <div className="featured-heading">
          <h2>Proof of<br /><em>curiosity.</em></h2>
          <p>Different problem spaces, connected by the same instinct: understand how something works, find the friction and build a more useful way forward.</p>
        </div>
        <div className="home-project-grid">
          {projects.map((project, index) => (
            <Link href={project.href} className={"home-project " + project.tone} key={project.name}>
              <div className="home-project-top"><span>0{index + 1} / SELECTED BUILD</span><ArrowUpRight size={18} /></div>
              <div className="home-project-logo"><Image src={project.logo} alt={project.name + " logo"} width={74} height={74} /></div>
              <div><small>{project.tag}</small><h3>{project.name}<b>.</b></h3><p>{project.desc}</p></div>
              <span className="project-enter">EXPLORE CASE STUDY <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-invite">
        <div className="approach-heading">
          <div className="approach-title">
            <span className="eyebrow">THE ENGINEERING APPROACH</span>
            <h2>Think clearly.<br /><em>Build deliberately.</em></h2>
          </div>
          <p className="approach-intro">Good software is more than a working screen. It is a chain of decisions — from understanding a problem to designing a dependable system and making the result feel effortless to use.</p>
        </div>
        <div className="approach-content">
          <div className="approach-grid">
            {principles.map((item) => (
              <article className="approach-card" key={item.number}>
                <span className="approach-number">{item.number}<i /></span>
                <span className="approach-kicker">PRINCIPLE</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="approach-card-index">ENGINEERING / {item.number}</span>
              </article>
            ))}
          </div>
          <Link className="button-bright" href="/about">More about my approach <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>BUILT WITH INTENT · © 2026</span>
        <div><Link href="/projects">PROJECTS</Link><Link href="/lab">TECH LAB</Link><Link href="/contact">CONTACT</Link><a href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={15} /></a></div>
      </footer>
    </main>
  );
}
