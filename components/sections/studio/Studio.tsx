import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollFillText } from "@/components/ui/ScrollFillText";
import { principles } from "@/lib/content";
import { StudioImage } from "./StudioImage";
import styles from "./Studio.module.css";

export function Studio() {
  return (
    <section
      id="studio"
      data-spec-name="<Studio /> · scroll-linked fill"
      className={styles.section}
      aria-labelledby="studio-title"
    >
      <div className="container">
        <p className={`mono ${styles.label}`}>
          <span>(05)</span> Studio
        </p>

        <ScrollFillText
          as="h2"
          id="studio-title"
          className={styles.statement}
          segments={[
            { text: "We sweat the last ten percent:" },
            { text: "the part people feel but rarely notice.", className: "serif" },
          ]}
        />

        <div className={styles.grid}>
          <Reveal className={styles.figure}>
            <StudioImage />
          </Reveal>

          <div className={styles.copy}>
            <Reveal as="p" className={styles.philosophy}>
              TechSolutions is a small team of designers and engineers who prefer fewer, better projects. We work in short loops,
              write things down and keep the client in the room, because good software is mostly good decisions made early.
            </Reveal>

            <ol className={styles.principles}>
              {principles.map((principle, index) => (
                <Reveal as="li" key={principle.title} delay={index * 90}>
                  <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal as="p" className={styles.disclaimer}>
              TechSolutions is a fictional studio. This site is a frontend showcase designed and developed by{" "}
              <a href="https://www.arlindhyseni.online" target="_blank" rel="noopener noreferrer">
                Arlind Hyseni <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
