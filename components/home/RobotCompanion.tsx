"use client";

import { useEffect, useState } from "react";

type Stage = "understand" | "plan" | "build" | "improve";
type IdleAction = "sleep" | "stretch" | "inspect" | "lean" | "look" | "wave" | "surf-left" | "surf-right" | "dance" | "float" | "peek";
const idleActions: IdleAction[] = ["sleep", "stretch", "inspect", "lean", "look", "wave", "surf-left", "surf-right", "dance", "float", "peek"];
const idleLines: Record<IdleAction, string> = { sleep: "Taking a tiny recharge break. Psst… come say hello.", stretch: "System stretch! Even helpful robots need to loosen up.", inspect: "Running a quiet scan. There’s always something interesting here.", lean: "Just hanging out. This portfolio has a lot to explore.", look: "Did something move over there? I’m keeping an eye on things.", wave: "A little wave in case you’re new around here.", "surf-left": "Catch me if you can — cruising across the scene!", "surf-right": "Whoosh! Taking the scenic route to the other side.", dance: "A little robot dance. No reason. Just vibes.", float: "Defying gravity for a moment. Normal system behaviour.", peek: "Psst… I’m checking out what’s happening over there." };

const stageCopy: Record<Stage, { index: string; name: string; action: string; detail: string; line: string; voice: string }> = {
  understand: { index: "01", name: "CURIOUS", action: "Observe", detail: "Getting to know the work", line: "Hey! Welcome in. I’ll show you how ideas turn into useful things.", voice: "Hey! Welcome in. I’ll show you how ideas turn into useful things." },
  plan: { index: "02", name: "THINKING", action: "Connect", detail: "Connecting the moving parts", line: "Let me think… every good build starts with understanding the problem.", voice: "Let me think. Every good build starts with understanding the problem." },
  build: { index: "03", name: "MAKING", action: "Build", detail: "Turning an idea into a working product", line: "This is where the fun begins. Time to turn that plan into something real.", voice: "This is where the fun begins. Time to turn that plan into something real." },
  improve: { index: "04", name: "REFLECTING", action: "Refine", detail: "Checking, learning and improving", line: "Almost there. Build it, test it, learn from it… then make it better.", voice: "Almost there. Build it, test it, learn from it, then make it better." },
};

export default function RobotCompanion() {
  const [stage, setStage] = useState<Stage>("understand");
  const [speaking, setSpeaking] = useState(false);
  const [awake, setAwake] = useState(false);
  const [cursorSide, setCursorSide] = useState<"left" | "right">("right");
  const [idleAction, setIdleAction] = useState<IdleAction>("inspect");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-stage]"));
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      const next = visible?.target.getAttribute("data-scroll-stage") as Stage | null;
      if (next && next in stageCopy) setStage(next);
    }, { rootMargin: "-28% 0px -42% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => { observer.disconnect(); if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, []);

  useEffect(() => {
    if (awake) return;
    let timeout: ReturnType<typeof setTimeout>;
    const next = () => {
      timeout = setTimeout(() => {
        setIdleAction((current) => {
          const choices = idleActions.filter((action) => action !== current);
          return choices[Math.floor(Math.random() * choices.length)];
        });
        next();
      }, 4200 + Math.floor(Math.random() * 4300));
    };
    setIdleAction(idleActions[Math.floor(Math.random() * idleActions.length)]);
    next();
    return () => clearTimeout(timeout);
  }, [awake]);

  useEffect(() => {
    const findInteractive = (target: EventTarget | null) =>
      target instanceof Element ? target.closest("a,button,[role='button']") : null;
    const onPointerOver = (event: PointerEvent) => {
      if (findInteractive(event.target)) setAwake(true);
    };
    const onPointerOut = (event: PointerEvent) => {
      const from = findInteractive(event.target);
      const to = findInteractive(event.relatedTarget);
      if (from && from !== to) setAwake(false);
    };
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, []);

  const copy = stageCopy[stage];

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(copy.voice);
    utterance.rate = 0.96;
    utterance.pitch = 1.12;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <aside className={`hero-robot-stage robot-stage-${stage} robot-idle-${idleAction} ${awake ? "robot-is-awake" : "robot-is-idle"} robot-cursor-${cursorSide}`} aria-label="Interactive engineering robot that responds to portfolio sections">
      <div className="robot-stage-header">
        <span><i /> ENGINEERING COMPANION / LIVE STATE</span>
        <span>FIG. 001</span>
      </div>
      <div className="robot-stage-grid" aria-hidden="true" />
      <div className="robot-speech" key={`${stage}-${awake}`} aria-live="polite"><span className="robot-speech-dot" />{awake ? (stage === "build" ? "Oh, a visitor! Want to see what I’ve been helping build?" : "Hey! You woke me up. Have a look around — I’ll react as you explore.") : idleLines[idleAction]}</div>
      <div className="robot-display" onPointerEnter={(event) => { setAwake(true); const bounds = event.currentTarget.getBoundingClientRect(); setCursorSide(event.clientX < bounds.left + bounds.width / 2 ? "left" : "right"); }} onPointerMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); setCursorSide(event.clientX < bounds.left + bounds.width / 2 ? "left" : "right"); }} onPointerLeave={() => setAwake(false)}>
        <div className="robot-axis robot-axis-left">SYSTEM / {copy.index}</div>
        {!awake && idleAction === "sleep" && <span className="robot-sleep-z">Z<span>z</span><i>z</i></span>}
        {!awake && ["inspect", "stretch", "wave", "surf-left", "surf-right", "dance", "float", "peek"].includes(idleAction) && <span className="robot-idle-note">{idleAction === "inspect" ? "SCANNING…" : idleAction === "stretch" ? "MORNING ROUTINE" : idleAction === "surf-left" || idleAction === "surf-right" ? "CRUISING…" : idleAction === "dance" ? "GROOVE MODE" : idleAction === "float" ? "LOW GRAVITY" : idleAction === "peek" ? "JUST PEEKING" : "HELLO THERE"}</span>}
        {awake && <span className="robot-wake-flash">OH! HELLO.</span>}
        <span className="robot-hover-hint">{awake ? "I SEE YOU" : "HOVER TO WAKE"}</span>
        <svg className={`robot-figure robot-shape-${awake ? "awake" : idleAction}`} viewBox="0 0 420 540" role="img" aria-label={`Humanoid robot in ${copy.action.toLowerCase()} mode`}>
          <defs>
            <linearGradient id="shellMain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f8fbfc" /><stop offset=".38" stopColor="#c5d0d5" /><stop offset=".72" stopColor="#82939b" /><stop offset="1" stopColor="#dce5e8" />
            </linearGradient>
            <linearGradient id="shellSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#647780" /><stop offset=".48" stopColor="#b8c5ca" /><stop offset="1" stopColor="#53646d" />
            </linearGradient>
            <linearGradient id="jointMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#42545d" /><stop offset=".5" stopColor="#17252c" /><stop offset="1" stopColor="#52646d" />
            </linearGradient>
            <linearGradient id="coreLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e2fdff" /><stop offset="1" stopColor="#42bcd1" />
            </linearGradient>
            <filter id="coreGlow" x="-150%" y="-150%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="7" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <ellipse cx="210" cy="514" rx="94" ry="12" fill="#000" opacity=".42" />
          <g className="robot-body">
            {/* Rounded neck and oversized, friendly companion head */}
            <path d="M188 119 L188 145 Q210 157 232 145 L232 119Z" fill="url(#jointMetal)" stroke="#53656e" strokeWidth="3" />
            <g className="robot-head">
              <path d="M171 43 Q210 12 249 43 Q266 57 260 91 Q253 125 210 132 Q167 125 160 91 Q154 57 171 43Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3.5" />
              <path d="M165 64 Q210 38 255 64 Q258 69 255 96 Q210 119 165 96 Q162 79 165 64Z" fill="#17272f" stroke="#53656e" strokeWidth="2.5" />
              <path d="M202 28 Q201 15 210 8 Q219 15 218 28" fill="none" stroke="#829da7" strokeWidth="5" strokeLinecap="round" />
              <circle className="robot-antenna-light" cx="210" cy="8" r="7" fill="#8df2ff" filter="url(#coreGlow)" />
              <path d="M160 67 Q144 61 143 81 Q145 101 163 100 M260 67 Q276 61 277 81 Q275 101 257 100" fill="url(#shellSide)" stroke="#60727b" strokeWidth="3" />
              <circle cx="151" cy="82" r="5" fill="#8bd8e8" />
              <circle cx="269" cy="82" r="5" fill="#8bd8e8" />
              <g className="robot-brows" fill="none" stroke="#a9f4fa" strokeWidth="3.5" strokeLinecap="round">
                <path d="M178 62 Q190 55 202 62 M218 62 Q230 55 242 62" />
              </g>
              <g className="robot-eyes" fill="url(#coreLight)" filter="url(#coreGlow)">
                <ellipse className="robot-eye robot-eye-left" cx="190" cy="81" rx="12" ry="14" />
                <ellipse className="robot-eye robot-eye-right" cx="230" cy="81" rx="12" ry="14" />
                <circle cx="194" cy="76" r="4" fill="#fff" /><circle cx="234" cy="76" r="4" fill="#fff" />
              </g>
              <ellipse className="robot-cheek robot-cheek-left" cx="174" cy="96" rx="9" ry="5" fill="#f59a9a" opacity=".72" />
              <ellipse className="robot-cheek robot-cheek-right" cx="246" cy="96" rx="9" ry="5" fill="#f59a9a" opacity=".72" />
              <path className="robot-mouth" d="M198 101 Q210 114 222 101" fill="none" stroke="#a9f4fa" strokeWidth="4" strokeLinecap="round" />
              <path d="M185 126 L235 126 L241 146 L179 146Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="2.5" />
            </g>

            {/* Torso: broad shoulders, tapered chest and waist */}
            <path d="M178 137 Q210 126 242 137 L276 160 L265 267 Q210 291 155 267 L144 160Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3.5" />
            <path d="M178 148 L210 139 L242 148 L257 248 Q210 270 163 248Z" fill="url(#jointMetal)" stroke="#52636d" strokeWidth="2.5" />
            <path d="M185 160 L210 152 L235 160 L246 220 L210 239 L174 220Z" fill="#23343d" stroke="#637780" strokeWidth="2" />
            <path d="M195 169 L210 164 L225 169 L233 211 L210 224 L187 211Z" fill="url(#coreLight)" stroke="#b2f5fb" strokeWidth="2" className="robot-core" filter="url(#coreGlow)" />
            <path d="M158 172 L176 159 L184 237 L164 245Z M262 172 L244 159 L236 237 L256 245Z" fill="url(#shellSide)" opacity=".9" />
            <path d="M183 250 L237 250 L250 276 L170 276Z" fill="#43565f" stroke="#60727b" strokeWidth="2.5" />
            <path d="M179 276 L241 276 L250 300 L170 300Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />

            {/* Arms, mirrored with clear shoulder, upper-arm, elbow and forearm joints */}
            <g className="robot-arm robot-arm-left">
              <path d="M150 158 Q132 151 119 169 L101 230 Q103 247 119 251 L139 239 L163 183Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
              <path d="M110 230 Q94 240 96 258 L107 279 Q120 287 134 274 L139 248Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="3" />
              <path d="M101 270 L91 321 Q96 340 113 341 L128 330 L130 282Z" fill="url(#shellSide)" stroke="#60727b" strokeWidth="3" />
              <path d="M92 322 L87 354 Q91 371 108 371 L121 359 L116 337Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="3" />
              <path d="M91 361 Q76 374 82 396 L99 407 L116 395 L114 369Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
              <path d="M86 382 L104 389" stroke="#8bd8e8" strokeWidth="3" />
            </g>
            <g className="robot-arm robot-arm-right">
              <path d="M270 158 Q288 151 301 169 L319 230 Q317 247 301 251 L281 239 L257 183Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
              <path d="M310 230 Q326 240 324 258 L313 279 Q300 287 286 274 L281 248Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="3" />
              <path d="M319 270 L329 321 Q324 340 307 341 L292 330 L290 282Z" fill="url(#shellSide)" stroke="#60727b" strokeWidth="3" />
              <path d="M328 322 L333 354 Q329 371 312 371 L299 359 L304 337Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="3" />
              <path d="M329 361 Q344 374 338 396 L321 407 L304 395 L306 369Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
              <path d="M334 382 L316 389" stroke="#8bd8e8" strokeWidth="3" />
            </g>

            {/* Pelvis and legs */}
            <path d="M170 296 L250 296 L243 326 L177 326Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="3" />
            <path d="M177 321 L207 321 L202 405 L171 414 L154 389 L160 344Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
            <path d="M213 321 L243 321 L260 344 L266 389 L249 414 L218 405Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
            <path d="M178 337 L197 337 L194 391 L174 398 L165 382Z M223 337 L242 337 L255 382 L246 398 L226 391Z" fill="url(#shellSide)" opacity=".6" />
            <path d="M169 399 Q185 410 202 401 L204 423 Q198 442 180 442 L163 427Z M218 401 Q235 410 251 399 L257 427 L240 442 Q222 442 216 423Z" fill="url(#jointMetal)" stroke="#60727b" strokeWidth="3" />
            <path d="M166 434 L198 434 L195 486 L178 498 L153 485 L151 459Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
            <path d="M222 434 L254 434 L269 459 L267 485 L242 498 L225 486Z" fill="url(#shellMain)" stroke="#60727b" strokeWidth="3" />
            <path d="M160 451 L191 451 M229 451 L260 451" stroke="#8bd8e8" strokeWidth="3" />
            <path d="M153 480 Q174 491 195 482 L202 503 Q199 516 185 518 L126 518 Q120 511 131 500Z" fill="url(#shellSide)" stroke="#60727b" strokeWidth="3" />
            <path d="M225 482 Q246 491 267 480 L289 500 Q300 511 294 518 L235 518 Q221 516 218 503Z" fill="url(#shellSide)" stroke="#60727b" strokeWidth="3" />
            <path d="M145 504 L185 504 M235 504 L275 504" stroke="#dce9ed" strokeWidth="2" opacity=".7" />
            {/* Mechanical seams and small cyan status lights */}
            <path d="M183 181 L191 230 M237 181 L229 230 M180 285 L240 285 M184 359 L193 382 M236 359 L227 382" fill="none" stroke="#8bd8e8" strokeWidth="2.5" opacity=".9" />
            <circle cx="151" cy="169" r="4" fill="#8bd8e8" /><circle cx="269" cy="169" r="4" fill="#8bd8e8" />
          </g>
        </svg>
        <div className="robot-axis robot-axis-right">MODE / {copy.name}</div>
      </div>
      <div className="robot-live-readout">
        <div><span>ACTIVE PROCESS</span><strong>{copy.name}</strong></div>
        <div><span>CURRENT ACTION</span><strong>{copy.action}</strong></div>
        <p>{copy.detail}</p>
      </div>
      <div className="robot-stage-footer"><span>{awake ? "COMPANION ONLINE" : "COMPANION / " + idleAction.toUpperCase()}</span><button type="button" className="robot-speak-button" onClick={speak} disabled={speaking}>{speaking ? "SPEAKING…" : "▶ HEAR ME"}</button><span>SCROLL TO CHANGE MODE <b>↘</b></span></div>
    </aside>
  );
}
