"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Cursor.module.css";

/**
 * Desktop-only cursor companion. It never replaces the system cursor: a small ring trails the
 * pointer, grows over interactive elements and shows a short label over [data-cursor="label"].
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(fine.matches && !reduce.matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let frame = 0;

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) frame = requestAnimationFrame(loop);
      else frame = 0;
    };

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      ring.dataset.visible = "true";
      if (!frame) frame = requestAnimationFrame(loop);

      const target = (event.target as Element | null)?.closest?.("[data-cursor], a, button");
      if (!target) {
        ring.dataset.state = "";
        return;
      }
      const label = target.getAttribute("data-cursor") === "label" ? target.getAttribute("data-cursor-label") : null;
      ring.dataset.state = label ? "label" : "hover";
      ring.dataset.label = label ?? "";
    };

    const onLeave = () => {
      ring.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <div ref={ringRef} className={styles.ring} aria-hidden="true" data-visible="false" />;
}
