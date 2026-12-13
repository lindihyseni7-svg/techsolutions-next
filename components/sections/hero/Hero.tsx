import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroVisual } from "./HeroVisual";
import { RotatingWord } from "./RotatingWord";
import styles from "./Hero.module.css";

const words = ["experiences.", "products.", "platforms.", "systems."];

export function Hero() {
  return (
    <section className={styles.hero} id="top" data-spec-name="<Hero /> · grid 12 · clamp() type" aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={`mono ${styles.meta}`}>
          <span>Digital product studio</span>
          <span className={styles.metaMid}>Web · Software · Design · Automation</span>
          <span>Prishtina — Remote</span>
        </div>

        <h1 id="hero-title" className={styles.title}>
          <span className="sr-only">Engineering ideas into digital experiences.</span>
          <span aria-hidden="true" className={styles.titleInner}>
            <span className={`${styles.line} ${styles.l1}`}>
              <span className={styles.word}>Engineering</span>
            </span>
            <span className={`${styles.line} ${styles.l2}`}>
              <span className={`${styles.word} serif ${styles.ideas}`}>ideas</span>
              <span className={`${styles.word} ${styles.condensed}`}>into digital</span>
            </span>
            <span className={`${styles.line} ${styles.l3}`}>
              <RotatingWord words={words} className={styles.word} />
            </span>
          </span>
        </h1>

        <div className={styles.visual}>
          <HeroVisual />
        </div>

        <div className={styles.bottom}>
          <p className={styles.lead}>
            We design and build fast, carefully crafted websites, web apps and internal tools, and the systems behind them.
          </p>
          <div className={styles.actions}>
            <MagneticButton href="#contact" cursorLabel="Say hi">
              Start a project <ArrowUpRight size={18} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#work" variant="outline">
              Selected work <ArrowDownRight size={18} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1].map((copy) => (
            <span key={copy} className={styles.tickerGroup}>
              {[
                "Web Development",
                "Custom Software",
                "UI/UX Design",
                "Business Automation",
                "API Integrations",
                "Technology Consulting",
              ].map((item) => (
                <span key={item} className={styles.tickerItem}>
                  {item}
                  <svg viewBox="0 0 20 20" width="18" height="18">
                    <path d="M10 0v20M0 10h20M3 3l14 14M17 3 3 17" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
