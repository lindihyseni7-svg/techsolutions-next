"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type Project, type ProjectId } from "@/lib/projects";
import { CommercePreview } from "./previews/CommercePreview";
import { EstatePreview } from "./previews/EstatePreview";
import { NexusPreview } from "./previews/NexusPreview";
import styles from "./Work.module.css";

const previews: Record<ProjectId, ComponentType> = {
  nexus: NexusPreview,
  estateflow: EstatePreview,
  commerce: CommercePreview,
};

const urls: Record<ProjectId, string> = {
  nexus: "app.nexus-analytics.io/overview",
  estateflow: "estateflow.app/search?city=prishtina",
  commerce: "maison.store/living/terra-sofa",
};

function themeVars(project: Project) {
  return {
    "--case-bg": project.theme.bg,
    "--case-ink": project.theme.ink,
    "--case-accent": project.theme.accent,
    "--case-muted": project.theme.muted,
  } as CSSProperties;
}

function Frame({ project, large = false }: { project: Project; large?: boolean }) {
  const Preview = previews[project.id];
  return (
    <div className={`${styles.frame} ${large ? styles.frameLarge : ""}`}>
      <div className={styles.frameBar} aria-hidden="true">
        <span className={styles.frameDots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.frameUrl}>{urls[project.id]}</span>
        <span className={styles.live}>
          <i /> Interactive
        </span>
      </div>
      <div className={styles.screen}>
        <Preview />
      </div>
    </div>
  );
}

function Case({
  project,
  index,
  total,
  progress,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: (id: ProjectId) => void;
}) {
  const reduce = useReducedMotion();
  const target = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, target]);

  return (
    <motion.article
      className={styles.case}
      style={{ ...themeVars(project), top: `calc(var(--header-h) + ${1 + index * 1.1}rem)`, ...(reduce ? {} : { scale }) }}
      aria-labelledby={`case-${project.id}`}
    >
      <div className={styles.meta}>
        <div className={styles.metaTop}>
          <span className={styles.bigIndex} aria-hidden="true">
            {project.index}
          </span>
          <p className={`mono ${styles.kicker}`}>
            <span>Concept project</span>
            <span>{project.category}</span>
          </p>
        </div>
        <div className={styles.metaBody}>
          <h3 id={`case-${project.id}`} className={styles.caseTitle}>
            {project.title}
          </h3>
          <p className={styles.summary}>{project.summary}</p>
          <ul className={styles.tags} aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <button
            type="button"
            className={styles.explore}
            onClick={() => onOpen(project.id)}
            data-cursor="label"
            data-cursor-label="Open"
          >
            <span>Explore project</span>
            <span className={styles.exploreIcon} aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </button>
        </div>
      </div>
      <Frame project={project} />
    </motion.article>
  );
}

export function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<ProjectId | null>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  const open = (id: ProjectId) => {
    setOpenId(id);
    dialogRef.current?.showModal();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setOpenId(null);
      document.documentElement.style.overflow = "";
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (openId) document.documentElement.style.overflow = "hidden";
  }, [openId]);

  const active = projects.find((project) => project.id === openId) ?? null;

  return (
    <section
      id="work"
      data-spec-name="<Work /> · sticky stack · <dialog>"
      className={styles.section}
      aria-labelledby="work-title"
    >
      <div className="container">
        <SectionHeading
          id="work-title"
          index="(02)"
          label="Selected work"
          lines={["Interfaces you can", { text: "actually click.", className: "serif" }]}
          intro="Three concept products, designed and built in React for this site. The brands and data are fictional; the interactions are real, so try the controls."
        />

        <div ref={stackRef} className={styles.stack}>
          {projects.map((project, index) => (
            <Case
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              progress={scrollYProgress}
              onOpen={open}
            />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="dialog-title"
        style={active ? themeVars(active) : undefined}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {active ? (
          <div className={styles.dialogInner}>
            <header className={styles.dialogHead}>
              <p className="mono">
                {active.index} · Concept project · {active.category}
              </p>
              <h3 id="dialog-title">{active.title}</h3>
              <button
                type="button"
                className={styles.close}
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>
            <div className={styles.dialogBody}>
              <Frame project={active} large />
              <div className={styles.notes}>
                <div>
                  <p className="mono">The problem</p>
                  <p>{active.challenge}</p>
                </div>
                <div>
                  <p className="mono">Our approach</p>
                  <p>{active.approach}</p>
                </div>
                <div>
                  <p className="mono">Try in the preview</p>
                  <ul className={styles.highlights}>
                    {active.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <ul className={styles.tags}>
                  {active.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <p className={styles.disclaimer}>
                  Concept project: the brand, people and numbers are invented. It was designed and built as a frontend
                  demonstration.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
