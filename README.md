# Yogesh Chhikara — Portfolio

A multi-page personal portfolio focused on software engineering, full-stack development, practical AI/ML exploration and thoughtful digital experiences.

The portfolio is designed to make the engineering approach visible before visitors reach the project repositories: a clear personal introduction, selected builds, detailed case studies, background and a direct contact path.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Introduction, engineering approach and selected projects |
| `/about` | Background, education, experience and technical interests |
| `/projects` | Project index with repository-backed summaries |
| `/projects/autotubeai` | AutoTubeAI case study |
| `/projects/brandpulse` | BrandPulse case study |
| `/projects/viralcut` | ViralCut case study |
| `/lab` | Interactive technical experiments with explicit educational assumptions |\n| `/build` | Engineering decisions, performance budgets, accessibility principles and local portfolio Q&A |
| `/contact` | Verified public contact path and collaboration topics |

## Featured projects

- **AutoTubeAI-Advanced** — local-first AI-assisted content production workflow. The case study distinguishes the documented starter renderer from a full nonlinear editor.
- **BrandPulse** — evidence-backed AI visibility and business-intelligence workflow with five connected audit stages.
- **ViralCut** — short-form editing workflow combining transcription, AI-assisted moment discovery, reframing, captions and FFmpeg exports.

Each project card uses its repository logo. Case-study descriptions are based on the project READMEs and call out important implementation boundaries rather than presenting every planned integration as a verified live feature.

## Technology

- Next.js 15 / React 19 / TypeScript
- ESLint 9 with Next.js Core Web Vitals and TypeScript rules
- Lucide icons
- CSS-led visual system and a first-visit engineering-style intro
- Three.js / React Three Fiber / Drei and animation libraries are available for the existing Tech Lab experience; they are not imported into the standard content pages.

## Local development

Requirements: Node.js 22 or later and npm.

```powershell
git clone https://github.com/Yogesh18072005/yogesh-portfolio.git
cd yogesh-portfolio
npm install
npm run dev -- -p 3001
```

Open [http://localhost:3001](http://localhost:3001).

## Quality checks

Run the complete local verification sequence:

```powershell
npm run lint
npm run typecheck
npm run build
```

Or run all three with one command:

```powershell
npm run check
```

GitHub Actions runs linting, TypeScript validation and an optimized production build on pushes and pull requests to `main`.

For a local production preview after a successful build:

```powershell
npm run start -- -p 3001
```

## Deployment

The project is a standard Next.js application and is ready to be imported into a Next.js-compatible host such as Vercel.

1. Push the latest `main` branch to GitHub.
2. In Vercel, import `Yogesh18072005/yogesh-portfolio`.
3. Keep the detected framework as **Next.js**.
4. Use `npm run build` as the build command and leave the output directory at the Next.js default.
5. Deploy. The host will provide a public `*.vercel.app` URL; a custom domain is optional.

No application environment variables are currently required for the portfolio pages. The linked project repositories have their own setup and provider requirements; those are not runtime dependencies of this portfolio.

## Before sharing publicly

- Verify the deployed routes and repository links.
- Check desktop, tablet and mobile layouts.
- Test keyboard navigation and reduced-motion behavior.
- Confirm the case-study wording still matches the current state of each linked repository.
- Add a verified professional email or other contact method only when ready.
- Add real project screenshots or live demos when available; do not substitute mock metrics for evidence.
