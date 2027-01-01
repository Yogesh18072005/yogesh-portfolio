"use client";

import { Children, cloneElement, isValidElement, type ReactNode, type CSSProperties, type HTMLAttributes } from "react";

function readText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(readText).join("");
  if (isValidElement<HTMLAttributes<HTMLElement> & { children?: ReactNode }>(node)) return node.type === "br" ? " " : readText(node.props.children);
  return "";
}

function animateNode(node: ReactNode): ReactNode {
  if (!isValidElement<HTMLAttributes<HTMLElement> & { children?: ReactNode; className?: string }>(node)) return node;
  const className = node.props.className ?? "";
  if (className.split(" ").includes("hero-word") && typeof node.props.children === "string") {
    const word = node.props.children;
    return cloneElement(node, {
      "aria-hidden": true,
      children: Array.from(word).map((char, index) => (
        <span className="hero-char" style={{ "--char-index": index } as CSSProperties} key={index}>
          {char === " " ? "\u00a0" : char}
        </span>
      )),
    });
  }
  return cloneElement(node, {}, Children.map(node.props.children, animateNode));
}

export default function HeroWordReveal({ children }: { children: ReactNode }) {
  const accessibleText = readText(children).replace(/\s+/g, " ").trim();
  return (
    <h1 className="hero-text-reveal" aria-label={accessibleText}>
      {Children.map(children, animateNode)}
    </h1>
  );
}
