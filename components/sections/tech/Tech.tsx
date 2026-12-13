"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { techGroups, technologies, type TechGroup } from "@/lib/content";
import styles from "./Tech.module.css";

const CORE = { x: 50, y: 50 };

export function Tech() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [group, setGroup] = useState<TechGroup | null>(null);

  const activeTech = technologies.find((tech) => tech.name === hovered) ?? null;
  const activeGroup = activeTech?.group ?? group;

  return (
    <section className={styles.section} data-spec-name="<Tech /> · SVG + HTML graph" aria-labelledby="tech-title">
      <div className="container">
        <SectionHeading
          id="tech-title"
          index="(04)"
          label="Toolkit"
          lines={["A small, sharp", { text: "set of tools.", className: "serif" }]}
          intro="The technologies we design and build with, grouped by layer. This is a map of capabilities, not a list of certifications."
        />

        <div className={styles.layout}>
          <div className={styles.canvas} data-group={activeGroup ?? undefined}>
            <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <circle cx="50" cy="50" r="30" className={styles.orbit} />
              <circle cx="50" cy="50" r="46" className={styles.orbit} />
              {techGroups.map((g) => (
                <line
                  key={g.id}
                  x1={CORE.x}
                  y1={CORE.y}
                  x2={g.x}
                  y2={g.y}
                  className={styles.trunk}
                  data-on={activeGroup === g.id}
                />
              ))}
              {technologies.map((tech) => {
                const g = techGroups.find((item) => item.id === tech.group)!;
                return (
                  <line
                    key={tech.name}
                    x1={g.x}
                    y1={g.y}
                    x2={tech.x}
                    y2={tech.y}
                    className={styles.branch}
                    data-on={activeGroup === tech.group}
                    data-hot={hovered === tech.name}
                  />
                );
              })}
            </svg>

            <div className={styles.field}>
              <span className={styles.core} aria-hidden="true">
                <b>TS</b>
                <small className="mono">core</small>
              </span>

              {techGroups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={styles.hub}
                  style={{ left: `${g.x}%`, top: `${g.y}%` }}
                  aria-pressed={group === g.id}
                  data-on={activeGroup === g.id}
                  onClick={() => setGroup((current) => (current === g.id ? null : g.id))}
                >
                  {g.label}
                </button>
              ))}

              {technologies.map((tech, index) => (
                <button
                  key={tech.name}
                  type="button"
                  className={styles.node}
                  style={{ left: `${tech.x}%`, top: `${tech.y}%`, ["--i" as string]: index }}
                  data-on={activeGroup === tech.group}
                  data-dim={activeGroup !== null && activeGroup !== tech.group}
                  onPointerEnter={() => setHovered(tech.name)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(tech.name)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setHovered(tech.name)}
                  aria-describedby="tech-note"
                >
                  {tech.name}
                </button>
              ))}
            </div>
          </div>

          <aside className={styles.side}>
            <div className={styles.note} id="tech-note" aria-live="polite">
              <p className="mono">
                {activeTech ? techGroups.find((g) => g.id === activeTech.group)?.label : "Hover or focus a node"}
              </p>
              <p className={styles.noteTitle}>{activeTech ? activeTech.name : "Ten tools, three layers"}</p>
              <p className={styles.noteBody}>
                {activeTech
                  ? activeTech.note
                  : "Interface, application and data. Each project uses the smallest set that solves the problem well."}
              </p>
            </div>

            <ul className={styles.groups}>
              {techGroups.map((g) => (
                <li key={g.id} data-on={activeGroup === g.id}>
                  <span className="mono">{g.label}</span>
                  <span>
                    {technologies
                      .filter((tech) => tech.group === g.id)
                      .map((tech) => tech.name)
                      .join(" · ")}
                  </span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
