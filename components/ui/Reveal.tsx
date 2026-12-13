"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * One shared IntersectionObserver for every revealed element on the page.
 * Elements get data-reveal="in" once, the first time they enter the viewport.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-reveal", "in");
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
  );
  return observer;
}

type RevealProps = {
  as?: ElementType;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  id?: string;
};

export function Reveal({ as = "div", delay = 0, className, style, children, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    const io = getObserver();
    if (!node || !io) return;
    io.observe(node);
    return () => io.unobserve(node);
  }, []);

  return createElement(
    as,
    {
      ref,
      id,
      className,
      "data-reveal": "",
      style: { ...style, "--delay": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}
