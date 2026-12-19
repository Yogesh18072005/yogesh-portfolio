"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Mail,
  Code2, Layers3, Sparkles, Boxes, ExternalLink, Cpu, Workflow, Palette
} from "lucide-react";
import ExperienceNavigation from "@/components/experience/ExperienceNavigation";
import CapabilityConstellation from "@/components/experience/CapabilityConstellation";
import EngineeringLab from "@/components/experience/EngineeringLab";

const ExperienceCanvas = dynamic(
  () => import("@/components/experience/ExperienceCanvas"),
  { ssr: false, loading: () => <div className="canvas-fallback" aria-hidden="true" /> },
);

const projects = [
  {
    id: "project-autotube", number: "01", name: "AutoTubeAI", category: "AI VIDEO PRODUCTION",
    description: "An AI-assisted video production system exploring how research, scripting, voice, visual planning and rendering can work together in one orchestrated pipeline.",
    stack: ["Next.js", "FastAPI", "Celery", "Blender", "FFmpeg"],
    href: "https://github.com/Yogesh18072005/AutoTubeAI-Advanced", visual: "autotube", note: "ORCHESTRATION / GENERATIVE MEDIA",
  },
  {
    id: "project-brandpulse", number: "02", name: "BrandPulse", category: "AI VISIBILITY INTELLIGENCE",
    description: "An evidence-led product concept for analysing how brands appear across AI-driven discovery, turning findings into structured diagnoses and recommendations.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    href: "https://github.com/Yogesh18072005/Brandplus", visual: "brandpulse", note: "RESEARCH / EVIDENCE / INSIGHTS",
  },
  {
    id: "project-viralcut", number: "03", name: "ViralCut", category: "AI CREATIVE TOOLING",
    description: "A short-form editing workflow exploring transcription, moment discovery, reframing, animated captions and FFmpeg-based video assembly.",
    stack: ["React", "TypeScript", "Python", "Whisper", "FFmpeg"],
    href: "https://github.com/Yogesh18072005/ViralCut", visual: "viralcut", note: "VIDEO / TRANSCRIPTION / EDITING",
  },
];

const toolkit = [
  { icon: Code2, title: "Full-stack", detail: "React · Next.js · TypeScript · Node.js · Express · REST APIs" },
  { icon: Layers3, title: "Backend & data", detail: "Python · FastAPI · PostgreSQL · MongoDB · Supabase" },
  { icon: Sparkles, title: "AI & machine learning", detail: "LLM integration · AI workflows · automation · model experimentation" },
  { icon: Boxes, title: "Creative engineering", detail: "Three.js · Blender · FFmpeg · Git · interactive interfaces" },
];

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Home() {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const startSmoothScroll = async () => {
      const [{ default: Lenis }, gsapImport, triggerImport] = await Promise.all([
        import("lenis"), import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      const gsap = gsapImport.gsap;
      const ScrollTrigger = triggerImport.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();
      cleanup = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    };
    void startSmoothScroll();
    return () => { cancelled = true; cleanup?.(); };
  }, [reduceMotion]);

  return (
    <main className="portfolio-world">
      <ExperienceCanvas />
      <div className="scene-atmosphere" aria-hidden="true" />
      <div className="world-vignette" aria-hidden="true" />
      <ExperienceNavigation />

      <section className="hero-scene scene-section" id="top">
        <div className="hero-content content-shell">
          <motion.div className="eyebrow" initial={reduceMotion ? false : "hidden"} animate="visible" variants={reveal}>
            <span className="status-pulse" /> COMPUTER SCIENCE STUDENT <span className="eyebrow-rule" /> CREATIVE TECHNOLOGIST <span className="eyebrow-rule" /> INDIA
          </motion.div>
          <motion.h1 initial={reduceMotion ? false : "hidden"} animate="visible" transition={{ delay: 0.12 }} variants={reveal}>
            I build at the<br />intersection of <span className="gradient-type">code</span><br />& intelligence<span className="heading-period">.</span>
          </motion.h1>
          <motion.p className="hero-description" initial={reduceMotion ? false : "hidden"} animate="visible" transition={{ delay: 0.22 }} variants={reveal}>
            I&apos;m Yogesh — a developer exploring full-stack engineering, AI/ML and the art of turning ambitious ideas into thoughtful digital experiences.
          </motion.p>
          <motion.div className="hero-capabilities" initial={reduceMotion ? false : "hidden"} animate="visible" transition={{ delay: 0.28 }} variants={reveal}>
            <span><Code2 size={13} /> FULL-STACK</span><i />
            <span><Cpu size={13} /> AI / ML</span><i />
            <span><Palette size={13} /> CREATIVE CODE</span>
          </motion.div>
          <motion.div className="hero-actions" initial={reduceMotion ? false : "hidden"} animate="visible" transition={{ delay: 0.34 }} variants={reveal}>
            <a className="button-primary" href="#work">Explore selected work <ArrowDownRight size={16} /></a>
            <a className="button-quiet" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
          </motion.div>
        </div>
        <div className="hero-orbit-label"><span>FIELD / 001</span><b>IDEAS IN MOTION</b><i /></div>
        <div className="hero-coordinate" aria-hidden="true"><span>BUILD / EXPLORE / REPEAT</span><strong>DESIGN × ENGINEERING</strong></div>
        <div className="hero-world-hint"><span className="hint-line" /> SCROLL TO EXPLORE THE WORLD <ArrowDown size={13} /></div>
        <div className="hero-side-note">ENGINEERING<br />MEETS IMAGINATION</div>
      </section>

      <section className="about-scene scene-section" id="about">
        <div className="section-content content-shell about-content">
          <motion.div initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
            <div className="section-kicker"><span>01</span> / THE PERSON BEHIND THE BUILDS</div>
            <h2>Curiosity is the<br /><span className="gradient-type">starting point.</span></h2>
          </motion.div>
          <motion.div className="about-copy" initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal} transition={{ delay: 0.12 }}>
            <p className="about-lede">I enjoy turning ambitious ideas into software people can actually use.</p>
            <p>As a computer science student, I work across full-stack development, AI-powered workflows, automation and creative applications. I care about the details behind the interface: architecture, reliability, performance and the decisions that make a product useful.</p>
            <p>I&apos;m continuously learning, experimenting and looking for problems worth solving.</p>
            <a className="inline-link" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer">Explore my GitHub <ArrowUpRight size={14} /></a>
          </motion.div>
        </div>
        <div className="scene-caption">THE ORBIT BECOMES A FIELD OF IDEAS</div>
      </section>

      <CapabilityConstellation />

      <EngineeringLab />

      <section className="work-scene scene-section" id="work">
        <div className="section-content content-shell">
          <motion.div className="work-heading" initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
            <div><div className="section-kicker"><span>04</span> / SELECTED ENGINEERING BUILDS</div><h2>Ideas, made <span className="gradient-type">tangible.</span></h2></div>
            <p>Three focused builds. Different problems. One consistent curiosity for making complex things useful.</p>
          </motion.div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article className={`project-card ${project.visual}`} id={project.id} key={project.id}
                initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.16 }}
                variants={reveal} transition={{ delay: index * 0.1 }}
                whileHover={reduceMotion ? undefined : { y: -8, transition: { duration: 0.25 } }}>
                <div className="project-card-top"><span>PROJECT / {project.number}</span><span className="project-status"><i /> FEATURED BUILD</span></div>
                <div className="project-art" aria-hidden="true">
                  <div className="project-art-grid" />
                  {project.visual === "brandpulse" && <Image className="project-brand-logo brandpulse-logo" src="/project-logos/brandpulse.svg" alt="BrandPulse official repository logo" width={76} height={76} />}
                  {project.visual === "viralcut" && <Image className="project-brand-logo viralcut-logo" src="/project-logos/viralcut.svg" alt="ViralCut official repository logo" width={76} height={76} />}
                  {project.visual === "autotube" && <Image className="project-brand-logo autotube-logo" src="/project-logos/autotubeai.svg" alt="AutoTubeAI official project logo" width={76} height={76} />}
                  {project.visual === "autotube" && <><div className="art-core art-core-orbit"><span>A</span></div><div className="art-track track-one" /><div className="art-track track-two" /><div className="art-node node-one" /><div className="art-node node-two" /></>}
                  {project.visual === "brandpulse" && <><div className="pulse-radar"><i /><i /><i /><b /></div><div className="pulse-data"><span>VISIBILITY</span><strong>INSIGHT / 01</strong></div></>}
                  {project.visual === "viralcut" && <><div className="timeline-visual"><i /><i /><i /><i /><i /><span /></div><div className="cut-play">▶</div></>}
                </div>
                <div className="project-card-body">
                  <div className="project-category">{project.category}</div><h3>{project.name}<span>.</span></h3><p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-card-footer"><span>{project.note}</span><a href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} GitHub repository`}>VIEW REPOSITORY <ExternalLink size={14} /></a></div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
        <div className="scene-caption">THREE BUILDS / THREE ENGINEERING JOURNEYS</div>
      </section>

      <section className="toolkit-scene scene-section" id="stack">
        <div className="section-content content-shell">
          <motion.div initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
            <div className="section-kicker"><span>05</span> / ENGINEERING TOOLCHAIN</div>
            <h2>Different tools.<br /><span className="gradient-type">Connected thinking.</span></h2>
            <p className="toolkit-intro">The network is a metaphor for how I approach building: connect the right technologies to solve the right problem.</p>
          </motion.div>
          <div className="toolkit-grid">
            {toolkit.map(({ icon: Icon, title, detail }, index) => (
              <motion.div className="toolkit-card" key={title} initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ delay: index * 0.08 }}>
                <div className="toolkit-icon"><Icon size={19} /></div><h3>{title}</h3><p>{detail}</p><span className="toolkit-index">NODE / 0{index + 1}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="scene-caption">CONNECTING KNOWLEDGE TO EXECUTION</div>
      </section>

      <section className="contact-scene scene-section" id="contact">
        <div className="contact-content content-shell">
          <motion.div initial={reduceMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
            <div className="section-kicker"><span>06</span> / THE NEXT CONNECTION</div>
            <h2>Have a problem<br />worth <span className="gradient-type">solving?</span></h2>
            <p>I&apos;m open to internships, collaborations and conversations about building useful things.</p>
            <div className="contact-actions">
              <a className="button-primary" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer">Connect on GitHub <Github size={15} /></a>
              <a className="button-quiet" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><Mail size={15} /> Contact via GitHub <ArrowUpRight size={13} /></a>
            </div>
          </motion.div>
        </div>
        <footer className="world-footer content-shell">
          <a className="footer-mark" href="#top">Y<span>.</span></a>
          <span>DESIGNED & BUILT WITH INTENT · © 2026</span>
          <a href="#top">BACK TO THE BEGINNING ↑</a>
        </footer>
      </section>
    </main>
  );
}
