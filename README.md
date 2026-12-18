# Yogesh Portfolio

An immersive, scroll-driven developer portfolio built with Next.js, React, TypeScript and React Three Fiber.

## Experience

- Continuous 3D environment with scroll-driven camera movement.
- Orbital hero object that transitions into project screens, a technology network and a contact portal.
- Cursor-reactive camera parallax and a live atmospheric background that changes colour with scroll progress.
- Section navigation, vertical scene markers and a scroll progress indicator.
- Responsive content and reduced-motion support.

## Stack

- Next.js 15 / React 19 / TypeScript
- Three.js / React Three Fiber / Drei
- GSAP ScrollTrigger / Lenis
- Framer Motion / Lucide

## Featured work

- **AutoTubeAI-Advanced** — AI-assisted video production orchestration.
- **BrandPulse** — evidence-led AI visibility analysis.
- **ViralCut** — AI-assisted short-form video editing.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If port 3000 is already occupied, use:

```bash
npm run dev -- -p 3001
```

## Production build

```bash
npm run lint
npm run build
npm start
```

## Before publishing

- Replace the placeholder contact email with a monitored address.
- Replace the generic LinkedIn URL with the correct profile.
- Add verified product screenshots and demo links to the case studies.
- Add a current resume.
- Verify every feature and personal contribution before presenting it as completed.
- Configure the production canonical URL and social preview image.

## Performance notes

The WebGL scene is dynamically loaded on the client, uses a capped device pixel ratio and low-power WebGL preference, and has a reduced-motion fallback. Test on target mobile and integrated-graphics devices before deployment.

The repository changes have not yet been validated with a local production build.
