"use client";

import { useEffect, useState } from "react";

export default function InitialLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("portfolio-intro-seen") === "1") {
        setVisible(false);
        return;
      }
      sessionStorage.setItem("portfolio-intro-seen", "1");
    } catch {
      // Continue without session storage when browser privacy settings block it.
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setVisible(false), reducedMotion ? 0 : 680);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="initial-loader" role="status" aria-label="Loading portfolio">
      <div className="loader-blueprint">
        <span className="loader-orbit loader-orbit-a" />
        <span className="loader-orbit loader-orbit-b" />
        <span className="loader-core">Y<span>.</span></span>
        <i className="loader-node loader-node-a" />
        <i className="loader-node loader-node-b" />
        <i className="loader-node loader-node-c" />
      </div>
      <div className="loader-wordmark">YOGESH CHHIKARA</div>
      <div className="loader-caption">INITIALIZING THE EXPERIENCE</div>
      <div className="loader-track"><span /></div>
    </div>
  );
}
