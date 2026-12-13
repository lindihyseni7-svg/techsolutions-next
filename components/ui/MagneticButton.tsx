"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import styles from "./MagneticButton.module.css";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  cursorLabel?: string;
  external?: boolean;
};

/**
 * Link that leans towards the pointer on devices with a fine pointer.
 * The fill wipes in from the pointer's entry side; everything is transform-only.
 */
export function MagneticButton({ href, children, variant = "solid", className, cursorLabel, external }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    node.style.setProperty("--tx", `${x * 0.22}px`);
    node.style.setProperty("--ty", `${y * 0.3}px`);
    node.style.setProperty("--px", `${event.clientX - rect.left}px`);
    node.style.setProperty("--py", `${event.clientY - rect.top}px`);
  };

  const onLeave = () => {
    ref.current?.style.setProperty("--tx", "0px");
    ref.current?.style.setProperty("--ty", "0px");
  };

  return (
    <a
      ref={ref}
      href={href}
      className={[styles.button, styles[variant], className].filter(Boolean).join(" ")}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor={cursorLabel ? "label" : "hover"}
      data-cursor-label={cursorLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
    </a>
  );
}
