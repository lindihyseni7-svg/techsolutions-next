"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import styles from "./Studio.module.css";

/** Duotone photograph; a soft spotlight follows the pointer and reveals the full-colour image. */
export function StudioImage() {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType !== "mouse") return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} className={styles.photo} onPointerMove={onMove} data-cursor="label" data-cursor-label="Look">
      <Image
        src="/media/studio/studio-space.webp"
        alt="Open studio space with long tables and large windows"
        width={1400}
        height={1000}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={styles.duo}
      />
      <Image
        src="/media/studio/studio-space.webp"
        alt=""
        width={1400}
        height={1000}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={styles.colour}
      />
      <span className={`${styles.crop} ${styles.tl}`} aria-hidden="true" />
      <span className={`${styles.crop} ${styles.tr}`} aria-hidden="true" />
      <span className={`${styles.crop} ${styles.bl}`} aria-hidden="true" />
      <span className={`${styles.crop} ${styles.br}`} aria-hidden="true" />
      <span className={`mono ${styles.caption}`}>Fig. 01: Where the work happens (illustrative)</span>
    </div>
  );
}
