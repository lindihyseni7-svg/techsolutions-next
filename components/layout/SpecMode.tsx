"use client";

import { Ruler } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./SpecMode.module.css";

/**
 * "Spec mode": overlays the 12-column grid and labels every section with the component that
 * renders it, the way a designer inspects a build. Toggle with the button or the G key.
 */
export function SpecMode() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (on) root.setAttribute("data-spec", "");
    else root.removeAttribute("data-spec");
  }, [on]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
      if (event.key.toLowerCase() === "g" && !event.metaKey && !event.ctrlKey && !event.altKey) setOn((value) => !value);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        className={styles.toggle}
        aria-pressed={on}
        onClick={() => setOn((value) => !value)}
        data-cursor="hover"
      >
        <Ruler size={15} aria-hidden="true" />
        <span>Spec mode</span>
        <kbd>G</kbd>
      </button>
      {on ? (
        <div className={styles.grid} aria-hidden="true">
          <div className={styles.cols}>
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i}>
                <em>{i + 1}</em>
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
