"use client";

import dynamic from "next/dynamic";

const ExperienceCanvas = dynamic(() => import("@/components/experience/ExperienceCanvas"), {
  ssr: false,
  loading: () => <div className="canvas-fallback" aria-hidden="true" />,
});

export default function ImmersiveCanvas() {
  return <ExperienceCanvas />;
}
