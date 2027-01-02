import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import LabExperiments from "@/components/LabExperiments";

export default function Lab() {
  return (
    <main className="page-wrap page-techlab">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">01 / EXPERIMENTS & SYSTEMS</div>
        <h1 className="page-title">Curiosity,<br /><em>made interactive.</em></h1>
        <p className="page-lede">A small playground for exploring system architecture, model behaviour and evaluation concepts. These are educational simulations, not production model outputs.</p>
      </header>
      <LabExperiments />
      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>TECH LAB / EXPERIMENTAL</span>
        <Link href="/projects">VIEW BUILDS ↗</Link>
      </footer>
    </main>
  );
}
