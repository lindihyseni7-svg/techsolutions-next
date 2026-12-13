"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/content";
import { useActiveSection } from "@/lib/useActiveSection";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((item) => item.id));
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 480 && y > last + 4);
      if (y < last - 4 || y < 480) setHidden(false);
      last = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => firstLinkRef.current?.focus(), 250);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open, close]);

  return (
    <>
      <header
        className={[
          styles.header,
          scrolled ? styles.scrolled : "",
          hidden && !open ? styles.hidden : "",
          open ? styles.isOpen : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <motion.span className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
        <div className={styles.inner}>
          <a href="#top" className={styles.brand} aria-label="TechSolutions, back to top" onClick={() => open && close(false)}>
            <Logo />
          </a>

          <nav className={styles.nav} aria-label="Primary">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined} data-cursor="hover">
                    {active === item.id ? (
                      <motion.span
                        layoutId="nav-active"
                        className={styles.activePill}
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    <span className={styles.navLabel}>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#contact" className={styles.cta} data-cursor="hover">
            <span className={styles.ctaDot} aria-hidden="true" />
            <span className={styles.ctaText}>
              <span>Start a project</span>
              <span aria-hidden="true">Start a project</span>
            </span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className={styles.burger} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className={styles.menu}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 42px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 42px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 42px) 36px)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav aria-label="Mobile">
              <ol className={styles.menuList}>
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.18 + index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a ref={index === 0 ? firstLinkRef : undefined} href={`#${item.id}`} onClick={() => close(false)}>
                      <span className="mono">{String(index + 1).padStart(2, "0")}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ol>
            </nav>
            <motion.div className={styles.menuFoot} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <p className="mono">A fictional studio · Frontend showcase</p>
              <a href="#contact" onClick={() => close(false)}>
                Start a project <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
