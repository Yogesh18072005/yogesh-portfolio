"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PageAtmosphere from "@/components/PageAtmosphere";

const items = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/lab", "Tech Lab"], ["/contact", "Contact"]];

export default function SiteNav() {
  const path = usePathname();
  return (
    <>
      <PageAtmosphere />
      <header className="site-nav">
        <Link href="/" prefetch className="site-brand" aria-label="Yogesh Chhikara home">
          <span className="brand-glyph">Y</span>
          <span>YOGESH CHHIKARA<span className="brand-dot">.</span></span>
        </Link>
        <nav aria-label="Main navigation">
          {items.map(([href, label]) => (
            <Link key={href} href={href} prefetch className={(path === href || (href === "/projects" && path.startsWith("/projects/")) ? "active " : "") + "nav-link"}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="nav-availability" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><i /> OPEN TO OPPORTUNITIES</a>
      </header>
    </>
  );
}
