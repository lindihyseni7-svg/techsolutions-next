import { Fragment, type ElementType, type ReactNode } from "react";
import { Reveal } from "./Reveal";

type Line = string | { text: string; className?: string };

type SplitTextProps = {
  as?: ElementType;
  /** Each entry is rendered on its own line; words inside a line are revealed one by one. */
  lines: Line[];
  className?: string;
  delay?: number;
  /** Optional content after the last line (e.g. an animated word). */
  after?: ReactNode;
  id?: string;
};

export function SplitText({ as = "h2", lines, className, delay = 0, after, id }: SplitTextProps) {
  let i = 0;
  const label = lines.map((line) => (typeof line === "string" ? line : line.text)).join(" ");

  return (
    <Reveal as={as} id={id} delay={delay} className={["split-host", className].filter(Boolean).join(" ")}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => {
          const text = typeof line === "string" ? line : line.text;
          const lineClass = typeof line === "string" ? undefined : line.className;
          return (
            <Fragment key={lineIndex}>
              <span className={["split-line", lineClass].filter(Boolean).join(" ")}>
                {text.split(" ").map((word, wordIndex, words) => (
                  <Fragment key={wordIndex}>
                    <span className="split-word" style={{ ["--i" as string]: i++ }}>
                      {word}
                    </span>
                    {wordIndex < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
              {lineIndex < lines.length - 1 ? <br /> : null}
            </Fragment>
          );
        })}
        {after}
      </span>
    </Reveal>
  );
}
