"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { processStages } from "@/lib/content";
import { StageVisual } from "./StageVisual";
import styles from "./Process.module.css";

export function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setFill(value);
    setActive(Math.min(processStages.length - 1, Math.floor(value * processStages.length * 0.999)));
  });

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const distance = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (distance * (index + 0.5)) / processStages.length, behavior: "smooth" });
  };

  return (
    <section id="process" data-spec-name="<Process /> · pinned 420vh" className={styles.section} aria-labelledby="process-title">
      <div ref={trackRef} className={styles.track}>
        <div className={styles.sticky}>
          <div className={`container ${styles.inner}`}>
            <header className={styles.head}>
              <p className={`mono ${styles.label}`}>
                <span>(03)</span> Process
              </p>
              <SplitText
                as="h2"
                id="process-title"
                className={styles.title}
                lines={["From first call", { text: "to calm launch.", className: "serif" }]}
              />
            </header>

            <nav className={styles.rail} aria-label="Process stages">
              <span className={styles.railFill} style={{ transform: `scaleY(${fill})` }} aria-hidden="true" />
              {processStages.map((stage, index) => (
                <button
                  key={stage.index}
                  type="button"
                  className={styles.railItem}
                  aria-current={active === index ? "step" : undefined}
                  data-done={index <= active}
                  onClick={() => goTo(index)}
                >
                  <i aria-hidden="true" />
                  <span className="mono">{stage.index}</span>
                  <b>{stage.title}</b>
                </button>
              ))}
            </nav>

            <div className={styles.stages}>
              {processStages.map((stage, index) => (
                <article key={stage.index} className={styles.stage} data-active={active === index}>
                  <div className={styles.copy}>
                    <span className={styles.bigNum} aria-hidden="true">
                      {stage.index}
                    </span>
                    <h3 className={styles.stageTitle}>{stage.title}</h3>
                    <p className={styles.lead}>{stage.lead}</p>
                    <p className={styles.body}>{stage.body}</p>
                    <div className={styles.foot}>
                      <ul>
                        {stage.outputs.map((output) => (
                          <li key={output}>{output}</li>
                        ))}
                      </ul>
                      <span className="mono">{stage.duration}</span>
                    </div>
                  </div>
                  <Reveal className={styles.visualWrap}>
                    <StageVisual stage={index} />
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
