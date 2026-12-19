import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowUpRight, Github, MessageCircle, Layers3, Lightbulb } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Yogesh Chhikara",
  description: "Connect with Yogesh Chhikara about software projects, useful ideas and engineering collaborations.",
};

export default function Contact() {
  return (
    <main className="page-wrap">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">04 / THE NEXT CONNECTION</div>
        <h1 className="page-title">Have an idea<br />worth <em>building?</em></h1>
        <p className="page-lede">I’m interested in thoughtful conversations, useful product ideas and opportunities to collaborate on engineering work that solves real problems.</p>
      </header>

      <section className="page-body">
        <div className="content-panel contact-panel">
          <div className="page-kicker">START HERE</div>
          <h2>Let’s make the first conversation useful.</h2>
          <p>GitHub is my verified public starting point. You can explore the source behind my projects, review what is currently documented and reach me through my public profile.</p>
          <div className="contact-links">
            <a href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><Github size={16} /> VISIT GITHUB <ArrowUpRight size={15} /></a>
            <Link href="/projects" className="secondary"><Layers3 size={16} /> EXPLORE PROJECTS <ArrowUpRight size={15} /></Link>
          </div>
        </div>

        <div className="about-grid" style={{ marginTop: 24 }}>
          <article className="content-panel">
            <Lightbulb size={22} aria-hidden="true" />
            <h2>Product ideas</h2>
            <p>Bring a practical problem, a rough concept or a workflow that could be made simpler with software.</p>
          </article>
          <article className="content-panel">
            <MessageCircle size={22} aria-hidden="true" />
            <h2>Engineering conversations</h2>
            <p>Talk through full-stack development, AI-assisted systems, automation or the technical decisions behind a product.</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>CONTACT / 04</span>
        <Link href="/about">ABOUT ME ↗</Link>
      </footer>
    </main>
  );
}
