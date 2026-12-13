import type { ServiceVisualKind } from "@/lib/content";
import styles from "./ServiceVisual.module.css";

/** A small, purpose-built illustration for each capability. Pure markup and CSS. */
export function ServiceVisual({ kind }: { kind: ServiceVisualKind }) {
  return (
    <div className={styles.visual} data-kind={kind} aria-hidden="true">
      {kind === "web" ? <Web /> : null}
      {kind === "software" ? <Software /> : null}
      {kind === "design" ? <Design /> : null}
      {kind === "automation" ? <Automation /> : null}
      {kind === "api" ? <Api /> : null}
      {kind === "consulting" ? <Consulting /> : null}
    </div>
  );
}

function Web() {
  return (
    <div className={styles.browser}>
      <div className={styles.chrome}>
        <span />
        <span />
        <span />
        <div className={styles.url}>techsolutions.studio</div>
      </div>
      <div className={styles.layout}>
        <i className={styles.bNav} />
        <i className={styles.bHero} />
        <i className={styles.bSide} />
        <i className={styles.bA} />
        <i className={styles.bB} />
        <i className={styles.bC} />
      </div>
      <div className={styles.scores}>
        {["Performance", "Accessibility", "Best practices"].map((label, i) => (
          <div key={label} className={styles.scoreItem} style={{ ["--i" as string]: i }}>
            <svg viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" />
              <circle className={styles.scoreArc} cx="18" cy="18" r="15" />
            </svg>
            <b>100</b>
            <small>{label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function Software() {
  const nodes = [
    { label: "Auth", x: 18, y: 18 },
    { label: "Billing", x: 82, y: 18 },
    { label: "Reports", x: 82, y: 70 },
    { label: "Users", x: 18, y: 70 },
  ];
  return (
    <div className={styles.software}>
      <svg className={styles.links} viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.map((node) => (
          <line key={node.label} x1="50" y1="44" x2={node.x} y2={node.y} />
        ))}
      </svg>
      <div className={styles.core}>
        <small className="mono">module</small>
        Core
      </div>
      {nodes.map((node, i) => (
        <div key={node.label} className={styles.node} style={{ left: `${node.x}%`, top: `${node.y}%`, ["--i" as string]: i }}>
          {node.label}
        </div>
      ))}
      <div className={styles.terminal}>
        <span>$ php artisan migrate</span>
        <span className={styles.ok}>✓ 14 migrations · 312ms</span>
      </div>
    </div>
  );
}

function Design() {
  const swatches = ["var(--signal)", "var(--ink)", "var(--paper)", "var(--volt)", "var(--cobalt)"];
  return (
    <div className={styles.design}>
      <div className={styles.swatches}>
        {swatches.map((color, i) => (
          <span key={color} style={{ background: color, ["--i" as string]: i }} />
        ))}
      </div>
      <div className={styles.specimen}>
        <span className={styles.aa}>Aa</span>
        <div className={styles.scale}>
          {[12, 16, 24, 36, 54].map((size, i) => (
            <span key={size} style={{ ["--i" as string]: i }}>
              <i style={{ width: `${size * 1.5}px` }} />
              {size}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.selection}>
        <span className={styles.selButton}>Get started</span>
        <i className={styles.handle} style={{ left: -4, top: -4 }} />
        <i className={styles.handle} style={{ right: -4, top: -4 }} />
        <i className={styles.handle} style={{ left: -4, bottom: -4 }} />
        <i className={styles.handle} style={{ right: -4, bottom: -4 }} />
        <em className="mono">Button / Primary · 48 × 168</em>
      </div>
    </div>
  );
}

function Automation() {
  return (
    <div className={styles.flow}>
      <svg className={styles.flowLines} viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M50 22 V 44" />
        <path d="M50 56 C 50 66, 24 64, 24 76" />
        <path d="M50 56 C 50 66, 76 64, 76 76" />
        <path className={styles.token} d="M50 22 V 44 C 50 66, 24 64, 24 76" />
      </svg>
      <div className={`${styles.step} ${styles.trigger}`} style={{ top: "6%" }}>
        <small className="mono">Trigger</small>
        Invoice received
      </div>
      <div className={`${styles.step} ${styles.condition}`} style={{ top: "40%" }}>
        <small className="mono">If</small>
        amount &gt; €1,000
      </div>
      <div className={`${styles.step} ${styles.actionA}`} style={{ top: "74%", left: "24%" }}>
        <small className="mono">Then</small>
        Ask for approval
      </div>
      <div className={`${styles.step} ${styles.actionB}`} style={{ top: "74%", left: "76%" }}>
        <small className="mono">Else</small>
        Pay &amp; archive
      </div>
    </div>
  );
}

function Api() {
  return (
    <div className={styles.api}>
      <div className={styles.request}>
        <span className={styles.method}>GET</span>
        <code>/v1/orders?status=paid</code>
      </div>
      <div className={styles.arrow}>
        <i />
        <span className="mono">84 ms</span>
      </div>
      <div className={styles.response}>
        <div className={styles.status}>
          <b>200</b> OK
        </div>
        <pre>
          {`{
  "data": [
    { "id": "ord_9F2", "total": 1290.00 },
    { "id": "ord_9F3", "total": 349.50 }
  ],
  "meta": { "page": 1, "count": 2 }
}`}
        </pre>
      </div>
    </div>
  );
}

function Consulting() {
  const rows = [
    { label: "Audit", start: 0, span: 1.2 },
    { label: "Architecture", start: 0.9, span: 1.4 },
    { label: "Build plan", start: 2, span: 1 },
    { label: "Enablement", start: 2.6, span: 1.4 },
  ];
  return (
    <div className={styles.roadmap}>
      <div className={styles.quarters}>
        {["Q1", "Q2", "Q3", "Q4"].map((q) => (
          <span key={q} className="mono">
            {q}
          </span>
        ))}
      </div>
      <div className={styles.bars}>
        {rows.map((row, i) => (
          <div key={row.label} className={styles.barRow}>
            <span
              className={styles.bar}
              style={{ left: `${(row.start / 4) * 100}%`, width: `${(row.span / 4) * 100}%`, ["--i" as string]: i }}
            >
              {row.label}
            </span>
          </div>
        ))}
        <i className={styles.today}>
          <span className="mono">Today</span>
        </i>
      </div>
      <div className={styles.decision}>
        <b>Decision record #07</b>
        <span>Build the billing module in-house; buy the email provider.</span>
      </div>
    </div>
  );
}
