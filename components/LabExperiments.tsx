"use client";

import dynamic from "next/dynamic";

function LabPlaceholder({ label }: { label: string }) {
  return (
    <div className="lab-loading-surface" role="status" aria-label={label}>
      <span className="lab-loading-kicker">PREPARING INTERACTIVE SCENE</span>
      <div className="lab-loading-line" />
      <div className="lab-loading-line short" />
    </div>
  );
}

const CapabilityConstellation = dynamic(
  () => import("@/components/experience/CapabilityConstellation"),
  { ssr: false, loading: () => <LabPlaceholder label="Loading architecture explorer" /> },
);

const EngineeringLab = dynamic(
  () => import("@/components/experience/EngineeringLab"),
  { ssr: false, loading: () => <LabPlaceholder label="Loading engineering experiments" /> },
);

export default function LabExperiments() {
  return (
    <>
      <CapabilityConstellation />
      <EngineeringLab />
    </>
  );
}
