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
  rounded(headPivot, [0.13, 0.018, 0.018], mutedCyan, [0, 0.145, 0.406], 0.008);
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

  return { root, torso, pelvis, headPivot, arms, legs, eyeL, eyeR, core, shadow };
}

function smooth(current, target, amount) {
  return current + (target - current) * amount;
}

export default function RobotCompanion3D() {
  const host = useRef(null);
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
    const state = { action: "idle", previous: "idle", awake: false, stage: "understand", layer: "background", targetX: 0, targetY: -0.66, x: 0, y: -0.66, targetScale: window.innerWidth < 600 ? 0.34 : 0.52, scale: window.innerWidth < 600 ? 0.34 : 0.52, actionAt: 0, nextAction: 5.5, hoverTarget: null, hoverKind: null, pointSide: 1, surfDirection: 1, surfSpeed: 1 };
    const makeConversation = (target, kind = "section") => {
      const text = (target?.innerText || target?.textContent || "").replace(/\\s+/g, " ").trim();
      const href = target?.closest("a")?.getAttribute("href") || target?.getAttribute?.("href") || "";
      const slug = href.toLowerCase();
      const normalized = text.toLowerCase();
      if (slug.includes("autotube") || normalized.includes("autotube")) return {
        topic: "AutoTubeAI", message: "Curious about AutoTubeAI? Want me to show you how it turns an idea into a video?",
        detail: "AutoTubeAI connects research, scripting, narration, visuals, rendering and review in one local-first workflow.",
        href: "/projects/autotubeai", action: "Explore AutoTubeAI"
      };
      if (slug.includes("brandpulse") || normalized.includes("brandpulse")) return {
        topic: "BrandPulse", message: "Want to see what BrandPulse is building?",
        detail: "BrandPulse explores AI visibility and business intelligence: understanding how brands appear across AI-powered discovery.",
        href: "/projects/brandpulse", action: "Explore BrandPulse"
      };
      if (slug.includes("viralcut") || normalized.includes("viralcut")) return {
        topic: "ViralCut", message: "Interested in how ViralCut finds the moments worth sharing?",
        detail: "ViralCut is a video workflow for finding useful moments and turning them into vertical clips.",
        href: "/projects/viralcut", action: "Explore ViralCut"
      };
      if (slug.includes("about") || /yogesh|about me|who i am|background/.test(normalized)) return {
        topic: "Yogesh", message: "Would you like to know about Yogesh?",
        detail: "He's a computer science student who enjoys building useful software, AI-powered tools and thoughtful user experiences.",
        href: "/about", action: "Meet Yogesh"
      };
      if (slug.includes("projects") || /project|what i build|selected work/.test(normalized)) return {
        topic: "Projects", message: "Want a quick tour of the projects?",
        detail: "I can introduce AutoTubeAI, BrandPulse and ViralCut, and explain the problem each one is trying to solve.",
        href: "/projects", action: "See the projects"
      };
      if (slug.includes("lab") || /lab|experiment|prototype/.test(normalized)) return {
        topic: "Lab", message: "Curious about the experiments happening in the lab?",
        detail: "The lab is where prototypes, technical explorations and ideas get tested before they become products.",
        href: "/lab", action: "Visit the lab"
      };
      if (slug.includes("contact") || /contact|connect|say hello/.test(normalized)) return {
        topic: "Contact", message: "Would you like to get in touch with Yogesh?",
        detail: "If you have an opportunity, collaboration idea or interesting problem, this is where to start.",
        href: "/contact", action: "Get in touch"
      };
      return {
        topic: kind === "heading" ? "This section" : "The portfolio",
        message: kind === "heading" ? "Want me to explain this part?" : "Want to explore what Yogesh builds?",
        detail: "I can guide you through the projects, the ideas behind them and the way they are built.",
        href: "/projects", action: "Explore the work"
      };
    };
    const promptAbout = (target, kind) => {
      const next = makeConversation(target, kind);
      setConversation((current) => current?.topic === next.topic ? current : next);
    };
    const actionNames = ["idle", "inspect", "wave", "stretch", "lean", "sleep", "dance", "float", "peek", "walk", "read", "point", "examine", "surf"];
    const actionDuration = { sleep: 5.2, stretch: 2.7, inspect: 3.4, lean: 3.8, wave: 2.8, dance: 3.1, float: 3.7, peek: 2.6, walk: 4.4, idle: 4.2, read: 3.6, point: 3.1, examine: 4.0, surf: 6.8 };
    const clamp = THREE.MathUtils.clamp;

    const setLayer = (layer) => {
      state.layer = layer;
      element.dataset.layer = layer;
    };
    const place = (x, y) => {
      const halfH = 2.2;
      const halfW = halfH * viewport.aspect;
      state.targetX = clamp(x, -halfW + 0.48, halfW - 0.48);
      state.targetY = clamp(y, -1.15, 0.72);
    };
    const resetCompanionScale = () => {
      state.targetScale = viewport.width < 600 ? 0.34 : 0.52;
    };
    const approachElement = (target, kind) => {
      const rect = target.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const worldX = (centerX / viewport.width * 2 - 1) * viewport.aspect * 2.2;
      const worldY = (1 - centerY / viewport.height * 2) * 2.2;
      const isCard = kind === "card";
      const desiredPixels = isCard
        ? clamp(rect.height * 0.72, 170, 340)
        : clamp(Math.max(rect.height, parseFloat(getComputedStyle(target).fontSize) || 16) * 1.55, 118, 245);
      const modelPixelsAtScaleOne = viewport.height * (3.25 / 4.4);
      state.targetScale = clamp(desiredPixels / modelPixelsAtScaleOne, viewport.width < 600 ? 0.2 : 0.18, viewport.width < 600 ? 0.46 : 0.58);
      const side = centerX > viewport.width * 0.52 ? -1 : 1;
      const gap = isCard ? 0.9 : 0.62;
      place(worldX + side * gap, worldY - (isCard ? 0.12 : 0.08));
    };
    place(viewport.aspect * 0.67, -0.66);
    setLayer("background");

    const resize = () => {
      viewport.width = window.innerWidth;
      viewport.height = window.innerHeight;
      viewport.aspect = viewport.width / viewport.height;
      const halfH = 2.2;
      camera.left = -halfH * viewport.aspect;
      camera.right = halfH * viewport.aspect;
      camera.top = halfH;
      camera.bottom = -halfH;
      camera.updateProjectionMatrix();
      renderer.setSize(viewport.width, viewport.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      place(viewport.aspect * 0.67, -0.66);
      resetCompanionScale();
    };

    const chooseAction = (name) => {
      state.previous = state.action;
      state.action = name;
      state.actionAt = clock.elapsedTime;
      state.nextAction = clock.elapsedTime + (actionDuration[name] || 3.5);
    };

    const chooseIdle = () => {
      // Pick a behaviour mode first: stay atmospheric, occupy page content, or cross the viewport.
      const mode = Math.random();
      const candidates = [...document.querySelectorAll(
        "main h1,main h2,main h3,main [data-project-card],main .home-project,main article,main button,main a,[data-robot-react]"
      )].filter((node) => {
        if (!(node instanceof HTMLElement) || node === state.hoverTarget) return false;
        const rect = node.getBoundingClientRect();
        const style = getComputedStyle(node);
        return rect.width > 36 && rect.height > 18 && rect.bottom > 70 && rect.top < viewport.height - 50
          && rect.right > 12 && rect.left < viewport.width - 12
          && style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0.05;
      });
      const target = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;

      state.hoverKind = null;
      if (mode < 0.22) {
        setLayer("background");
        resetCompanionScale();
        state.surfDirection = Math.random() < 0.5 ? -1 : 1;
        state.surfSpeed = 0.78 + Math.random() * 0.72;
        chooseAction("surf");
        return;
      }

      if (target && mode < 0.78) {
        const kind = target.matches("[data-project-card],.home-project,article") ? "card"
          : target.matches("h1,h2,h3") ? "heading"
          : target.matches("button") ? "button" : "link";
        const rect = target.getBoundingClientRect();
        state.hoverKind = kind;
        state.pointSide = rect.left + rect.width / 2 > viewport.width * 0.52 ? 1 : -1;

        if (kind === "heading" && Math.random() < 0.34) {
          // A short nap on the actual text: foreground layer, scaled to the text block.
          setLayer("foreground");
          const centerX = (rect.left + rect.width / 2) / viewport.width * 2 - 1;
          const centerY = 1 - (rect.top + rect.height / 2) / viewport.height * 2;
          const worldX = centerX * viewport.aspect * 2.2;
          const worldY = centerY * 2.2;
          const fitWidth = rect.width * 0.72;
          const fitHeight = Math.max(rect.height * 1.15, 86);
          const pixels = Math.min(fitWidth, fitHeight, 190);
          const scaleOnePixels = viewport.height * (3.25 / 4.4);
          state.targetScale = clamp(pixels / scaleOnePixels, 0.18, viewport.width < 600 ? 0.38 : 0.48);
          place(worldX, worldY - 0.08);
          chooseAction("sleep");
          return;
        }

        setLayer("foreground");
        approachElement(target, kind);
        chooseAction(kind === "card" ? (Math.random() < 0.5 ? "examine" : "lean")
          : kind === "heading" ? (Math.random() < 0.5 ? "read" : "peek")
          : kind === "button" ? (Math.random() < 0.5 ? "wave" : "point")
          : "point");
        return;
      }

      // Atmospheric mode: remain behind the page and drift to a fresh position.
      setLayer("background");
      resetCompanionScale();
      const edge = Math.random() < 0.5 ? -1 : 1;
      const roamX = (Math.random() * 0.76 + 0.12) * viewport.aspect * 2.2 * edge;
      const roamY = Math.random() * 1.35 - 0.88;
      const choices = ["idle", "inspect", "stretch", "float", "peek", "walk", "dance"];
      const next = choices.filter((name) => name !== state.previous)[Math.floor(Math.random() * (choices.filter((name) => name !== state.previous).length || 1))];
      chooseAction(next);
      place(roamX, roamY);
    };

    const onPointerMove = (event) => {
      pointer.x = (event.clientX / viewport.width) * 2 - 1;
      pointer.y = 1 - (event.clientY / viewport.height) * 2;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; };
    const onPointerOver = (event) => {
      const origin = event.target instanceof Element ? event.target : null;
      const target = origin ? (origin.closest("[data-project-card],.home-project,article") || origin.closest("h1,h2,h3,h4,button,[role='button'],[data-robot-react],a")) : null;
      if (!target || target === state.hoverTarget) return;
      state.hoverTarget = target;
      state.awake = true;
      setLayer("foreground");
      const tag = target.tagName?.toLowerCase();
      const kind = target.matches("[data-project-card],.home-project,article") ? "card"
        : target.matches("h1,h2,h3,h4") ? "heading"
        : target.matches("button,[role='button']") ? "button" : "link";
      state.hoverKind = kind;
      promptAbout(target, kind);
      const targetRect = target.getBoundingClientRect();
      state.pointSide = targetRect.left + targetRect.width / 2 > viewport.width * 0.52 ? 1 : -1;
      approachElement(target, kind);
      chooseAction(kind === "card" ? "examine" : kind === "heading" ? "read" : kind === "button" ? "wave" : "point");
    };
    const onPointerOut = (event) => {
      const origin = event.target instanceof Element ? event.target : null;
      const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
      const from = origin ? (origin.closest("[data-project-card],.home-project,article") || origin.closest("h1,h2,h3,h4,button,[role='button'],[data-robot-react],a")) : null;
      const to = next ? (next.closest("[data-project-card],.home-project,article") || next.closest("h1,h2,h3,h4,button,[role='button'],[data-robot-react],a")) : null;
      if (from && from !== to) {
        state.hoverTarget = null;
        state.hoverKind = null;
        state.awake = false;
        setLayer("background");
        resetCompanionScale();
        state.nextAction = clock.elapsedTime + 2.5;
      }
    };
    const onScroll = () => {
      const marked = [...document.querySelectorAll("[data-scroll-stage]")];
      const sections = marked.length ? marked : [...document.querySelectorAll("main section,main article,[data-robot-zone]")];
      if (!sections.length) return;
      const center = window.innerHeight * 0.53;
      const active = sections.map((node, index) => ({ node, index, rect: node.getBoundingClientRect() }))
        .filter(({ rect }) => rect.top < center && rect.bottom > center)
        .sort((a, b) => Math.abs(a.rect.top + a.rect.height / 2 - center) - Math.abs(b.rect.top + b.rect.height / 2 - center))[0];
      if (active) {
        const next = active.node.getAttribute("data-scroll-stage")
          || active.node.getAttribute("data-robot-zone")
          || active.node.id
          || active.node.className?.toString().split(" ")[0]
          || `section-${active.index}`;
        if (next !== state.stage) {
          state.stage = next;
          state.awake = false;
          promptAbout(active.node, "section");
          state.hoverTarget = null;
          state.hoverKind = null;
          setLayer("background");
          const stageActions = ["inspect", "peek", "lean", "read", "stretch", "float", "walk"];
          const action = stageActions[(active.index + Math.floor(Math.random() * stageActions.length)) % stageActions.length];
          chooseAction(action);
          state.nextAction = clock.elapsedTime + 1.8;
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerout", onPointerOut, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let frame = 0;
    let disposed = false;
    const animate = () => {
      if (disposed) return;
      frame = window.requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      if (!reducedMotion && !state.awake && time >= state.nextAction) chooseIdle();
      if (state.action === "surf" && time >= state.nextAction) {
        state.awake = false;
        chooseIdle();
      }

      const blend = reducedMotion ? 0.045 : 0.075;
      if (state.action === "surf" && !reducedMotion) {
        const halfW = 2.2 * viewport.aspect;
        const travel = Math.max(0.5, halfW - 0.55);
        state.targetX = Math.sin((time - state.actionAt) * state.surfSpeed * 1.15) * travel;
        state.targetY = -0.72 + Math.sin((time - state.actionAt) * state.surfSpeed * 2.3) * 0.1;
      }
      state.x = smooth(state.x, state.targetX, blend);
      state.y = smooth(state.y, state.targetY, blend);
      state.scale = smooth(state.scale, state.targetScale, blend);
      rig.root.scale.setScalar(state.scale);
      rig.root.position.set(state.x, state.y + (reducedMotion ? 0 : Math.sin(time * 1.6) * 0.025), 0);
      const phase = time - state.actionAt;
      const wave = Math.sin(phase * 4.2);
      const sway = Math.sin(time * 1.25);
      const head = rig.headPivot;
      const torso = rig.torso;
      const left = rig.arms[0], right = rig.arms[1];
      const legL = rig.legs[0], legR = rig.legs[1];
      let leftShoulder = 0.08, rightShoulder = -0.08, leftElbow = 0.06, rightElbow = -0.06;
      let torsoLean = 0, headTilt = Math.sin(time * 0.7) * 0.025, headYaw = pointer.active ? -pointer.x * 0.12 : sway * 0.08;
      let legSwing = 0, bob = 0;

      switch (state.action) {
        case "wave": rightShoulder = -1.55 + Math.sin(phase * 5) * 0.08; rightElbow = -0.75 + Math.sin(phase * 4) * 0.18; headTilt = -0.08; break;
        case "stretch": leftShoulder = 1.8 + Math.sin(phase * 2.2) * 0.08; rightShoulder = -1.8 - Math.sin(phase * 2.2) * 0.08; torsoLean = -0.04; break;
        case "inspect": headTilt = 0.14 + Math.sin(phase * 2) * 0.035; headYaw = pointer.active ? -pointer.x * 0.28 : Math.sin(phase * 1.1) * 0.24; rightShoulder = -0.42; rightElbow = -0.55; break;
        case "lean": torsoLean = 0.19; headTilt = -0.13; leftShoulder = 0.32; rightShoulder = -0.28; break;
        case "sleep": headTilt = 0.34; torsoLean = -0.04; leftShoulder = 0.28; rightShoulder = -0.28; leftElbow = 0.35; rightElbow = -0.35; break;
        case "dance": leftShoulder = 0.9 + wave * 0.32; rightShoulder = -0.9 - wave * 0.32; leftElbow = 0.45; rightElbow = -0.45; torsoLean = Math.sin(phase * 5) * 0.12; bob = Math.abs(Math.sin(phase * 5)) * 0.07; legSwing = Math.sin(phase * 5) * 0.28; break;
        case "float": leftShoulder = 0.5; rightShoulder = -0.5; bob = Math.sin(phase * 2.1) * 0.12; torsoLean = Math.sin(phase * 1.5) * 0.035; break;
        case "peek": headTilt = -0.22; torsoLean = 0.12; rightShoulder = -0.55; break;
        case "read": headTilt = 0.2 + Math.sin(phase * 1.5) * 0.025; rightShoulder = -0.22; rightElbow = -0.9; torsoLean = -0.035; break;
        case "point":
          headTilt = -0.08;
          if (state.pointSide > 0) { rightShoulder = -1.05; rightElbow = -0.18; }
          else { leftShoulder = 1.05; leftElbow = 0.18; }
          torsoLean = 0.035;
          break;
        case "examine": headTilt = 0.18; headYaw = pointer.active ? -pointer.x * 0.32 : Math.sin(phase * 1.2) * 0.12; rightShoulder = -0.58; rightElbow = -0.72; torsoLean = 0.1; break;
        case "walk": leftShoulder = Math.sin(phase * 4) * 0.38; rightShoulder = -leftShoulder; legSwing = Math.sin(phase * 4) * 0.38; break;
        case "surf": leftShoulder = 0.72 + Math.sin(phase * 3.4) * 0.12; rightShoulder = -0.72 - Math.sin(phase * 3.4) * 0.12; leftElbow = 0.28; rightElbow = -0.28; torsoLean = Math.sin(phase * 2.2) * 0.14; headTilt = -0.08; legSwing = Math.sin(phase * 3.4) * 0.18; bob = Math.abs(Math.sin(phase * 3.4)) * 0.045; break;
        default: torsoLean = Math.sin(time * 0.75) * 0.025;
      }

      torso.rotation.z = smooth(torso.rotation.z, torsoLean, blend);
      torso.position.y = smooth(torso.position.y, 0.12 + bob, blend);
      head.rotation.z = smooth(head.rotation.z, headTilt, blend);
      head.rotation.y = smooth(head.rotation.y, headYaw, blend);
      head.rotation.x = smooth(head.rotation.x, pointer.active ? pointer.y * 0.045 : 0, blend);
      left.shoulder.rotation.z = smooth(left.shoulder.rotation.z, leftShoulder, blend);
      right.shoulder.rotation.z = smooth(right.shoulder.rotation.z, rightShoulder, blend);
      left.elbow.rotation.z = smooth(left.elbow.rotation.z, leftElbow, blend);
      right.elbow.rotation.z = smooth(right.elbow.rotation.z, rightElbow, blend);
      legL.hip.rotation.z = smooth(legL.hip.rotation.z, legSwing, blend);
      legR.hip.rotation.z = smooth(legR.hip.rotation.z, -legSwing, blend);
      legL.knee.rotation.z = smooth(legL.knee.rotation.z, Math.max(0, -legSwing) * 0.55, blend);
      legR.knee.rotation.z = smooth(legR.knee.rotation.z, Math.max(0, legSwing) * 0.55, blend);
      rig.eyeL.scale.y = smooth(rig.eyeL.scale.y, state.action === "sleep" ? 0.08 : 1, 0.18);
      rig.eyeR.scale.y = smooth(rig.eyeR.scale.y, state.action === "sleep" ? 0.08 : 1, 0.18);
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
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerout", onPointerOut, true);
      window.removeEventListener("scroll", onScroll);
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
        <aside className="robot-conversation" aria-live="polite" aria-label="Robot guide">
          <span className="robot-conversation-kicker">YOUR PORTFOLIO GUIDE · {conversation.topic}</span>
          <p>{conversation.message}</p>
          <div className="robot-conversation-actions">
            <a href={conversation.href}>{conversation.action} <span aria-hidden="true">↗</span></a>
            {conversation.detail && <button type="button" onClick={() => setConversation((current) => current ? { ...current, message: current.detail, detail: null } : current)}>Tell me</button>}
            <button type="button" className="robot-conversation-dismiss" aria-label="Dismiss guide message" onClick={() => setConversation(null)}>×</button>
          </div>
        </aside>
      )}
    </>
  );
}
