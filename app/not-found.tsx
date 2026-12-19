import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found — Yogesh Chhikara",
  description: "The page you requested could not be found.",
};

export default function NotFound() {
  return (
    <main className="page-wrap">
      <SiteNav />
      <header className="page-hero">
        <div className="page-kicker">404 / ROUTE NOT FOUND</div>
        <h1 className="page-title">This page took<br /><em>a different route.</em></h1>
        <p className="page-lede">The address may be outdated or the page may have moved. The rest of the portfolio is still within reach.</p>
      </header>
      <section className="page-body">
        <div className="content-panel contact-panel">
          <h2>Find your way back.</h2>
          <div className="contact-links">
            <Link href="/"><ArrowLeft size={16} /> BACK TO HOME</Link>
            <Link href="/projects" className="secondary">EXPLORE PROJECTS <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <Link href="/" className="footer-brand">Y<span>.</span></Link>
        <span>404 / NOT FOUND</span>
        <Link href="/contact">CONTACT ↗</Link>
      </footer>
    </main>
  );
}
