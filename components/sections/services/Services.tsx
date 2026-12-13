"use client";

import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";
import { ServiceVisual } from "./ServiceVisual";
import styles from "./Services.module.css";

export function Services() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // The dark panel "lands" as it scrolls in: slight scale and rounded corners that flatten.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 28]);

  const current = services[active];

  // Arrow keys move between capabilities, Home/End jump to the ends.
  const onListKey = (event: KeyboardEvent<HTMLOListElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };
    let next: number | null = null;
    if (event.key in keys) next = (active + keys[event.key] + services.length) % services.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = services.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("button[aria-controls]")[next]?.focus();
  };

  return (
    <motion.section
      ref={sectionRef}
      data-spec-name="<Services /> · useScroll · AnimatePresence"
      id="services"
      className={styles.section}
      style={reduce ? undefined : { scale, borderRadius: radius }}
      aria-labelledby="services-title"
    >
      <div className="container">
        <SectionHeading
          id="services-title"
          tone="dark"
          index="(01)"
          label="Capabilities"
          lines={["Six ways we", { text: "move ideas forward.", className: "serif" }]}
          intro="Pick a capability to see what it involves. Most projects combine two or three of them."
        />

        <div className={styles.layout}>
          <ol className={styles.list} onKeyDown={onListKey}>
            {services.map((service, index) => {
              const isActive = index === active;
              return (
                <li key={service.id} className={styles.item} data-active={isActive}>
                  <h3>
                    <button
                      type="button"
                      className={styles.row}
                      aria-expanded={isActive}
                      aria-controls={`service-panel-${service.id}`}
                      onClick={() => setActive(index)}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setActive(index);
                      }}
                      onFocus={() => setActive(index)}
                      data-cursor="hover"
                    >
                      <span className={`mono ${styles.num}`}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.name}>
                        <span className={styles.nameText}>{service.title}</span>
                        <span className={styles.short}>{service.short}</span>
                      </span>
                      <span className={styles.icon} aria-hidden="true">
                        <Plus size={20} />
                      </span>
                    </button>
                  </h3>

                  {/* Inline details: used on small screens, where the side panel is hidden. */}
                  <div className={styles.inline} id={`service-panel-${service.id}`} hidden={!isActive}>
                    <ServiceVisual kind={service.id} />
                    <p>{service.description}</p>
                    <ul className={styles.chips}>
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className={styles.panelWrap}>
            <div className={styles.panel} role="region" aria-live="polite" aria-label={current.title}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: [0.65, 0, 0.35, 1] }}
                >
                  <ServiceVisual kind={current.id} />
                  <div className={styles.panelBody}>
                    <p className={styles.description}>{current.description}</p>
                    <div className={styles.columns}>
                      <div>
                        <p className="mono">Deliverables</p>
                        <ul>
                          {current.deliverables.map((item) => (
                            <li key={item}>
                              <ArrowUpRight size={14} aria-hidden="true" /> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mono">Typical stack</p>
                        <ul className={styles.stack}>
                          {current.stack.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className={styles.progress} aria-hidden="true">
                {services.map((service, index) => (
                  <i key={service.id} data-on={index <= active} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
