"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function rounded(parent, size, material, position, radius = 0.08, segments = 3) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(size[0], size[1], size[2], segments, radius), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function capsule(parent, radius, length, material, position) {
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, length, 5, 10), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeRobot(scene) {
  const shell = new THREE.MeshPhysicalMaterial({ color: 0xd8e0e2, metalness: 0.62, roughness: 0.27, clearcoat: 0.72, clearcoatRoughness: 0.2 });
  const shellLight = new THREE.MeshPhysicalMaterial({ color: 0xf1f4f2, metalness: 0.34, roughness: 0.24, clearcoat: 0.9 });
  const graphite = new THREE.MeshPhysicalMaterial({ color: 0x202b32, metalness: 0.86, roughness: 0.3 });
  const dark = new THREE.MeshPhysicalMaterial({ color: 0x07131a, metalness: 0.72, roughness: 0.16, clearcoat: 1 });
  const joint = new THREE.MeshStandardMaterial({ color: 0x53636a, metalness: 0.9, roughness: 0.32 });
  const cyan = new THREE.MeshStandardMaterial({ color: 0x6ceaff, emissive: 0x21bcd7, emissiveIntensity: 2.6, metalness: 0.28, roughness: 0.2 });
  const mutedCyan = new THREE.MeshStandardMaterial({ color: 0x4d9eaa, emissive: 0x126a7a, emissiveIntensity: 0.65, metalness: 0.6, roughness: 0.28 });
  const warm = new THREE.MeshStandardMaterial({ color: 0xb58b5b, metalness: 0.82, roughness: 0.28 });

  const root = new THREE.Group();
  scene.add(root);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 48),
    new THREE.MeshBasicMaterial({ color: 0x071017, transparent: true, opacity: 0.22, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.105;
  shadow.scale.set(1.25, 0.58, 1);
  root.add(shadow);

  const pelvis = new THREE.Group();
  pelvis.position.y = -0.02;
  root.add(pelvis);
  rounded(pelvis, [0.52, 0.3, 0.38], graphite, [0, 0, 0], 0.12);
  rounded(pelvis, [0.36, 0.12, 0.4], shell, [0, -0.12, 0], 0.045);

  const torso = new THREE.Group();
  torso.position.y = 0.12;
  pelvis.add(torso);
  rounded(torso, [0.76, 0.78, 0.43], shell, [0, 0.43, 0], 0.17, 5);
  rounded(torso, [0.61, 0.56, 0.12], graphite, [0, 0.46, 0.245], 0.12, 5);
  rounded(torso, [0.49, 0.12, 0.045], shellLight, [0, 0.77, 0.318], 0.04);
  rounded(torso, [0.49, 0.09, 0.045], shellLight, [0, 0.15, 0.318], 0.035);
  // Sculpted clavicle armour gives the upper body a recognisable, athletic silhouette.
  const clavicleL = rounded(torso, [0.29, 0.16, 0.16], shellLight, [-0.2, 0.79, 0.2], 0.075, 5);
  const clavicleR = rounded(torso, [0.29, 0.16, 0.16], shellLight, [0.2, 0.79, 0.2], 0.075, 5);
  clavicleL.rotation.z = -0.16;
  clavicleR.rotation.z = 0.16;
  rounded(torso, [0.34, 0.035, 0.035], mutedCyan, [0, 0.06, 0.31], 0.012);
  // Fine chest vents and service seams make the torso read as engineered hardware.
  for (let i = 0; i < 3; i++) {
    rounded(torso, [0.105, 0.018, 0.018], mutedCyan, [-0.2 + i * 0.2, 0.24, 0.318], 0.008);
  }
  rounded(torso, [0.11, 0.22, 0.035], graphite, [0.32, 0.46, 0.27], 0.025);
  rounded(torso, [0.11, 0.22, 0.035], graphite, [-0.32, 0.46, 0.27], 0.025);
  const core = new THREE.Group();
  core.position.set(0, 0.47, 0.326);
  torso.add(core);
  const coreRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.022, 10, 48), mutedCyan);
  core.add(coreRing);
  const coreLens = new THREE.Mesh(new THREE.CircleGeometry(0.112, 40), cyan);
  coreLens.position.z = 0.012;
  core.add(coreLens);
  rounded(torso, [0.075, 0.2, 0.035], warm, [-0.28, 0.46, 0.31], 0.025);
  rounded(torso, [0.075, 0.2, 0.035], warm, [0.28, 0.46, 0.31], 0.025);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.2, 12), joint);
  neck.position.set(0, 0.88, 0);
  torso.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.99, 0);
  torso.add(headPivot);
  rounded(headPivot, [0.88, 0.7, 0.68], shellLight, [0, 0.27, 0], 0.22, 6);
  rounded(headPivot, [0.77, 0.34, 0.085], dark, [0, 0.28, 0.354], 0.13, 6);
  const eyeL = rounded(headPivot, [0.13, 0.075, 0.025], cyan, [-0.19, 0.3, 0.405], 0.035, 4);
  const eyeR = rounded(headPivot, [0.13, 0.075, 0.025], cyan, [0.19, 0.3, 0.405], 0.035, 4);
  const mouth = rounded(headPivot, [0.13, 0.018, 0.018], mutedCyan, [0, 0.145, 0.406], 0.008);
  // Brow ridge and cheek armour frame the optical display like a designed faceplate.
  const brow = rounded(headPivot, [0.62, 0.055, 0.095], graphite, [0, 0.49, 0.335], 0.025, 4);
  brow.rotation.z = -0.025;
  const cheekL = rounded(headPivot, [0.16, 0.22, 0.12], shell, [-0.34, 0.03, 0.31], 0.055, 4);
  const cheekR = rounded(headPivot, [0.16, 0.22, 0.12], shell, [0.34, 0.03, 0.31], 0.055, 4);
  cheekL.rotation.z = -0.12;
  cheekR.rotation.z = 0.12;
  rounded(headPivot, [0.22, 0.025, 0.025], mutedCyan, [0, -0.02, 0.392], 0.01);
  // Small optical pupils give the face direction and personality.
  const pupilL = new THREE.Mesh(new THREE.CircleGeometry(0.022, 20), dark);
  pupilL.position.set(-0.19, 0.3, 0.422);
  headPivot.add(pupilL);
  const pupilR = new THREE.Mesh(new THREE.CircleGeometry(0.022, 20), dark);
  pupilR.position.set(0.19, 0.3, 0.422);
  headPivot.add(pupilR);
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.065, 24), graphite);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(side * 0.45, 0.26, 0);
    headPivot.add(ear);
    const earLight = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), mutedCyan);
    earLight.position.set(side * 0.486, 0.26, 0);
    earLight.rotation.y = side * Math.PI / 2;
    headPivot.add(earLight);
  }
  rounded(headPivot, [0.2, 0.055, 0.12], graphite, [0, 0.65, -0.04], 0.035);
  rounded(headPivot, [0.11, 0.035, 0.035], warm, [0.22, 0.48, 0.22], 0.014);

  const arms = [];
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.43, 0.72, 0);
    torso.add(shoulder);
    const shoulderCap = rounded(shoulder, [0.34, 0.32, 0.48], shell, [side * 0.025, -0.02, 0], 0.13, 5);
    shoulderCap.rotation.z = side * -0.12;
    rounded(shoulder, [0.08, 0.2, 0.04], warm, [side * 0.17, -0.01, 0.2], 0.025);
    const shoulderInset = rounded(shoulder, [0.19, 0.09, 0.035], graphite, [side * 0.04, 0.015, 0.247], 0.03);
    shoulderInset.rotation.z = side * -0.12;
    rounded(shoulder, [0.11, 0.035, 0.025], mutedCyan, [side * 0.04, 0.015, 0.27], 0.012);
    const upper = capsule(shoulder, 0.115, 0.28, graphite, [side * 0.045, -0.25, 0]);
    upper.rotation.z = side * -0.08;
    const elbow = new THREE.Group();
    elbow.position.set(side * 0.045, -0.45, 0);
    shoulder.add(elbow);
    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), joint);
    elbow.add(elbowJoint);
    const forearm = capsule(elbow, 0.105, 0.29, shell, [side * 0.012, -0.2, 0]);
    forearm.rotation.z = side * 0.04;
    rounded(elbow, [0.19, 0.12, 0.25], shellLight, [side * 0.012, -0.37, 0], 0.055);
    const forearmPlate = rounded(elbow, [0.16, 0.22, 0.045], shellLight, [side * 0.012, -0.2, 0.105], 0.04, 4);
    forearmPlate.rotation.z = side * -0.06;
    rounded(elbow, [0.08, 0.025, 0.02], mutedCyan, [side * 0.012, -0.22, 0.132], 0.009);
    const hand = new THREE.Group();
    hand.position.set(side * 0.012, -0.42, 0.015);
    elbow.add(hand);
    rounded(hand, [0.17, 0.19, 0.15], graphite, [0, -0.035, 0], 0.055);
    for (let finger = 0; finger < 3; finger++) {
      const x = (finger - 1) * 0.052;
      capsule(hand, 0.027, 0.075, shell, [x, -0.16, 0.005]);
    }
    const thumb = capsule(hand, 0.028, 0.07, shell, [side * 0.105, -0.06, 0.015]);
    thumb.rotation.z = side * -0.8;
    arms.push({ shoulder, elbow, hand, side });
  }

  const legs = [];
  for (const side of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.2, -0.14, 0);
    pelvis.add(hip);
    capsule(hip, 0.14, 0.32, shell, [0, -0.22, 0]);
    const knee = new THREE.Group();
    knee.position.y = -0.43;
    hip.add(knee);
    const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.125, 20, 16), joint);
    knee.add(kneeJoint);
    capsule(knee, 0.112, 0.31, graphite, [0, -0.2, 0]);
    const ankle = new THREE.Group();
    ankle.position.y = -0.4;
    knee.add(ankle);
    rounded(ankle, [0.25, 0.13, 0.4], shellLight, [0, -0.065, 0.085], 0.06, 4);
    rounded(ankle, [0.17, 0.035, 0.27], graphite, [0, -0.13, 0.1], 0.018);
    rounded(ankle, [0.09, 0.025, 0.04], mutedCyan, [0, -0.015, 0.285], 0.01);
    const kneeGuard = rounded(knee, [0.22, 0.18, 0.08], shellLight, [0, -0.015, 0.09], 0.055, 4);
    kneeGuard.rotation.x = -0.16;
    rounded(hip, [0.055, 0.18, 0.035], mutedCyan, [side * 0.105, -0.22, 0.11], 0.015);
    legs.push({ hip, knee, ankle, side });
  }

  const rim = new THREE.PointLight(0x52dff5, 1.5, 2.4);
  rim.position.set(0, 0.5, 0.65);
  torso.add(rim);

  return { root, torso, pelvis, headPivot, arms, legs, eyeL, eyeR, pupilL, pupilR, brow, mouth, core, shadow };
}

function smooth(current, target, amount) {
  return current + (target - current) * amount;
}

export default function RobotCompanion3D() {
  const host = useRef(null);
  const seenTopics = useRef(new Set());
  const [conversation, setConversation] = useState(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      element.dataset.webgl = "unavailable";
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setClearColor(0x000000, 0);
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-2, 2, 2, -2, 0.1, 50);
    camera.position.set(0, 0.1, 12);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xe9f8ff, 0x35404a, 2.05));
    const key = new THREE.DirectionalLight(0xfff3e7, 3.2);
    key.position.set(-3.5, 5, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x63d8f2, 2.4);
    fill.position.set(4, 1.5, 3);
    scene.add(fill);
    const back = new THREE.DirectionalLight(0x9ba8ff, 1.3);
    back.position.set(0, 3, -4);
    scene.add(back);

    const rig = makeRobot(scene);
    const reducedMotion = window.matchMedia(reducedMotionQuery).matches;
    const clock = new THREE.Clock();
    const pointer = { x: 0, y: 0, active: false };
    const viewport = { width: window.innerWidth, height: window.innerHeight, aspect: window.innerWidth / window.innerHeight };
    const state = {
      action: "idle", previous: "idle", layer: "background",
      targetX: viewport.aspect * 0.80, targetY: -0.08, x: viewport.aspect * 0.80, y: -0.08,
      targetScale: viewport.width < 600 ? 0.31 : 0.48, scale: viewport.width < 600 ? 0.31 : 0.48,
      actionAt: 0, nextAction: 4.5, hoverTarget: null, activeTopic: "",
      pointSide: 1, surfDirection: 1, surfSpeed: 1, sectionIndex: -1, activeSection: null
    };
    const clamp = THREE.MathUtils.clamp;
    const setLayer = (layer) => {
      state.layer = layer;
      element.dataset.layer = layer;
    };
    const place = (x, y) => {
      const halfW = 2.2 * viewport.aspect;
      state.targetX = clamp(x, -halfW + 0.5, halfW - 0.5);
      state.targetY = clamp(y, -1.22, 0.82);
    };
    const setAction = (name, duration = 3.5) => {
      if (state.action !== name) {
        state.previous = state.action;
        state.action = name;
        state.actionAt = clock.elapsedTime;
      }
      state.nextAction = clock.elapsedTime + duration;
    };
    const layoutCompanionForTopic = (target = null) => {
      const rect = target?.getBoundingClientRect?.();
      const mobile = viewport.width < 600;
      const margin = mobile ? 12 : 24;
      const robotHalf = mobile ? 34 : 58;
      let robotX = viewport.width * 0.84;
      let robotY = viewport.height * 0.58;
      let robotScale = mobile ? 0.25 : 0.39;
      let bubbleWidth = mobile ? 238 : 292;
      let robotSide = "right";

      if (rect && rect.width > 0 && rect.height > 0) {
        const leftSpace = Math.max(0, rect.left - margin);
        const rightSpace = Math.max(0, viewport.width - rect.right - margin);
        const topicIsWide = rect.width > viewport.width * 0.68;
        if (!topicIsWide && Math.max(leftSpace, rightSpace) > robotHalf + 64) {
          const onRight = rightSpace >= leftSpace;
          const freeSpace = onRight ? rightSpace : leftSpace;
          robotSide = onRight ? "right" : "left";
          robotX = onRight
            ? rect.right + Math.min(freeSpace * 0.48, robotHalf + 54)
            : rect.left - Math.min(freeSpace * 0.48, robotHalf + 54);
          robotY = clamp(rect.top + rect.height * 0.48, 112, viewport.height - 132);
          robotScale = clamp(freeSpace / 520, mobile ? 0.18 : 0.23, mobile ? 0.29 : 0.43);
          bubbleWidth = clamp(freeSpace - robotHalf - 20, mobile ? 166 : 198, mobile ? 250 : 300);
        } else {
          const upper = rect.top > viewport.height - rect.bottom;
          robotX = clamp(viewport.width * 0.86, margin + robotHalf, viewport.width - margin - robotHalf);
          robotY = upper
            ? clamp(rect.top - 72, 112, viewport.height - 132)
            : clamp(rect.bottom + 72, 112, viewport.height - 132);
          robotScale = mobile ? 0.23 : 0.35;
          bubbleWidth = mobile ? 226 : 274;
          robotSide = robotX > viewport.width * 0.5 ? "right" : "left";
        }
      }

      robotX = clamp(robotX, margin + robotHalf, viewport.width - margin - robotHalf);
      robotY = clamp(robotY, 112, viewport.height - 132);
      const worldX = (robotX / viewport.width * 2 - 1) * viewport.aspect * 2.2;
      const worldY = (1 - robotY / viewport.height * 2) * 2.2;
      place(worldX, worldY);
      state.targetScale = robotScale;

      // Match the bubble to the rendered head position, not a guessed fixed offset.
      const headY = robotY - (1.38 * robotScale * viewport.height / 4.4);
      const bubbleHeight = mobile ? 176 : 184;
      const gap = mobile ? 9 : 14;
      let bubbleOnRight = robotSide === "right";
      let left = bubbleOnRight
        ? robotX + robotHalf + gap
        : robotX - robotHalf - gap - bubbleWidth;
      if (left + bubbleWidth > viewport.width - margin) {
        bubbleOnRight = false;
        left = robotX - robotHalf - gap - bubbleWidth;
      }
      if (left < margin) {
        bubbleOnRight = true;
        left = robotX + robotHalf + gap;
      }
      left = clamp(left, margin, viewport.width - bubbleWidth - margin);
      const top = clamp(headY - bubbleHeight * 0.48, 18, viewport.height - bubbleHeight - 18);
      return { left, top, width: bubbleWidth, tailSide: bubbleOnRight ? "left" : "right" };
    };

    const topicFor = (target, pathname = window.location.pathname) => {
      const href = target?.closest?.("a")?.getAttribute("href") || target?.getAttribute?.("href") || "";
      const route = href.startsWith("/") ? href : pathname;
      const contextNode = target?.closest?.("[data-scroll-stage],[data-robot-topic]") || target;
      const path = route.toLowerCase();
      const text = (target?.innerText || target?.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();

      if (path.includes("autotubeai") || text.includes("autotubeai")) return {
        id: "autotubeai", label: "AUTOTUBEAI",
        question: "Want to see how AutoTubeAI turns an idea into a video?",
        explanation: "AutoTubeAI is a local-first video creation workspace. It connects research, scripting, narration, visuals, rendering and review.",
        href: "/projects/autotubeai", cta: "Explore AutoTubeAI"
      };
      if (path.includes("brandpulse") || text.includes("brandpulse")) return {
        id: "brandpulse", label: "BRANDPULSE",
        question: "Curious how BrandPulse studies a brand's visibility in AI search?",
        explanation: "BrandPulse explores AI visibility and business intelligence by examining how AI assistants represent a business and organizing evidence-backed improvements.",
        href: "/projects/brandpulse", cta: "Explore BrandPulse"
      };
      if (path.includes("viralcut") || text.includes("viralcut")) return {
        id: "viralcut", label: "VIRALCUT",
        question: "Want to see how ViralCut finds moments worth turning into short clips?",
        explanation: "ViralCut is a video workflow for transcription, moment discovery, vertical reframing, captions and export.",
        href: "/projects/viralcut", cta: "Explore ViralCut"
      };
      if (path === "/about" || path.startsWith("/about/")) return {
        id: "about", label: "ABOUT YOGESH",
        question: "Would you like to know about Yogesh?",
        explanation: "Yogesh is a computer science student interested in full-stack engineering, practical AI/ML and building useful products. His experience includes a software development internship and independent projects.",
        href: "/about", cta: "Meet Yogesh"
      };
      if (path === "/projects" || path.startsWith("/projects/")) return {
        id: "projects", label: "PROJECTS",
        question: "Would you like a quick tour of Yogesh's projects?",
        explanation: "There are three featured builds: AutoTubeAI for video workflows, BrandPulse for AI visibility intelligence, and ViralCut for short-form video editing workflows.",
        href: "/projects", cta: "See all projects"
      };
      if (path === "/lab" || path.startsWith("/lab/")) return {
        id: "lab", label: "TECH LAB",
        question: "Want to explore the experiments in Yogesh's tech lab?",
        explanation: "The lab contains interactive, educational experiments about system architecture, retrieval and model evaluation. They demonstrate concepts rather than production model outputs.",
        href: "/lab", cta: "Visit the lab"
      };
      if (path === "/contact" || path.startsWith("/contact/")) return {
        id: "contact", label: "CONTACT",
        question: "Would you like to connect with Yogesh?",
        explanation: "You can explore his work and reach him through his public GitHub profile. It is a good starting point for project, engineering and collaboration conversations.",
        href: "/contact", cta: "Get in touch"
      };

      const stage = contextNode?.getAttribute?.("data-scroll-stage") || contextNode?.getAttribute?.("data-robot-topic") || "";
      if (stage === "understand") return {
        id: "yogesh-intro", label: "MEET YOGESH",
        question: "Would you like to know about Yogesh?",
        explanation: "Yogesh is a computer science student who enjoys building full-stack products, exploring practical AI/ML and turning complex ideas into useful software.",
        href: "/about", cta: "Meet Yogesh"
      };
      if (stage === "plan") return {
        id: "approach", label: "HOW HE THINKS",
        question: "Want to see how Yogesh approaches a problem?",
        explanation: "He starts by understanding the problem, then explores the technology and shapes it into something people can use.",
        href: "/about", cta: "See his approach"
      };
      if (stage === "build") return {
        id: "selected-work", label: "SELECTED WORK",
        question: "Would you like to explore the projects?",
        explanation: "Each project tackles a different problem, from video workflow automation to AI visibility and creative tooling.",
        href: "/projects", cta: "Explore projects"
      };
      if (stage === "improve") return {
        id: "next", label: "WHAT COMES NEXT",
        question: "Want to know what Yogesh is working towards?",
        explanation: "He is growing as an engineer by learning deeply, experimenting with tools and building complete products with both strong engineering and usable experiences.",
        href: "/about", cta: "More about Yogesh"
      };
      return {
        id: "welcome", label: "WELCOME",
        question: "Would you like to see what Yogesh builds?",
        explanation: "This portfolio brings together his software projects, engineering interests and interactive experiments. Pick a project or let me show you around.",
        href: "/projects", cta: "Explore the work"
      };
    };

    const showTopic = (topic, force = false, target = null) => {
      if (!topic || (!force && seenTopics.current.has(topic.id))) return;
      seenTopics.current.add(topic.id);
      state.activeTopic = topic.id;
      const anchor = layoutCompanionForTopic(target || sectionAtViewportCenter());
      setConversation({ ...topic, ...anchor, expanded: false });
    };

    const safeApproach = (target, kind) => {
      const rect = target.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const gap = kind === "card" ? 96 : 72;
      const leftSpace = rect.left;
      const rightSpace = viewport.width - rect.right;
      const useLeft = leftSpace > rightSpace;
      const xPx = useLeft ? rect.left - gap : rect.right + gap;
      const yPx = clamp(centerY, 110, viewport.height - 120);
      const scalePx = kind === "card" ? 160 : 138;
      state.targetScale = clamp(scalePx / (viewport.height * (3.25 / 4.4)), viewport.width < 600 ? 0.19 : 0.17, viewport.width < 600 ? 0.34 : 0.39);
      if (Math.max(leftSpace, rightSpace) < 95) {
        const below = rect.bottom + 82 < viewport.height - 50;
        const centerX = (rect.left + rect.width / 2) / viewport.width;
        const screenY = below ? rect.bottom + 62 : rect.top - 62;
        place((centerX * 2 - 1) * viewport.aspect * 2.2, (1 - screenY / viewport.height * 2) * 2.2);
      } else {
        const worldX = (xPx / viewport.width * 2 - 1) * viewport.aspect * 2.2;
        const worldY = (1 - yPx / viewport.height * 2) * 2.2;
        place(worldX, worldY);
      }
      state.pointSide = useLeft ? -1 : 1;
    };

    const resize = () => {
      viewport.width = window.innerWidth;
      viewport.height = window.innerHeight;
      viewport.aspect = viewport.width / viewport.height;
      camera.left = -2.2 * viewport.aspect;
      camera.right = 2.2 * viewport.aspect;
      camera.top = 2.2;
      camera.bottom = -2.2;
      camera.updateProjectionMatrix();
      renderer.setSize(viewport.width, viewport.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      const currentSection = document.querySelector("main [data-scroll-stage],main [data-robot-topic],main section,main article");
      if (currentSection) layoutCompanionForTopic(currentSection);
      else place(viewport.aspect * 0.80, -0.08);
    };

    const sectionAtViewportCenter = () => {
      const main = document.querySelector("main");
      if (!main) return null;
      const sections = [...main.querySelectorAll("[data-scroll-stage], [data-robot-topic], section, header.page-hero")];
      if (!sections.length) return main;
      const focusY = viewport.height * 0.52;
      const visible = sections.map((node, index) => ({ node, index, rect: node.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top <= focusY && rect.bottom >= focusY && rect.height > 40)
        .sort((a, b) => Math.abs((a.rect.top + a.rect.bottom) / 2 - focusY) - Math.abs((b.rect.top + b.rect.bottom) / 2 - focusY));
      return visible[0]?.node || sections.find((node) => {
        const rect = node.getBoundingClientRect();
        return rect.bottom > 90 && rect.top < viewport.height - 90;
      }) || main;
    };

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / viewport.width) * 2 - 1;
      pointer.y = 1 - (event.clientY / viewport.height) * 2;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; };

    let lastScrollY = window.scrollY;
    const guideSection = (section, travel = false) => {
      if (!section || state.hoverTarget) return;
      const stage = section.getAttribute("data-scroll-stage") || "";
      const target = stage === "build"
        ? section.querySelector(".home-project,.project-row,[data-project-card],h2")
        : stage === "improve"
          ? section.querySelector("a.button-bright,h2,h3")
          : section.querySelector("h1,h2,h3") || section;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (rect.bottom < 72 || rect.top > viewport.height - 72) return;
      // Stay in one intentional position; section changes only alter the robot's pose.
      setLayer("background");
      const action = stage === "build" ? "examine" : stage === "plan" ? "read" : stage === "improve" ? "point" : "peek";
      setAction(action, 3.2);
    };
    const onScroll = () => {
      if (state.hoverTarget) { lastScrollY = window.scrollY; return; }
      const currentScrollY = window.scrollY;
      const movedFar = Math.abs(currentScrollY - lastScrollY) > viewport.height * 0.72;
      lastScrollY = currentScrollY;
      const section = sectionAtViewportCenter();
      if (!section) return;
      const topic = topicFor(section);
      if (topic.id !== state.activeTopic) {
        state.activeTopic = topic.id;
        // Reveal one contextual thought as the visitor reaches a new topic.
        showTopic(topic, false);
      }
      if (section !== state.activeSection) {
        state.activeSection = section;
        guideSection(section, movedFar);
      }
    };

    const interactiveSelector = "[data-project-card],.home-project,.project-row,article";
    const onPointerOver = (event) => {
      const origin = event.target instanceof Element ? event.target : null;
      const target = origin?.closest(interactiveSelector);
      if (!target || target === state.hoverTarget) return;
      state.hoverTarget = target;
      const topic = topicFor(target);
      const rect = target.getBoundingClientRect();
      if (rect.width > 28 && rect.height > 18 && rect.bottom > 0 && rect.top < viewport.height) {
        setLayer("background");
        setAction("examine", 2.8);
      }
      if (topic.id !== state.activeTopic) state.activeTopic = topic.id;
      // Let each topic speak once, even when the current section was already active.
      showTopic(topic, false, target);
    };
    const onPointerOut = (event) => {
      const origin = event.target instanceof Element ? event.target : null;
      const nextOrigin = event.relatedTarget instanceof Element ? event.relatedTarget : null;
      const next = nextOrigin?.closest(interactiveSelector);
      const from = origin?.closest(interactiveSelector);
      if (from && from !== next) {
        state.hoverTarget = null;
        setLayer("background");
        state.nextAction = clock.elapsedTime + 1.0;
      }
    };

    const initialTopic = topicFor(sectionAtViewportCenter());
    state.activeTopic = initialTopic.id;
    setLayer("background");
    // A short pause lets the page settle, then the robot introduces itself on every route.
    const initialTimer = window.setTimeout(() => {
      showTopic(topicFor(sectionAtViewportCenter()), true);
    }, 1100);
    let activePathname = window.location.pathname;
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerout", onPointerOut, true);
    onScroll();
    let routeTimer = 0;
    const routeObserver = new MutationObserver(() => {
      window.clearTimeout(routeTimer);
      routeTimer = window.setTimeout(() => {
        const topic = topicFor(sectionAtViewportCenter());
        const pathname = window.location.pathname;
        if (pathname !== activePathname) {
          activePathname = pathname;
          state.activeTopic = topic.id;
          showTopic(topic, true);
        } else if (topic.id !== state.activeTopic) {
          state.activeTopic = topic.id;
          showTopic(topic, false);
        }
        const section = sectionAtViewportCenter();
        if (section && section !== state.activeSection) {
          state.activeSection = section;
          guideSection(section, false);
        }
      }, 120);
    });
    routeObserver.observe(document.body, { childList: true, subtree: true });

    let frame = 0;
    let disposed = false;
    const animate = () => {
      if (disposed) return;
      frame = window.requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      if (!reducedMotion && !state.hoverTarget && time >= state.nextAction) {
        // Once its brief interaction is complete, the guide returns to an unobtrusive
        // observation position. It does not wander or perform unrelated idle tricks.
        setLayer("background");
        // Keep the topic-aware scale after the interaction; only the pose returns to idle.
        setAction("idle", 6.5);
      }

       const blend = reducedMotion ? 0.045 : 0.065;
      // Fixed composition: no wandering, cursor chasing, or scroll surfing.
      state.x = state.targetX;
      state.y = state.targetY;
      state.scale = smooth(state.scale, state.targetScale, blend);
      rig.root.scale.setScalar(state.scale);
      rig.root.position.set(state.x, state.y + (reducedMotion ? 0 : Math.sin(time * 1.1) * 0.012), 0);

      const phase = time - state.actionAt;
      const wave = Math.sin(phase * 4.2);
      const sway = Math.sin(time * 1.1);
      let leftShoulder = 0.06, rightShoulder = -0.06, leftElbow = 0.04, rightElbow = -0.04;
      let torsoLean = 0, headTilt = Math.sin(time * 0.6) * 0.018;
      let legSwing = 0, bob = 0;
      switch (state.action) {
        case "wave": rightShoulder = -1.5 + Math.sin(phase * 4.5) * 0.1; rightElbow = -0.72 + Math.sin(phase * 4) * 0.16; headTilt = -0.08; break;
        case "stretch": leftShoulder = 1.72 + Math.sin(phase * 2) * 0.08; rightShoulder = -1.72 - Math.sin(phase * 2) * 0.08; break;
        case "inspect": headTilt = 0.14; rightShoulder = -0.42; rightElbow = -0.55; break;
        case "examine": headTilt = 0.16; rightShoulder = -0.58; rightElbow = -0.7; torsoLean = 0.08; break;
        case "point":
          headTilt = -0.08;
          if (state.pointSide > 0) { rightShoulder = -1.05; rightElbow = -0.18; }
          else { leftShoulder = 1.05; leftElbow = 0.18; }
          break;
        case "lean": torsoLean = 0.16; headTilt = -0.12; leftShoulder = 0.28; rightShoulder = -0.24; break;
        case "sleep": headTilt = 0.34; leftShoulder = 0.28; rightShoulder = -0.28; leftElbow = 0.32; rightElbow = -0.32; break;
        case "dance": leftShoulder = 0.88 + wave * 0.3; rightShoulder = -0.88 - wave * 0.3; torsoLean = Math.sin(phase * 4.5) * 0.1; legSwing = Math.sin(phase * 4.5) * 0.25; bob = Math.abs(Math.sin(phase * 4.5)) * 0.05; break;
        case "float": leftShoulder = 0.42; rightShoulder = -0.42; bob = Math.sin(phase * 2) * 0.1; torsoLean = Math.sin(phase) * 0.025; break;
        case "peek": headTilt = -0.2; torsoLean = 0.1; rightShoulder = -0.5; break;
        case "read": headTilt = 0.18; rightShoulder = -0.2; rightElbow = -0.85; break;
        case "walk": leftShoulder = Math.sin(phase * 3.8) * 0.34; rightShoulder = -leftShoulder; legSwing = Math.sin(phase * 3.8) * 0.34; break;
        case "surf": leftShoulder = 0.7 + Math.sin(phase * 3.2) * 0.1; rightShoulder = -0.7 - Math.sin(phase * 3.2) * 0.1; leftElbow = 0.25; rightElbow = -0.25; torsoLean = Math.sin(phase * 2) * 0.12; legSwing = Math.sin(phase * 3.2) * 0.16; bob = Math.abs(Math.sin(phase * 3.2)) * 0.04; break;
        default: headTilt = sway * 0.025;
      }

      const head = rig.headPivot, torso = rig.torso;
      const left = rig.arms[0], right = rig.arms[1];
      const legL = rig.legs[0], legR = rig.legs[1];
      torso.rotation.z = smooth(torso.rotation.z, torsoLean, blend);
      torso.position.y = smooth(torso.position.y, 0.12 + bob, blend);
      head.rotation.z = smooth(head.rotation.z, headTilt, blend);
      head.rotation.y = smooth(head.rotation.y, pointer.active ? -pointer.x * 0.12 : sway * 0.05, blend);
      head.rotation.x = smooth(head.rotation.x, pointer.active ? pointer.y * 0.04 : 0, blend);
      left.shoulder.rotation.z = smooth(left.shoulder.rotation.z, leftShoulder, blend);
      right.shoulder.rotation.z = smooth(right.shoulder.rotation.z, rightShoulder, blend);
      left.elbow.rotation.z = smooth(left.elbow.rotation.z, leftElbow, blend);
      right.elbow.rotation.z = smooth(right.elbow.rotation.z, rightElbow, blend);
      legL.hip.rotation.z = smooth(legL.hip.rotation.z, legSwing, blend);
      legR.hip.rotation.z = smooth(legR.hip.rotation.z, -legSwing, blend);
      legL.knee.rotation.z = smooth(legL.knee.rotation.z, Math.max(0, -legSwing) * 0.5, blend);
      legR.knee.rotation.z = smooth(legR.knee.rotation.z, Math.max(0, legSwing) * 0.5, blend);
      // Expression layer: the face reacts independently from the body pose.
      const blinkPulse = Math.pow(Math.max(0, Math.sin(time * 1.31 + 0.7)), 34);
      const sleepy = state.action === "sleep";
      const curious = state.action === "peek" || state.action === "inspect";
      const focused = state.action === "read" || state.action === "examine";
      const eyeOpen = sleepy ? 0.055 : (1 - blinkPulse * 0.94) * (focused ? 0.76 : 1);
      rig.eyeL.scale.y = smooth(rig.eyeL.scale.y, eyeOpen, 0.32);
      rig.eyeR.scale.y = smooth(rig.eyeR.scale.y, eyeOpen, 0.32);
      rig.eyeL.scale.x = smooth(rig.eyeL.scale.x, curious ? 1.16 : 1, 0.12);
      rig.eyeR.scale.x = smooth(rig.eyeR.scale.x, curious ? 1.16 : 1, 0.12);
      const gazeX = pointer.active ? clamp(pointer.x * 0.035, -0.026, 0.026) : Math.sin(time * 0.42) * 0.012;
      const gazeY = pointer.active ? clamp(pointer.y * 0.025, -0.018, 0.018) : Math.sin(time * 0.63) * 0.008;
      rig.pupilL.position.x = smooth(rig.pupilL.position.x, -0.19 + gazeX, 0.18);
      rig.pupilR.position.x = smooth(rig.pupilR.position.x, 0.19 + gazeX, 0.18);
      rig.pupilL.position.y = smooth(rig.pupilL.position.y, 0.3 + gazeY, 0.18);
      rig.pupilR.position.y = smooth(rig.pupilR.position.y, 0.3 + gazeY, 0.18);
      const browTilt = curious ? -0.12 : focused ? 0.035 : sleepy ? 0.08 : 0;
      rig.brow.rotation.z = smooth(rig.brow.rotation.z, browTilt, 0.1);
      const friendly = state.action === "wave" || state.action === "peek";
      const mouthWidth = sleepy ? 0.72 : friendly ? 1.55 : focused ? 0.82 : 1;
      rig.mouth.scale.x = smooth(rig.mouth.scale.x, mouthWidth, 0.12);
      rig.mouth.scale.y = smooth(rig.mouth.scale.y, sleepy ? 1.5 : 1, 0.12);

      // Tiny secondary movements keep the character alive without making it fidget.
      const breath = Math.sin(time * 1.65) * 0.006;
      torso.scale.y = smooth(torso.scale.y, 1 + breath, 0.08);
      const nod = focused ? Math.sin(phase * 2.1) * 0.035 : state.action === "wave" ? Math.sin(phase * 3) * 0.025 : 0;
      head.rotation.x = smooth(head.rotation.x, (pointer.active ? pointer.y * 0.04 : 0) + nod, 0.09);
      left.hand.rotation.z = smooth(left.hand.rotation.z, Math.sin(time * 0.8) * 0.025, 0.08);
      right.hand.rotation.z = smooth(right.hand.rotation.z, Math.sin(time * 0.8 + 0.7) * 0.025, 0.08);
      rig.core.rotation.z = Math.sin(time * 0.7) * 0.06;
      rig.shadow.material.opacity = 0.18 + (1 - bob * 2) * 0.035;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(initialTimer);
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerout", onPointerOut, true);
      routeObserver.disconnect();
      window.clearTimeout(routeTimer);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === element) element.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <>
      <div className="robot-world" ref={host} aria-hidden="true" data-robot-companion="3d" />
      {conversation && (
        <aside className="robot-conversation robot-thought-bubble" data-tail-side={conversation.tailSide || "left"} style={{ left: conversation.left, top: conversation.top, width: conversation.width }} aria-live="polite" aria-label="Robot guide">
          <span className="robot-thought-tail" aria-hidden="true"><i /><i /><i /></span>
          <span className="robot-conversation-kicker">PORTFOLIO GUIDE / {conversation.label}</span>
          <p>{conversation.expanded ? conversation.explanation : conversation.question}</p>
          <div className="robot-conversation-actions">
            <a href={conversation.href}>{conversation.cta} <span aria-hidden="true">↗</span></a>
            {!conversation.expanded && <button type="button" onClick={() => setConversation((current) => current ? { ...current, expanded: true } : current)}>Tell me</button>}
            <button type="button" className="robot-conversation-dismiss" aria-label="Dismiss robot message" onClick={() => setConversation(null)}>×</button>
          </div>
        </aside>
      )}
    </>
  );
}
