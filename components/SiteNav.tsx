"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PageAtmosphere from "@/components/PageAtmosphere";
import CommandPalette from "@/components/navigation/CommandPalette";

const items = [["/", "Home"], ["/about", "About"], ["/projects", "Projects"], ["/lab", "Tech Lab"], ["/resume", "Resume"], ["/contact", "Contact"], ["/build", "Build Notes"]];

export default function SiteNav() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <PageAtmosphere />
      <header className="site-nav">
        <Link href="/" className="site-brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-glyph" aria-hidden="true">Y</span>
          <span>YOGESH CHHIKARA<span className="brand-dot" aria-hidden="true">.</span></span>
        </Link>
        <nav id="primary-navigation" className={"site-nav-menu" + (menuOpen ? " is-open" : "")} aria-label="Main navigation">
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href || (href === "/projects" && path.startsWith("/projects/")) ? "page" : undefined}
              className={(path === href || (href === "/projects" && path.startsWith("/projects/")) ? "active " : "") + "nav-link"}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <CommandPalette />
        <a className="nav-availability" href="https://github.com/Yogesh18072005" target="_blank" rel="noreferrer"><i /> OPEN TO OPPORTUNITIES</a>
        <button
          ref={toggleRef}
          type="button"
          className="site-nav-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>
      </header>
    </>
  );
}
