"use client";

import { Component, useEffect, useState, type ReactNode, type ComponentType } from "react";

type ExperienceCanvasProps = Record<string, never>;
type BoundaryProps = { children: ReactNode; onFailure: () => void };
type BoundaryState = { failed: boolean };

class CanvasBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function shouldUseCanvas() {
  const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touchFirst = window.matchMedia("(pointer: coarse)").matches;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency;

  // Keep the CSS scene on touch-first, reduced-motion and clearly constrained devices.
  if (motionReduced || touchFirst || (typeof memory === "number" && memory <= 4) || (cores > 0 && cores <= 4)) {
    return false;
  }

  return supportsWebGL();
}

export default function ImmersiveCanvas() {
  const [CanvasScene, setCanvasScene] = useState<ComponentType<ExperienceCanvasProps> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    if (!shouldUseCanvas()) {
      return () => { active = false; };
    }

    // Import only after the page is mounted. A failed chunk or WebGL setup
    // must never prevent the portfolio content from rendering.
    import("@/components/experience/ExperienceCanvas")
      .then((module) => {
        if (active) setCanvasScene(() => module.default);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => { active = false; };
  }, []);

  if (failed || !CanvasScene) {
    return <div className="canvas-fallback" aria-hidden="true" />;
  }

  return (
    <CanvasBoundary onFailure={() => setFailed(true)}>
      <CanvasScene />
    </CanvasBoundary>
  );
}
