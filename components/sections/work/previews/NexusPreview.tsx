"use client";

import { BarChart3, Bell, LayoutGrid, Search, Settings, Users } from "lucide-react";
import { useMemo, useState, type PointerEvent } from "react";
import styles from "./NexusPreview.module.css";

type Range = 7 | 30 | 90;

/** Small deterministic generator so the mock data is stable between renders and builds. */
function series(days: number, seed: number, base: number, amp: number) {
  return Array.from({ length: days }, (_, i) => {
    const t = i / days;
    const wave = Math.sin(i * 0.9 + seed) * 0.35 + Math.sin(i * 0.23 + seed * 2) * 0.65;
    return Math.round(base * (1 + t * 0.35) + wave * amp);
  });
}

const channels = [
  { name: "Organic search", share: 38 },
  { name: "Direct", share: 24 },
  { name: "Paid social", share: 19 },
  { name: "Referral", share: 12 },
  { name: "Email", share: 7 },
];

const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function NexusPreview() {
  const [range, setRange] = useState<Range>(30);
  const [hover, setHover] = useState<number | null>(null);

  const data = useMemo(() => series(range, range / 7, 4200, 900), [range]);
  const users = useMemo(() => series(range, range / 3, 1800, 260), [range]);

  const total = data.reduce((sum, value) => sum + value, 0);
  const avgUsers = Math.round(users.reduce((sum, value) => sum + value, 0) / users.length);
  const conversion = (3.1 + range / 100).toFixed(1);
  const churn = (2.4 - range / 150).toFixed(1);

  const width = 600;
  const height = 200;
  const max = Math.max(...data) * 1.08;
  const min = Math.min(...data) * 0.82;
  const x = (i: number) => (i / (data.length - 1)) * width;
  const y = (value: number) => height - ((value - min) / (max - min)) * height;
  const line = data.map((value, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(value).toFixed(1)}`).join(" ");
  const area = `${line} L${width} ${height} L0 ${height} Z`;

  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    setHover(Math.max(0, Math.min(data.length - 1, Math.round(ratio * (data.length - 1)))));
  };

  const kpis = [
    { label: "Revenue", value: euro.format(total), delta: "+12.4%", up: true },
    { label: "Active users", value: avgUsers.toLocaleString("en-US"), delta: "+6.1%", up: true },
    { label: "Conversion", value: `${conversion}%`, delta: "+0.4 pt", up: true },
    { label: "Churn", value: `${churn}%`, delta: "−0.3 pt", up: false },
  ];

  return (
    <div className={styles.app}>
      <aside className={styles.side} aria-label="Nexus navigation">
        <span className={styles.logo}>N</span>
        {[LayoutGrid, BarChart3, Users, Bell, Settings].map((Icon, i) => (
          <span key={i} className={i === 0 ? styles.navOn : styles.navItem}>
            <Icon size={16} aria-hidden="true" />
          </span>
        ))}
      </aside>

      <div className={styles.main}>
        <div className={styles.top}>
          <div>
            <p className={styles.crumb}>Workspace / Overview</p>
            <h4 className={styles.h}>Revenue overview</h4>
          </div>
          <div className={styles.tools}>
            <span className={styles.search}>
              <Search size={13} aria-hidden="true" /> Search
            </span>
            <div className={styles.range} role="group" aria-label="Date range">
              {([7, 30, 90] as Range[]).map((value) => (
                <button key={value} type="button" aria-pressed={range === value} onClick={() => setRange(value)}>
                  {value}D
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.kpis}>
          {kpis.map((kpi) => (
            <div key={kpi.label} className={styles.kpi}>
              <span>{kpi.label}</span>
              <strong key={`${kpi.label}-${range}`}>{kpi.value}</strong>
              <em data-up={kpi.up}>{kpi.delta}</em>
            </div>
          ))}
        </div>

        <div className={styles.body}>
          <div className={styles.chartCard}>
            <div className={styles.chartHead}>
              <span>Daily revenue</span>
              <span className={styles.legend}>
                <i /> This period
              </span>
            </div>
            <div className={styles.chartWrap}>
              <svg
                viewBox={`0 0 ${width} ${height}`}
                preserveAspectRatio="none"
                className={styles.chart}
                onPointerMove={onMove}
                onPointerLeave={() => setHover(null)}
                role="img"
                aria-label={`Daily revenue for the last ${range} days`}
              >
                <defs>
                  <linearGradient id="nexus-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#d4ff3a" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#d4ff3a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((ratio) => (
                  <line key={ratio} x1="0" x2={width} y1={height * ratio} y2={height * ratio} className={styles.gridLine} />
                ))}
                <path key={`a-${range}`} d={area} fill="url(#nexus-fill)" className={styles.area} />
                <path key={`l-${range}`} d={line} className={styles.line} pathLength={1} />
                {hover !== null ? (
                  <>
                    <line x1={x(hover)} x2={x(hover)} y1="0" y2={height} className={styles.cross} />
                    <circle cx={x(hover)} cy={y(data[hover])} r="5" className={styles.dot} />
                  </>
                ) : null}
              </svg>
              {hover !== null ? (
                <div className={styles.tip} style={{ left: `${(hover / (data.length - 1)) * 100}%` }}>
                  <span>Day {hover + 1}</span>
                  <b>{euro.format(data[hover])}</b>
                </div>
              ) : null}
            </div>
          </div>

          <div className={styles.channels}>
            <div className={styles.chartHead}>
              <span>Top channels</span>
              <span className={styles.live}>
                <i aria-hidden="true" /> {Math.round(avgUsers / 9)} online
              </span>
            </div>
            <ul>
              {channels.map((channel) => (
                <li key={channel.name}>
                  <span>{channel.name}</span>
                  <b>{channel.share}%</b>
                  <i style={{ ["--w" as string]: `${(channel.share / channels[0].share) * 100}%` }} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
