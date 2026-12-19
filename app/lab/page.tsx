import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import LabExperiments from "@/components/LabExperiments";

export default function Lab() {
  return (
    <main className="page-wrap page-techlab">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">03 / EXPERIMENTS & SYSTEMS</div>
        <h1 className="page-title">Curiosity,<br /><em>made interactive.</em></h1>
        <p className="page-lede">A small playground for exploring system architecture, model behaviour and evaluation concepts. These are educational simulations, not production model outputs.</p>
        <div className="route-hero-meta"><span>INTERACTIVE NOTEBOOK / 03</span><span>EXPLORE · CHANGE · OBSERVE</span><span>EXPERIMENT BELOW ↓</span></div>
      </header>
      <section className="lab-intro">
        <div className="section-kicker">01 / SYSTEMS THINKING</div>
        <p>See how components connect, where information moves and why the boundaries between them matter.</p>
      </section>
      <LabExperiments />
      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>TECH LAB / EXPERIMENTAL</span>
        <Link href="/projects">VIEW BUILDS ↗</Link>
      </footer>
    </main>
  );
}
