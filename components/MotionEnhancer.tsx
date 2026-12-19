"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MotionEnhancer() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/lab") return;
    const main = document.querySelector<HTMLElement>("main.site-shell, main.page-wrap:not(.lab-page)");
    if (!main) return;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealSelector = [
      ".hero-copy",
      ".hero-art",
      ".home-strip > div",
      ".featured-heading",
      ".home-project",
      ".home-invite > div",
      ".page-hero > *",
      ".page-body > .about-grid",
      ".page-body > .projects-list",
      ".page-body > .content-panel",
      ".page-body .content-panel",
      ".project-row",
      ".project-detail > *",
      ".site-footer",
    ].join(",");

    main.classList.remove("route-enter");
    void main.offsetWidth;
    main.classList.add("route-enter");

    const targets = Array.from(main.querySelectorAll<HTMLElement>(revealSelector));
    // Keep the first viewport visible immediately; only reveal content below it.
    const deferredTargets = targets.filter((element) => element.getBoundingClientRect().top > window.innerHeight * 0.88);
    deferredTargets.forEach((element, index) => {
      element.dataset.motionState = "hidden";
      element.style.setProperty("--motion-delay", `${Math.min(index % 3, 2) * 45}ms`);
    });

    let observer: IntersectionObserver | undefined;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      deferredTargets.forEach((element) => {
        element.dataset.motionState = "visible";
      });
    } else {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.dataset.motionState = "visible";
          observer?.unobserve(element);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

      deferredTargets.forEach((element) => observer?.observe(element));
    }

    return () => {
      observer?.disconnect();
      main.classList.remove("route-enter");
      deferredTargets.forEach((element) => {
        delete element.dataset.motionState;
        element.style.removeProperty("--motion-delay");
      });
    };
  }, [pathname]);

  return null;
}
