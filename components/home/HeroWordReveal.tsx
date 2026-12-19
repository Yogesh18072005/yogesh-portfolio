"use client";

import type { AnimationEvent, ReactNode } from "react";

export default function HeroWordReveal({ children }: { children: ReactNode }) {
  const handleAnimationEnd = (event: AnimationEvent<HTMLHeadingElement>) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.classList.contains("hero-word") && target.textContent === "engineering.") {
      event.currentTarget.dataset.heroRevealed = "true";
    }
  };

  return <h1 onAnimationEnd={handleAnimationEnd}>{children}</h1>;
}
