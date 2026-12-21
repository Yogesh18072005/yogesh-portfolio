"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

const destinations = [
  { label: "Home", detail: "Introduction and selected work", href: "/", group: "PAGES", keywords: "start overview" },
  { label: "About", detail: "Background and engineering approach", href: "/about", group: "PAGES", keywords: "profile education experience" },
  { label: "Projects", detail: "Explore all three engineering builds", href: "/projects", group: "PAGES", keywords: "work portfolio" },
  { label: "Tech Lab", detail: "Interactive technical experiments", href: "/lab", group: "PAGES", keywords: "experiments systems" },
  { label: "Contact", detail: "Start a conversation", href: "/contact", group: "PAGES", keywords: "connect email github" },
  { label: "Build Notes", detail: "Technology, decisions and quality evidence", href: "/build", group: "PAGES", keywords: "architecture performance accessibility decisions inspect" },
  { label: "AutoTubeAI", detail: "Local-first video production workflow", href: "/projects/autotubeai", group: "PROJECTS", keywords: "automation research scripting rendering" },
  { label: "BrandPulse", detail: "AI visibility and business intelligence", href: "/projects/brandpulse", group: "PROJECTS", keywords: "ai business intelligence visibility" },
  { label: "ViralCut", detail: "Video moment discovery and vertical clips", href: "/projects/viralcut", group: "PROJECTS", keywords: "video clips editing transcription" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const resultRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const wasOpen = useRef(false);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return destinations;
    return destinations.filter((item) =>
      `${item.label} ${item.detail} ${item.group} ${item.keywords}`.toLowerCase().includes(normalized)
    );
  }, [query]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
      if (wasOpen.current) {
        wasOpen.current = false;
        triggerRef.current?.focus();
      }
      return;
    }
    wasOpen.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
    resultRefs.current = [];
  }, [query]);

  function handleDialogKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" && filtered.length) {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % filtered.length);
    }
    if (event.key === "ArrowUp" && filtered.length) {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + filtered.length) % filtered.length);
    }
    if (event.key === "Enter" && filtered.length) {
      event.preventDefault();
      resultRefs.current[activeIndex]?.click();
    }
    if (event.key === "Tab") {
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="command-palette-trigger"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="portfolio-command-dialog"
      >
        <span>Quick jump</span><kbd><span>Ctrl</span><span className="shortcut-separator">/</span><span>⌘</span><span>K</span></kbd>
      </button>

      {open && (
        <div className="command-palette-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}>
          <div
            ref={dialogRef}
            id="portfolio-command-dialog"
            className="command-palette"
            role="dialog"
            aria-modal="true"
            aria-labelledby="command-palette-title"
            onKeyDown={handleDialogKeyDown}
          >
            <div className="command-palette-heading">
              <div>
                <span className="command-palette-kicker">NAVIGATE THE SYSTEM</span>
                <h2 id="command-palette-title">Where would you like to go?</h2>
              </div>
              <button type="button" className="command-palette-close" onClick={() => setOpen(false)} aria-label="Close command palette">Esc</button>
            </div>
            <label className="command-palette-search-label" htmlFor="command-palette-search">Search pages and projects</label>
            <input
              ref={inputRef}
              id="command-palette-search"
              className="command-palette-search"
              type="search"
              placeholder="Try “BrandPulse” or “engineering”…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              role="combobox"
              aria-autocomplete="list"
              aria-expanded="true"
              aria-controls="command-palette-results"
              aria-activedescendant={filtered.length ? `command-result-${activeIndex}` : undefined}
            />
            <div className="command-palette-results-wrap">
              {filtered.length ? (
                <ul id="command-palette-results" className="command-palette-results" role="listbox" aria-label="Navigation results">
                  {filtered.map((item, index) => (
                    <li key={item.href} role="presentation">
                      <Link
                        ref={(node) => { resultRefs.current[index] = node; }}
                        id={`command-result-${index}`}
                        href={item.href}
                        role="option"
                        aria-selected={activeIndex === index}
                        className={activeIndex === index ? "command-palette-result is-active" : "command-palette-result"}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => setOpen(false)}
                      >
                        <span className="command-result-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
                        <span className="command-result-group">{item.group}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="command-palette-empty" role="status">No matching destination. Try another search.</p>
              )}
            </div>
            <div className="command-palette-footer"><span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span><span><kbd>↵</kbd> to open</span><span><kbd>Esc</kbd> to close</span></div>
          </div>
        </div>
      )}
    </>
  );
}
