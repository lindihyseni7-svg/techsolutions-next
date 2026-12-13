"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./HeroVisual.module.css";

type Variant = "signal" | "ink" | "outline";

const variants: Variant[] = ["signal", "ink", "outline"];

/**
 * The hero "system board": a code editor and a live component preview that stay in sync,
 * plus performance and deployment cards, wired together with animated connectors.
 * Cards sit on different depths and lean towards the pointer.
 */
export function HeroVisual() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<Variant>("signal");
  const [auto, setAuto] = useState(true);

  // Auto-cycle the variant until the visitor picks one.
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setVariant((current) => variants[(variants.indexOf(current) + 1) % variants.length]);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [auto]);

  // Pointer parallax (fine pointers only), eased with rAF.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let running = false;

    const tick = () => {
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      root.style.setProperty("--mx", x.toFixed(4));
      root.style.setProperty("--my", y.toFixed(4));
      if (Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const pick = (next: Variant) => {
    setAuto(false);
    setVariant(next);
  };

  return (
    <div ref={rootRef} className={styles.board}>
      <div className={styles.plane}>
        <div className={styles.grid} aria-hidden="true" />

        <svg className={styles.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M44 27 C 58 27, 56 46, 66 46" />
          <path d="M30 63 C 30 74, 44 78, 52 80" />
          <path d="M78 63 C 78 70, 74 74, 70 78" />
          <path className={styles.pulse} d="M44 27 C 58 27, 56 46, 66 46" />
          <path className={styles.pulse} style={{ animationDelay: "1.1s" }} d="M30 63 C 30 74, 44 78, 52 80" />
          <path className={styles.pulse} style={{ animationDelay: "2s" }} d="M78 63 C 78 70, 74 74, 70 78" />
        </svg>

        {/* Code editor */}
        <div className={`${styles.card} ${styles.code}`} style={{ ["--depth" as string]: 1.4 }} aria-hidden="true">
          <div className={styles.cardBar}>
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.file}>Launch.tsx</span>
          </div>
          <pre className={styles.pre}>
            <code>
              <span className={styles.ln}>1</span>
              <span className={styles.kw}>export function</span> <span className={styles.fn}>Launch</span>() {"{"}
              {"\n"}
              <span className={styles.ln}>2</span> <span className={styles.kw}>return</span> ({"\n"}
              <span className={styles.ln}>3</span> &lt;<span className={styles.tag}>Button</span>
              {"\n"}
              <span className={`${styles.ln}`}>4</span> <span className={styles.attr}>variant</span>=
              <span key={variant} className={`${styles.str} ${styles.flash}`}>
                &quot;{variant}&quot;
              </span>
              {"\n"}
              <span className={styles.ln}>5</span> <span className={styles.attr}>size</span>=
              <span className={styles.str}>&quot;lg&quot;</span>
              {"\n"}
              <span className={styles.ln}>6</span> &gt;
              {"\n"}
              <span className={styles.ln}>7</span> Launch project
              <span className={styles.caret} />
              {"\n"}
              <span className={styles.ln}>8</span> &lt;/<span className={styles.tag}>Button</span>&gt;
              {"\n"}
              <span className={styles.ln}>9</span> );
              {"\n"}
              <span className={styles.ln}>10</span>
              {"}"}
            </code>
          </pre>
        </div>

        {/* Live preview */}
        <div className={`${styles.card} ${styles.preview}`} style={{ ["--depth" as string]: 2.2 }}>
          <div className={styles.previewHead}>
            <span className="mono">Preview</span>
            <span className={styles.live}>
              <i aria-hidden="true" /> Live
            </span>
          </div>
          <div className={styles.stage}>
            <span className={styles.demoButton} data-variant={variant}>
              Launch project
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M3 11 11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.6" fill="none" />
              </svg>
            </span>
          </div>
          <div className={styles.variants} role="group" aria-label="Button variant">
            {variants.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={variant === option}
                onClick={() => pick(option)}
                data-cursor="hover"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Performance */}
        <div className={`${styles.card} ${styles.metrics}`} style={{ ["--depth" as string]: 1.8 }} aria-hidden="true">
          <div className={styles.score}>
            <svg viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="19" />
              <circle className={styles.scoreArc} cx="22" cy="22" r="19" />
            </svg>
            <strong>100</strong>
          </div>
          <dl className={styles.vitals}>
            <div>
              <dt>LCP</dt>
              <dd>0.8s</dd>
            </div>
            <div>
              <dt>INP</dt>
              <dd>46ms</dd>
            </div>
            <div>
              <dt>CLS</dt>
              <dd>0.01</dd>
            </div>
          </dl>
          <svg className={styles.spark} viewBox="0 0 120 30" preserveAspectRatio="none">
            <path d="M0 24 L12 22 L24 25 L36 17 L48 19 L60 12 L72 14 L84 8 L96 10 L108 5 L120 6" />
          </svg>
        </div>

        {/* Deploy */}
        <div className={`${styles.card} ${styles.deploy}`} style={{ ["--depth" as string]: 2.8 }} aria-hidden="true">
          <span className={styles.deployDot} />
          <div>
            <strong>Production · Ready</strong>
            <span className="mono">main@4f2a1c · 38s</span>
          </div>
        </div>

        <span className={`${styles.tag2} mono`} style={{ ["--depth" as string]: 3.2 }} aria-hidden="true">
          &lt;Component /&gt;
        </span>
      </div>
    </div>
  );
}
