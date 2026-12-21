import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import HeroWordReveal from "@/components/home/HeroWordReveal";
import "./home-immersive.css";


const projects = [
  {
    name: "AutoTubeAI",
    tag: "FULL-STACK PRODUCT / VIDEO WORKFLOW",
    desc: "A local-first tool for taking a video from topic research and script to narration, visuals, rendering and review.",
    proof: "Shows: workflow orchestration · APIs · background jobs · media processing",
    logo: "/project-logos/autotubeai.svg",
    href: "/projects/autotubeai",
    tone: "orange",
  },
  {
    name: "BrandPulse",
    tag: "AI / DATA / BUSINESS INTELLIGENCE",
    desc: "A platform that examines how AI assistants describe a business, highlights visibility gaps and organizes evidence-backed improvements.",
    proof: "Shows: AI integrations · data analysis · evidence-led reporting",
    logo: "/project-logos/brandpulse.svg",
    href: "/projects/brandpulse",
    tone: "violet",
  },
  {
    name: "ViralCut",
    tag: "VIDEO TOOLING / CREATIVE WORKFLOWS",
    desc: "A tool for turning long videos into short clips through transcription, moment discovery, vertical reframing, captions and export.",
    proof: "Shows: transcription · media processing · interactive editing",
    logo: "/project-logos/viralcut.svg",
    href: "/projects/viralcut",
    tone: "lime",
  },
];



export default function Home() {
  return (
    <main id="main-content" className="site-shell home-page portfolio-world immersive-home">
      <SiteNav />

      <section className="home-hero identity-hero" data-scroll-stage="understand">
        <div className="hero-copy">
          <div className="eyebrow"><i /> B.TECH COMPUTER SCIENCE · SRM UNIVERSITY SONIPAT</div>
          <p className="hero-index">FULL-STACK DEVELOPMENT / PRACTICAL AI &amp; ML / PRODUCT ENGINEERING</p>
          <HeroWordReveal><span className="hero-word">I turn complex ideas</span><br /><em><span className="hero-word">into software people can use.</span></em></HeroWordReveal>
          <p className="hero-summary">I’m a B.Tech Computer Science student at SRM University Sonipat. I enjoy understanding how technology works, experimenting with AI/ML, and building full-stack products that turn ideas into useful tools.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/projects">Explore my projects <ArrowUpRight size={17} /></Link>
            <Link className="text-link" href="/contact">Get in touch <ArrowRight size={16} /></Link>
          </div>
          <p className="hero-proof-line">CURIOUS BY NATURE · HANDS-ON BY CHOICE · ALWAYS BUILDING</p>
          <div className="hero-footnote"><span>01 / 04</span><span>SCROLL TO EXPLORE MY WORLD</span></div>
        </div>
        <aside className="hero-robot-stage" aria-label="Illustration of a futuristic engineering robot">
          <div className="robot-stage-header"><span><i /> AUTONOMOUS SYSTEMS / CONCEPT 01</span><span>FIG. 001</span></div>
          <div className="robot-stage-grid" aria-hidden="true" />
          <svg className="robot-figure" viewBox="0 0 420 520" role="img" aria-label="Full-body silver humanoid engineering robot with cyan illuminated details">
            <defs>
              <linearGradient id="robotShell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7f8"/><stop offset=".42" stopColor="#aebbc1"/><stop offset="1" stopColor="#64747d"/></linearGradient>
              <linearGradient id="robotLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f1f4"/><stop offset="1" stopColor="#82939c"/></linearGradient>
              <linearGradient id="robotDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34434b"/><stop offset="1" stopColor="#111b21"/></linearGradient>
              <linearGradient id="robotGlow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3f8ff"/><stop offset="1" stopColor="#4cb8ce"/></linearGradient>
              <filter id="robotShadow" x="-40%" y="-30%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>
            </defs>
            <ellipse cx="210" cy="493" rx="118" ry="13" fill="#000" opacity=".38" filter="url(#robotShadow)"/>
            <g stroke="#52636c" strokeWidth="3" strokeLinejoin="round">
              <path d="M177 112 L177 132 L243 132 L243 112" fill="url(#robotDark)"/>
              <path d="M158 137 Q210 119 262 137 L286 164 L274 267 Q210 295 146 267 L134 164Z" fill="url(#robotShell)"/>
              <path d="M170 150 L210 140 L250 150 L261 246 Q210 267 159 246Z" fill="url(#robotDark)"/>
              <path d="M181 160 L210 151 L239 160 L247 224 L210 240 L173 224Z" fill="#25343c"/>
              <path d="M191 171 L210 165 L229 171 L236 213 L210 224 L184 213Z" fill="url(#robotGlow)" stroke="#8fe8f4"/>
              <path d="M144 155 L113 169 L98 234 L117 246 L145 205Z" fill="url(#robotLight)"/>
              <path d="M276 155 L307 169 L322 234 L303 246 L275 205Z" fill="url(#robotLight)"/>
              <path d="M103 232 L91 283 L105 296 L124 287 L132 248Z" fill="url(#robotDark)"/>
              <path d="M317 232 L329 283 L315 296 L296 287 L288 248Z" fill="url(#robotDark)"/>
              <path d="M91 282 L82 320 L98 332 L115 319 L105 294Z" fill="url(#robotShell)"/>
              <path d="M329 282 L338 320 L322 332 L305 319 L315 294Z" fill="url(#robotShell)"/>
              <path d="M147 268 L273 268 L258 305 L162 305Z" fill="url(#robotDark)"/>
              <path d="M164 302 L256 302 L246 329 L174 329Z" fill="url(#robotShell)"/>
              <path d="M172 326 L205 326 L199 394 L168 402 L151 378Z" fill="url(#robotLight)"/>
              <path d="M215 326 L248 326 L269 378 L252 402 L221 394Z" fill="url(#robotLight)"/>
              <path d="M168 397 L199 392 L195 453 L164 462 L151 443Z" fill="url(#robotDark)"/>
              <path d="M221 392 L252 397 L269 443 L256 462 L225 453Z" fill="url(#robotDark)"/>
              <path d="M163 454 L195 449 L201 476 L187 489 L137 489 L132 478Z" fill="url(#robotShell)"/>
              <path d="M225 449 L257 454 L288 478 L283 489 L233 489 L219 476Z" fill="url(#robotShell)"/>
              <path d="M160 333 L198 338 M222 338 L260 333 M160 421 L196 417 M224 417 L260 421" fill="none" stroke="#52636c" strokeWidth="5"/>
              <path d="M165 347 L185 347 M235 347 L255 347 M166 431 L188 431 M232 431 L254 431" fill="none" stroke="#8bd8e8" strokeWidth="3"/>
            </g>
            <g stroke="#52636c" strokeWidth="3" strokeLinejoin="round">
              <path d="M163 32 Q210 8 257 32 L269 75 L253 117 Q210 140 167 117 L151 75Z" fill="url(#robotShell)"/>
              <path d="M163 52 Q210 30 257 52 L251 91 Q210 113 169 91Z" fill="url(#robotDark)"/>
              <path d="M177 68 L199 63 L199 77 L177 82Z M221 63 L243 68 L243 82 L221 77Z" fill="url(#robotGlow)" stroke="#8bd8e8"/>
              <path d="M195 100 L225 100 L220 109 L200 109Z" fill="#35464e"/>
              <path d="M151 59 L137 67 L139 95 L155 99 M269 59 L283 67 L281 95 L265 99" fill="url(#robotLight)"/>
              <path d="M184 119 L236 119 L242 136 L178 136Z" fill="url(#robotDark)"/>
            </g>
            <g fill="none" stroke="#8bd8e8" strokeWidth="2" opacity=".95">
              <path d="M210 178 L210 206 M197 192 L223 192"/>
              <path d="M143 176 L130 190 M277 176 L290 190"/>
              <path d="M184 362 L184 383 M236 362 L236 383"/>
            </g>
          </svg>
          <div className="robot-callout robot-callout-left"><span>01 / PERCEPTION</span><b>Observe</b><i /></div>
          <div className="robot-callout robot-callout-right"><span>02 / REASONING</span><b>Understand</b><i /></div>
          <div className="robot-callout robot-callout-bottom"><span>03 / EXECUTION</span><b>Build with purpose</b><i /></div>
          <div className="robot-stage-footer"><span>HUMAN-CENTRED ENGINEERING</span><span>DESIGN / SYSTEMS / SOFTWARE</span></div>
        </aside>
      </section>

      <section className="home-focus" data-scroll-stage="plan">
        <div className="section-topline"><span>WHAT I EXPLORE</span><span>INTERESTS / 02</span></div>
        <h2>I like understanding how things work — <em>then making them useful.</em></h2>
        <div className="focus-words" aria-label="Areas of interest">
          <span>Software engineering</span><i />
          <span>Artificial intelligence</span><i />
          <span>Data and automation</span><i />
          <span>Human-centred experiences</span>
        </div>
      </section>

      <section className="featured-home" data-scroll-stage="build">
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
              <div><small>{project.tag}</small><h3>{project.name}<b>.</b></h3><p>{project.desc}</p><span className="home-project-proof">{project.proof}</span></div>
              <span className="project-enter">EXPLORE CASE STUDY <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-invite home-potential" data-scroll-stage="improve">
        <div className="approach-heading">
          <div className="approach-title">
            <span className="eyebrow">WHAT COMES NEXT</span>
            <h2>Early in my journey.<br /><em>Big on building.</em></h2>
          </div>
          <p className="approach-intro">I’m developing the ability to take on bigger problems by learning deeply, experimenting with new tools and building complete products. I care about both the engineering underneath and the experience people actually use.</p>
        </div>
        <div className="approach-content potential-content">
          <p className="potential-statement">I want to keep growing into an engineer who can understand a difficult problem, design the right system and deliver software that makes a meaningful difference.</p>
          <div className="hero-cta">
            <Link className="button-bright" href="/about">More about me <ArrowUpRight size={16} /></Link>
            <Link className="text-link" href="/lab">Explore my tech lab <ArrowRight size={16} /></Link>
          </div>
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
