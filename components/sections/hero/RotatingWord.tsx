"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

type RotatingWordProps = { words: string[]; className?: string; interval?: number };

/**
 * Cycles through words with a clipped vertical roll. All words share one grid cell,
 * so the line keeps the width of the longest word and nothing reflows.
 */
export function RotatingWord({ words, className, interval = 2600 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className={`${styles.rotator} ${className ?? ""}`}>
      {words.map((word, i) => (
        <span
          key={word}
          className={styles.rotatorWord}
          data-state={i === index ? "current" : i === (index - 1 + words.length) % words.length ? "past" : "next"}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
