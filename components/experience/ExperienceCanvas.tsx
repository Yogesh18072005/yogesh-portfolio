"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

type MotionState = {
  progress: MutableRefObject<number>;
  pointer: MutableRefObject<{ x: number; y: number }>;
  reduced: MutableRefObject<boolean>;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const range = (value: number, start: number, end: number) =>
  clamp01((value - start) / (end - start));
const smooth = (value: number, start: number, end: number) => {
  const t = range(value, start, end);
  return t * t * (3 - 2 * t);
};

const networkNodes = Array.from({ length: 15 }, (_, index) => {
  const angle = (index / 15) * Math.PI * 2;
  const radius = 2.1 + (index % 3) * 0.48;
  return [
    Math.cos(angle) * radius,
    Math.sin(angle * 1.7) * 1.45,
    Math.sin(angle) * 0.9,
  ] as [number, number, number];
});

function ProjectScreen({
  name,
  number,
  description,
  position,
  href,
}: {
  name: string;
  number: string;
  description: string;
  position: [number, number, number];
  href: string;
}) {
  return (
    <Html transform distanceFactor={7.5} position={position} center>
      <a className="world-screen" href={href}>
        <span className="world-screen-index">PROJECT / {number}</span>
        <strong>{name}<i>.</i></strong>
        <span className="world-screen-description">{description}</span>
        <span className="world-screen-open">OPEN CASE STUDY ↗</span>
      </a>
    </Html>
  );
}

function World({ progress, pointer, reduced }: MotionState) {
  const hero = useRef<THREE.Group>(null!);
  const projects = useRef<THREE.Group>(null!);
  const network = useRef<THREE.Group>(null!);
  const portal = useRef<THREE.Group>(null!);
  const cameraTarget = useRef(new THREE.Vector3());

  useFrame(({ camera }, delta) => {
    const p = reduced.current ? 0 : progress.current;
    const mouse = reduced.current ? { x: 0, y: 0 } : pointer.current;
    const drift = reduced.current ? 0 : 1;

    const targetX = mouse.x * 0.48 + Math.sin(p * Math.PI * 2) * 0.38;
    const targetY = mouse.y * 0.24 + Math.cos(p * Math.PI) * 0.12;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.1, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.1, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 8.8 - p * 1.05, 2, delta);
    cameraTarget.current.set(Math.sin(p * Math.PI) * 0.24, 0, 0);
    camera.lookAt(cameraTarget.current);

    if (hero.current) {
      const visible = 1 - smooth(p, 0.16, 0.42);
      hero.current.scale.setScalar(Math.max(0.001, visible));
      hero.current.rotation.y += delta * 0.13 * drift;
      hero.current.rotation.x = THREE.MathUtils.damp(hero.current.rotation.x, mouse.y * 0.12, 2, delta);
    }
    if (projects.current) {
      const visible = smooth(p, 0.28, 0.43) * (1 - smooth(p, 0.62, 0.76));
      projects.current.scale.setScalar(Math.max(0.001, visible));
      projects.current.rotation.y = THREE.MathUtils.damp(projects.current.rotation.y, (p - 0.48) * 0.5 + mouse.x * 0.08, 2, delta);
      projects.current.position.y = Math.sin(p * Math.PI * 2) * 0.12;
    }
    if (network.current) {
      const visible = smooth(p, 0.59, 0.73) * (1 - smooth(p, 0.82, 0.94));
      network.current.scale.setScalar(Math.max(0.001, visible));
      network.current.rotation.y += delta * 0.035 * drift;
      network.current.rotation.x = THREE.MathUtils.damp(network.current.rotation.x, mouse.y * 0.08, 2, delta);
    }
    if (portal.current) {
      const visible = smooth(p, 0.79, 0.96);
      portal.current.scale.setScalar(Math.max(0.001, visible));
      portal.current.rotation.z = THREE.MathUtils.damp(portal.current.rotation.z, p * 0.7 + mouse.x * 0.08, 2, delta);
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 4, 5]} intensity={24} color="#a78bfa" />
      <pointLight position={[-4, -2, -3]} intensity={18} color="#8ab9ff" />
      <Sparkles count={125} scale={[13, 8, 8]} size={1.8} speed={0.18} opacity={0.52} color="#c9c4ff" />

      <group ref={hero}>
        <Float speed={1.05} rotationIntensity={0.12} floatIntensity={0.28}>
          <mesh>
            <icosahedronGeometry args={[1.12, 5]} />
            <meshPhysicalMaterial color="#77718c" metalness={0.82} roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} emissive="#30264b" emissiveIntensity={0.48} />
          </mesh>
        </Float>
        <mesh rotation={[0.42, 0.18, -0.38]}>
          <torusGeometry args={[1.78, 0.012, 12, 180]} />
          <meshBasicMaterial color="#c5b7ff" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[-0.62, 0.35, 0.52]}>
          <torusGeometry args={[2.15, 0.008, 10, 180]} />
          <meshBasicMaterial color="#8caeff" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[0.1, 0.8, 0.9]}>
          <torusGeometry args={[1.48, 0.006, 10, 160]} />
          <meshBasicMaterial color="#f0eaff" transparent opacity={0.38} />
        </mesh>
        <mesh position={[1.7, 0.18, 0]} scale={0.075}>
          <sphereGeometry args={[1, 20, 20]} />
          <meshBasicMaterial color="#e2ff9c" />
        </mesh>
        <mesh position={[-1.55, -0.45, 0.35]} scale={0.045}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#b6a2ff" />
        </mesh>
      </group>

      <group ref={projects}>
        <ProjectScreen number="01" name="AutoTubeAI" description="AI video production orchestration" position={[-2.55, 0.08, 0]} href="#project-autotube" />
        <ProjectScreen number="02" name="BrandPulse" description="Evidence-led AI visibility intelligence" position={[0, 0.18, 0.35]} href="#project-brandpulse" />
        <ProjectScreen number="03" name="ViralCut" description="AI-assisted short-form editing" position={[2.55, 0.08, 0]} href="#project-viralcut" />
        <mesh position={[0, -1.45, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.65, 0.009, 8, 180]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.42} />
        </mesh>
      </group>

      <group ref={network}>
        {networkNodes.map((point, index) => (
          <group key={index}>
            <Line points={[[0, 0, 0], point]} color="#9b8bff" transparent opacity={0.32} lineWidth={0.7} />
            <mesh position={point}>
              <icosahedronGeometry args={[index % 4 === 0 ? 0.085 : 0.045, 1]} />
              <meshStandardMaterial color={index % 3 === 0 ? "#d9ff9b" : "#a99aff"} emissive={index % 3 === 0 ? "#a4ce5d" : "#6251b4"} emissiveIntensity={1.2} metalness={0.4} roughness={0.3} />
            </mesh>
          </group>
        ))}
        <mesh>
          <icosahedronGeometry args={[0.28, 2]} />
          <meshStandardMaterial color="#d4d0ff" emissive="#7060d4" emissiveIntensity={1.5} metalness={0.65} roughness={0.2} />
        </mesh>
        <Sparkles count={65} scale={[7, 4, 4]} size={2} speed={0.25} color="#b4a6ff" />
      </group>

      <group ref={portal}>
        <mesh>
          <torusGeometry args={[1.55, 0.075, 18, 160]} />
          <meshPhysicalMaterial color="#d6d1e8" metalness={0.88} roughness={0.18} emissive="#7761c6" emissiveIntensity={0.8} />
        </mesh>
        <mesh rotation={[0.5, 0.3, 0.1]}>
          <torusGeometry args={[1.9, 0.014, 10, 160]} />
          <meshBasicMaterial color="#c4b7ff" transparent opacity={0.7} />
        </mesh>
        <mesh>
          <circleGeometry args={[1.35, 64]} />
          <meshBasicMaterial color="#8f80d8" transparent opacity={0.09} side={THREE.DoubleSide} />
        </mesh>
        <Sparkles count={90} scale={[5, 5, 2]} size={2.2} speed={0.2} color="#e5ddff" />
      </group>
    </>
  );
}

export default function ExperienceCanvas() {
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const reduced = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = media.matches;

    const updateAtmosphere = () => {
      const stops = [
        [0, [112, 82, 164]],
        [0.24, [91, 73, 151]],
        [0.48, [53, 105, 139]],
        [0.72, [48, 119, 117]],
        [1, [126, 83, 132]],
      ] as const;
      const value = progress.current;
      const nextIndex = stops.findIndex(([point]) => point >= value);
      const right = stops[Math.max(1, nextIndex)];
      const left = stops[Math.max(0, nextIndex - 1)];
      const amount = right[0] === left[0] ? 0 : (value - left[0]) / (right[0] - left[0]);
      const rgb = left[1].map((channel, index) =>
        Math.round(channel + (right[1][index] - channel) * amount),
      );
      document.documentElement.style.setProperty("--scene-glow", `rgba(${rgb.join(",")}, .27)`);
    };
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? clamp01(window.scrollY / max) : 0;
      updateAtmosphere();
    };
    const updatePointer = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (0.5 - event.clientY / window.innerHeight) * 2,
      };
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  return (
    <div className="experience-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8.8], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#08090d", 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;
        }}
      >
        <World progress={progress} pointer={pointer} reduced={reduced} />
      </Canvas>
    </div>
  );
}
