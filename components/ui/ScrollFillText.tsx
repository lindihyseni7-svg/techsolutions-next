"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { createElement, Fragment, useRef, type ElementType } from "react";

type Segment = { text: string; className?: string };

type ScrollFillTextProps = {
  as?: ElementType;
  segments: Segment[];
  className?: string;
  id?: string;
};

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span className={className} style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/** Words fill in one after another as the block scrolls through the viewport. */
export function ScrollFillText({ as = "h2", segments, className, id }: ScrollFillTextProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  const words = segments.flatMap((segment, segmentIndex) =>
    segment.text.split(" ").map((word) => ({ word, className: segment.className, segmentIndex })),
  );
  const label = segments.map((segment) => segment.text).join(" ");

  return createElement(
    as,
    { ref, id, className },
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">
        {words.map((item, index) => {
          const start = index / words.length;
          const end = start + 1 / words.length;
          const breakBefore = index > 0 && words[index - 1].segmentIndex !== item.segmentIndex;
          return (
            <Fragment key={index}>
              {breakBefore ? <br /> : index > 0 ? " " : null}
              {reduce ? (
                <span className={item.className}>{item.word}</span>
              ) : (
                <Word progress={scrollYProgress} range={[start, end]} className={item.className}>
                  {item.word}
                </Word>
              )}
            </Fragment>
          );
        })}
      </span>
    </>,
  );
}
