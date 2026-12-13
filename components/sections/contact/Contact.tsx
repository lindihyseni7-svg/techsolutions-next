"use client";

import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { SpecMode } from "@/components/layout/SpecMode";
import { CONTACT_EMAIL, navItems, projectTypes } from "@/lib/content";
import styles from "./Contact.module.css";

const headline = [
  ["Have", "an", "idea"],
  ["worth", "building?"],
];

function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Belgrade" }).format(new Date());
    setTime(format());
    const timer = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

export function Contact() {
  const [type, setType] = useState<(typeof projectTypes)[number]>(projectTypes[0]);
  const [copied, setCopied] = useState(false);
  const time = useLocalTime();

  const subject = `Project enquiry: ${type}`;
  const plan =
    type === "Not sure yet"
      ? "a new project but are not sure where to start"
      : `${/^[AEIOU]/.test(type) ? "an" : "a"} ${type.toLowerCase()} project`;
  const body = `Hi TechSolutions,\n\nWe're planning ${plan} and would like to talk.\n\nAbout us:\nWhat we need:\nIdeal timeline:\n`;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      data-spec-name="<Contact /> · mailto builder"
      className={styles.section}
      aria-labelledby="contact-title"
    >
      <div className={`container ${styles.inner}`}>
        <p className={`mono ${styles.label}`}>
          <span>(06)</span> Contact
        </p>

        <h2 id="contact-title" className={styles.headline}>
          {headline.map((line, lineIndex) => (
            <span key={lineIndex} className={styles.hLine}>
              {line.map((word, wordIndex) => (
                <Fragment key={word}>
                  <span className={`${styles.hWord} ${word === "building?" ? styles.accent : ""}`}>{word}</span>
                  {wordIndex < line.length - 1 ? " " : null}
                </Fragment>
              ))}
              {lineIndex < headline.length - 1 ? " " : null}
            </span>
          ))}
        </h2>

        <div className={styles.grid}>
          <div className={styles.builder}>
            <p id="type-label" className={styles.question}>
              What are you planning?
            </p>
            <div className={styles.types} role="radiogroup" aria-labelledby="type-label">
              {projectTypes.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={type === option}
                  onClick={() => setType(option)}
                  data-cursor="hover"
                >
                  {option}
                </button>
              ))}
            </div>
            <p className={styles.hint}>
              The button opens your email app with a short brief about <strong>{type.toLowerCase()}</strong> already filled in.
              Nothing is sent from this page.
            </p>
          </div>

          <div className={styles.actions}>
            <a href={mailto} className={styles.cta} data-cursor="label" data-cursor-label="Email">
              <span className={styles.ctaInner}>
                <span>Write to us</span>
                <ArrowUpRight size={34} aria-hidden="true" />
              </span>
            </a>
            <div className={styles.email}>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <button type="button" onClick={copy} className={styles.copy} aria-live="polite">
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <div className={styles.footBrand}>
            <Logo />
            <p>Engineering ideas into digital experiences. A fictional studio, built as a frontend showcase.</p>
          </div>
          <nav aria-label="Footer">
            <ul className={styles.footNav}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.footMeta}>
            <p className="mono">Prishtina {time ? `· ${time}` : ""}</p>
            <SpecMode />
            <a href="#top" className={styles.top}>
              Back to top <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={styles.wordmark} aria-hidden="true">
          {"TechSolutions".split("").map((letter, i) => (
            <span key={i} style={{ ["--i" as string]: i }}>
              {letter}
            </span>
          ))}
        </div>
        <div className={`container ${styles.footerBottom}`}>
          <span>© {new Date().getFullYear()} TechSolutions (concept)</span>
          <span>
            Designed & developed by{" "}
            <a href="https://www.arlindhyseni.online" target="_blank" rel="noopener noreferrer">
              Arlind Hyseni
            </a>
          </span>
          <span>Photography: Unsplash</span>
        </div>
      </footer>
    </section>
  );
}
