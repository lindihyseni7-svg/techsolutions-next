import styles from "./Process.module.css";

/** One illustration per stage of the process. Decorative; the text carries the meaning. */
export function StageVisual({ stage }: { stage: number }) {
  if (stage === 0) {
    const notes = [
      { text: "“We re-type every order into the ERP.”", c: "#ffe27a", r: -4 },
      { text: "Sales checks stock by phone", c: "#ffc3b0", r: 3 },
      { text: "6 h / week lost on exports", c: "#d4ff3a", r: -2, hot: true },
      { text: "Managers want one weekly number", c: "#c9d7ff", r: 5 },
      { text: "Mobile use: 64% of visits", c: "#fff", r: -3 },
    ];
    return (
      <div className={styles.board} aria-hidden="true">
        {notes.map((note, i) => (
          <span
            key={note.text}
            className={`${styles.note} ${note.hot ? styles.hot : ""}`}
            style={{ background: note.c, ["--r" as string]: `${note.r}deg`, ["--i" as string]: i }}
          >
            {note.text}
          </span>
        ))}
        <span className={styles.insight}>
          <b>Insight</b> Automate order sync first: biggest time saving, lowest risk.
        </span>
      </div>
    );
  }

  if (stage === 1) {
    return (
      <div className={styles.screens} aria-hidden="true">
        <div className={styles.wire}>
          <i className={styles.wNav} />
          <i className={styles.wHero} />
          <i className={styles.wRow} />
          <i className={styles.wRow} />
          <span className={styles.annot}>Flow 02 · Checkout</span>
        </div>
        <div className={styles.ui}>
          <div className={styles.uiTop}>
            <b>Order summary</b>
            <span>Step 2 of 3</span>
          </div>
          <div className={styles.uiLine}>
            <span>Terra sofa × 1</span>
            <b>€1,890</b>
          </div>
          <div className={styles.uiLine}>
            <span>Delivery</span>
            <b>Free</b>
          </div>
          <span className={styles.uiBtn}>Continue to payment</span>
        </div>
      </div>
    );
  }

  if (stage === 2) {
    const commits = [
      { msg: "feat: order sync worker", ok: true },
      { msg: "feat: weekly KPI email", ok: true },
      { msg: "test: sync retries & idempotency", ok: true },
      { msg: "perf: cache stock lookups", ok: true },
    ];
    return (
      <div className={styles.repo} aria-hidden="true">
        <div className={styles.repoHead}>
          <span className="mono">main</span>
          <span className={styles.release}>Release 0.9 → staging</span>
        </div>
        <ul>
          {commits.map((commit, i) => (
            <li key={commit.msg} style={{ ["--i" as string]: i }}>
              <i>✓</i>
              <code>{commit.msg}</code>
            </li>
          ))}
        </ul>
        <div className={styles.tests}>
          <span>Tests</span>
          <span className={styles.testBar}>
            <i />
          </span>
          <b>248 passed</b>
        </div>
      </div>
    );
  }

  const checks = ["Analytics & error tracking", "Backups verified", "Accessibility pass", "Team handover"];
  return (
    <div className={styles.launch} aria-hidden="true">
      <div className={styles.launchHead}>
        <span className={styles.liveDot} />
        <b>Live</b>
        <span className="mono">uptime 99.98%</span>
      </div>
      <ul>
        {checks.map((check, i) => (
          <li key={check} style={{ ["--i" as string]: i }}>
            <i>✓</i>
            {check}
          </li>
        ))}
      </ul>
      <svg className={styles.uptime} viewBox="0 0 200 40" preserveAspectRatio="none">
        <path d="M0 30 L20 28 L40 29 L60 22 L80 24 L100 16 L120 18 L140 11 L160 12 L180 6 L200 7" />
      </svg>
      <span className="mono">Weekly time saved after launch · 6.2 h</span>
    </div>
  );
}
