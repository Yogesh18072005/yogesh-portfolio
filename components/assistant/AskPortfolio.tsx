"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

const knowledge = [
  { title: "Who is Yogesh?", terms: "about background education student computer science", answer: "Yogesh Chhikara is a Computer Science and Engineering student at SRM University, Sonipat, interested in full-stack development, practical AI/ML and product engineering." },
  { title: "What is AutoTubeAI?", terms: "autotubeai video research scripts rendering workflow", answer: "AutoTubeAI is a local-first, single-user workspace that coordinates research, scripting, optional narration, video rendering, thumbnails and review. Its documented renderer is a starter multi-scene workflow, not a full nonlinear editor." },
  { title: "What is BrandPulse?", terms: "brandpulse ai visibility business intelligence audit", answer: "BrandPulse explores evidence-backed AI visibility analysis for businesses: collecting business context, forming buyer questions, observing configured AI answers and organizing evidence-linked recommendations." },
  { title: "What is ViralCut?", terms: "viralcut video editing clips transcription ffmpeg", answer: "ViralCut explores a local-first short-form editing workflow with transcription, AI-assisted moment discovery, vertical reframing, captions and FFmpeg exports." },
  { title: "What technologies are used?", terms: "technology stack next react typescript fastapi celery redis sqlite ffmpeg python", answer: "The portfolio uses Next.js, React, TypeScript and plain CSS. Project stacks vary: AutoTubeAI documents FastAPI, Celery, Redis, SQLite and FFmpeg; BrandPulse documents Next.js, TypeScript, Clerk and Supabase; ViralCut documents React, Vite, Node, Python and FFmpeg." },
  { title: "How does Yogesh approach engineering?", terms: "engineering approach decisions performance accessibility architecture", answer: "The stated approach is to understand the problem, connect the system, make it usable and evaluate the result. The portfolio aims to expose decisions and trade-offs instead of presenting unsupported claims." },
  { title: "How can I contact Yogesh?", terms: "contact github collaboration connect", answer: "The verified public contact route currently provided by the portfolio is the GitHub profile: github.com/Yogesh18072005. No email address is published here." },
];

export default function AskPortfolio() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const result = useMemo(() => {
    const terms = submitted.toLowerCase().match(/[a-z0-9]+/g)?.filter((term) => term.length > 2) ?? [];
    if (!terms.length) return null;
    const ranked = knowledge.map((item) => {
      const haystack = (item.title + " " + item.terms + " " + item.answer).toLowerCase();
      return { ...item, score: terms.reduce((score, term) => score + (haystack.includes(term) ? 1 : 0), 0) };
    }).sort((a,b) => b.score - a.score);
    return ranked[0].score ? ranked[0] : null;
  }, [submitted]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(query.trim());
  }

  return <section className="ask-portfolio" aria-labelledby="ask-portfolio-title">
    <div className="ask-portfolio-heading"><span>LOCAL KNOWLEDGE / NO EXTERNAL MODEL CALL</span><h2 id="ask-portfolio-title">Ask about the work.</h2><p>Search the portfolio&apos;s published information. Answers come from a small, local knowledge index—not a live AI model.</p></div>
    <form onSubmit={submit}><label htmlFor="portfolio-question">YOUR QUESTION</label><div><Search size={17}/><input id="portfolio-question" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “What does AutoTubeAI do?”" required/><button type="submit" aria-label="Search portfolio"><ArrowRight size={17}/></button></div></form>
    {submitted && <div className="ask-portfolio-answer" role="status"><small>{result ? "MATCHED PORTFOLIO NOTE" : "NO GROUNDED MATCH"}</small><h3>{result?.title ?? "I don't have a verified answer for that yet."}</h3><p>{result?.answer ?? "Try asking about the projects, technologies, engineering approach or contact route."}</p></div>}
  </section>;
}
