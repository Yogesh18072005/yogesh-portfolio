"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MoveUpRight,
  Play, Sparkles, Code2, Layers3, Boxes, Menu
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "AutoTubeAI",
    kind: "AI VIDEO PRODUCTION",
    description: "An end-to-end AI video production system that orchestrates research, scripting, voice, visual planning, rendering and quality checks into one workflow.",
    stack: ["Next.js", "FastAPI", "Celery", "Blender", "FFmpeg"],
    accent: "violet",
    href: "https://github.com/Yogesh18072005/AutoTubeAI-Advanced",
    mark: "A"
  },
  {
    number: "02",
    name: "BrandPulse",
    kind: "AI VISIBILITY INTELLIGENCE",
    description: "An evidence-led analysis platform that turns how a business appears across AI-driven discovery into structured diagnoses and actionable recommendations.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Gemini"],
    accent: "lime",
    href: "https://github.com/Yogesh18072005/Brandplus",
    mark: "B"
  },
  {
    number: "03",
    name: "ViralCut",
    kind: "AI CREATIVE TOOLING",
    description: "A short-form video editing studio combining transcription, moment discovery, smart reframing, animated captions and FFmpeg rendering.",
    stack: ["React", "TypeScript", "Python", "Whisper", "FFmpeg"],
    accent: "orange",
    href: "https://github.com/Yogesh18072005/ViralCut",
    mark: "V"
  }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

export default function Home() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : "hidden";
  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#top" aria-label="Yogesh home">Y<span>.</span></a>
        <div className="nav-links">
          <a href="#work">Work</a><a href="#about">About</a><a href="#stack">Toolkit</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:hello@yogesh.dev">Let&apos;s talk <MoveUpRight size={14}/></a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={initial} animate="visible" variants={reveal}>
            <span className="status-dot"/> AVAILABLE FOR OPPORTUNITIES <span className="eyebrow-line"/>
          </motion.div>
          <motion.h1 initial={initial} animate="visible" variants={reveal} transition={{delay:.08}}>
            Beyond code.<br/><span className="muted">Into</span> <span className="gradient-text">experiences.</span>
          </motion.h1>
          <motion.p className="hero-lede" initial={initial} animate="visible" variants={reveal} transition={{delay:.16}}>
            I&apos;m Yogesh — a software developer exploring the intersection of
            <strong> AI, engineering, and thoughtful digital experiences.</strong>
          </motion.p>
          <motion.div className="hero-actions" initial={initial} animate="visible" variants={reveal} transition={{delay:.24}}>
            <a className="button button-light" href="#work">Explore my work <ArrowDownRight size={16}/></a>
            <a className="text-link" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a>
          </motion.div>
          <motion.div className="hero-meta" initial={initial} animate="visible" variants={reveal} transition={{delay:.32}}>
            <span>BASED IN INDIA</span><i/><span>SOFTWARE DEVELOPMENT · AI</span>
          </motion.div>
        </div>
        <motion.div className="hero-art" initial={reduceMotion ? false : {opacity:0,scale:.86,rotate:8}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1.2,ease:"easeOut"}}>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="orb-core"><div className="orb-shine"/><span>Y<span className="orb-dot">.</span></span></div>
          <div className="float-tag tag-ai"><Sparkles size={13}/> AI SYSTEMS</div>
          <div className="float-tag tag-code"><Code2 size={13}/> BUILD WITH INTENT</div>
          <div className="art-cross cross-one">✳</div><div className="art-cross cross-two">✳</div>
          <div className="art-caption">IDEAS → SYSTEMS → IMPACT</div>
        </motion.div>
        <a className="scroll-cue" href="#work"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="work-section section shell" id="work">
        <div className="section-head">
          <div><div className="eyebrow">01 / SELECTED WORK</div><h2>Built to <span className="muted">solve.</span></h2></div>
          <p>A focused collection of products where I&apos;ve explored real engineering challenges — from AI orchestration to creative tooling.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <motion.article className={`project-card ${project.accent}`} key={project.number} initial={initial} whileInView="visible" viewport={{once:true,amount:.18}} variants={reveal}>
              <div className="project-visual">
                <div className="visual-grid"/>
                <div className="visual-index">{project.number} / 03</div>
                <div className="visual-orbit"><div className="visual-ring ring-a"/><div className="visual-ring ring-b"/><div className="visual-monogram">{project.mark}</div></div>
                <div className="visual-bottom"><span>SELECTED PROJECT</span><span>2025 — 2026</span></div>
              </div>
              <div className="project-info">
                <div className="project-kind">{project.kind}</div>
                <h3>{project.name}<span>.</span></h3>
                <p>{project.description}</p>
                <div className="chips">{project.stack.map(item=><span key={item}>{item}</span>)}</div>
                <a className="project-link" href={project.href} target="_blank" rel="noreferrer">Explore repository <ArrowUpRight size={16}/></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="shell about-grid">
          <div><div className="eyebrow">02 / A LITTLE ABOUT ME</div><h2>Curiosity is<br/>my <span className="gradient-text">compass.</span></h2></div>
          <div className="about-copy">
            <p className="about-lede">I enjoy turning ambitious ideas into software people can actually use.</p>
            <p>My work spans full-stack development, AI-powered workflows, automation and creative applications. I care about the details behind the interface: architecture, reliability, performance and the decisions that make a product useful.</p>
            <p>I&apos;m continuously learning, experimenting and looking for problems worth solving.</p>
            <a className="text-link" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </section>

      <section className="stack-section section shell" id="stack">
        <div className="eyebrow">03 / MY TOOLKIT</div><h2>Tools are means.<br/><span className="muted">Thinking is the edge.</span></h2>
        <div className="tool-grid">
          <div className="tool-card"><Code2/><h3>Frontend</h3><p>React · Next.js · TypeScript · JavaScript · HTML · CSS</p></div>
          <div className="tool-card"><Layers3/><h3>Backend</h3><p>Python · FastAPI · Node.js · Express · REST APIs</p></div>
          <div className="tool-card"><Sparkles/><h3>AI & Automation</h3><p>LLM integration · LangChain · Ollama · AI workflows</p></div>
          <div className="tool-card"><Boxes/><h3>Data & Tools</h3><p>PostgreSQL · MongoDB · Supabase · Git · FFmpeg</p></div>
        </div>
      </section>

      <section className="contact-section section shell" id="contact">
        <div className="contact-panel">
          <div className="eyebrow">04 / WHAT&apos;S NEXT?</div>
          <h2>Have a good<br/><span className="gradient-text">problem?</span></h2>
          <p>I&apos;m open to internships, collaborations and conversations about building useful things.</p>
          <a className="button button-light" href="mailto:hello@yogesh.dev">Get in touch <ArrowUpRight size={16}/></a>
          <div className="contact-mark">Y<span>.</span></div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#top">Y<span>.</span></a>
        <span>DESIGNED & BUILT WITH INTENT · © 2026</span>
        <div><a href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><Github size={17}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={17}/></a><a href="mailto:hello@yogesh.dev"><Mail size={17}/></a></div>
      </footer>
    </main>
  );
}
