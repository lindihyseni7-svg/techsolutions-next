"use client";

import Image from "next/image";
import { Bath, BedDouble, Heart, MapPin, Maximize2, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import styles from "./EstatePreview.module.css";

type Purpose = "sale" | "rent";

type Home = {
  id: number;
  title: string;
  area: string;
  price: number;
  purpose: Purpose;
  beds: number;
  baths: number;
  size: number;
  garden: boolean;
  image: string;
  pin: { x: number; y: number };
};

const homes: Home[] = [
  {
    id: 1,
    title: "Villa with pool",
    area: "Dragodan",
    price: 420000,
    purpose: "sale",
    beds: 4,
    baths: 3,
    size: 260,
    garden: true,
    image: "/media/work/estate-1.webp",
    pin: { x: 22, y: 28 },
  },
  {
    id: 2,
    title: "Modern townhouse",
    area: "Arbëria",
    price: 265000,
    purpose: "sale",
    beds: 3,
    baths: 2,
    size: 180,
    garden: true,
    image: "/media/work/estate-2.webp",
    pin: { x: 58, y: 22 },
  },
  {
    id: 3,
    title: "Penthouse, city view",
    area: "Qendra",
    price: 1450,
    purpose: "rent",
    beds: 3,
    baths: 2,
    size: 140,
    garden: false,
    image: "/media/work/estate-3.webp",
    pin: { x: 46, y: 52 },
  },
  {
    id: 4,
    title: "White house, terrace",
    area: "Veternik",
    price: 310000,
    purpose: "sale",
    beds: 4,
    baths: 3,
    size: 210,
    garden: false,
    image: "/media/work/estate-4.webp",
    pin: { x: 74, y: 66 },
  },
  {
    id: 5,
    title: "Bright living, 2 bed",
    area: "Ulpiana",
    price: 780,
    purpose: "rent",
    beds: 2,
    baths: 1,
    size: 86,
    garden: false,
    image: "/media/work/estate-5.webp",
    pin: { x: 30, y: 74 },
  },
];

const shortPrice = (home: Home) =>
  home.purpose === "rent" ? `€${home.price.toLocaleString("en-US")}/mo` : `€${Math.round(home.price / 1000)}k`;

const fullPrice = (home: Home) =>
  home.purpose === "rent" ? `€${home.price.toLocaleString("en-US")} / month` : `€${home.price.toLocaleString("en-US")}`;

export function EstatePreview() {
  const [purpose, setPurpose] = useState<Purpose | "all">("all");
  const [threeBeds, setThreeBeds] = useState(false);
  const [garden, setGarden] = useState(false);
  const [saved, setSaved] = useState<number[]>([2]);
  const [focus, setFocus] = useState<number | null>(null);

  const results = useMemo(
    () =>
      homes.filter(
        (home) => (purpose === "all" || home.purpose === purpose) && (!threeBeds || home.beds >= 3) && (!garden || home.garden),
      ),
    [purpose, threeBeds, garden],
  );

  const toggleSaved = (id: number) =>
    setSaved((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));

  return (
    <div className={styles.app}>
      <header className={styles.bar}>
        <span className={styles.brand}>
          <span aria-hidden="true">◆</span> EstateFlow
        </span>
        <span className={styles.where}>
          <MapPin size={13} aria-hidden="true" /> Prishtina
        </span>
        <div className={styles.tabs} role="group" aria-label="Purpose">
          {(["all", "sale", "rent"] as const).map((value) => (
            <button key={value} type="button" aria-pressed={purpose === value} onClick={() => setPurpose(value)}>
              {value === "all" ? "All" : value === "sale" ? "Buy" : "Rent"}
            </button>
          ))}
        </div>
        <span className={styles.saved} aria-live="polite">
          <Heart size={13} aria-hidden="true" fill="currentColor" /> {saved.length}
        </span>
      </header>

      <div className={styles.filters}>
        <SlidersHorizontal size={13} aria-hidden="true" />
        <button type="button" aria-pressed={threeBeds} onClick={() => setThreeBeds((value) => !value)}>
          3+ bedrooms
        </button>
        <button type="button" aria-pressed={garden} onClick={() => setGarden((value) => !value)}>
          Garden
        </button>
        <span className={styles.count} aria-live="polite">
          {results.length} {results.length === 1 ? "home" : "homes"}
        </span>
      </div>

      <div className={styles.body}>
        <ul className={styles.list}>
          {results.map((home) => (
            <li
              key={home.id}
              className={styles.card}
              data-focus={focus === home.id}
              onPointerEnter={() => setFocus(home.id)}
              onPointerLeave={() => setFocus(null)}
            >
              <div className={styles.photo}>
                <Image
                  src={home.image}
                  alt={`${home.title} in ${home.area}`}
                  width={720}
                  height={540}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
                <span className={styles.badge}>{home.purpose === "sale" ? "For sale" : "For rent"}</span>
                <button
                  type="button"
                  className={styles.heart}
                  aria-pressed={saved.includes(home.id)}
                  aria-label={saved.includes(home.id) ? `Remove ${home.title} from saved` : `Save ${home.title}`}
                  onClick={() => toggleSaved(home.id)}
                >
                  <Heart size={14} aria-hidden="true" fill={saved.includes(home.id) ? "currentColor" : "none"} />
                </button>
              </div>
              <div className={styles.info}>
                <b>{fullPrice(home)}</b>
                <span className={styles.title}>{home.title}</span>
                <span className={styles.area}>{home.area}, Prishtina</span>
                <span className={styles.facts}>
                  <span>
                    <BedDouble size={12} aria-hidden="true" /> {home.beds}
                  </span>
                  <span>
                    <Bath size={12} aria-hidden="true" /> {home.baths}
                  </span>
                  <span>
                    <Maximize2 size={11} aria-hidden="true" /> {home.size} m²
                  </span>
                </span>
              </div>
            </li>
          ))}
          {results.length === 0 ? <li className={styles.empty}>No homes match these filters.</li> : null}
        </ul>

        <div className={styles.map} aria-label="Map of results" role="group">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path className={styles.park} d="M8 40 C 18 34, 30 44, 28 58 C 26 70, 10 66, 6 56 Z" />
            <path className={styles.park} d="M70 6 C 84 4, 94 14, 90 26 C 86 34, 72 30, 68 20 Z" />
            <path className={styles.river} d="M-5 86 C 20 78, 40 92, 60 82 S 90 70, 105 76" />
            <path className={styles.road} d="M0 44 L100 36" />
            <path className={styles.road} d="M38 0 L52 100" />
            <path className={styles.roadThin} d="M0 16 L100 60" />
            <path className={styles.roadThin} d="M74 0 L64 100" />
            <path className={styles.roadThin} d="M10 100 L32 0" />
          </svg>
          {results.map((home) => (
            <button
              key={home.id}
              type="button"
              className={styles.pin}
              data-focus={focus === home.id}
              data-saved={saved.includes(home.id)}
              style={{ left: `${home.pin.x}%`, top: `${home.pin.y}%` }}
              onPointerEnter={() => setFocus(home.id)}
              onPointerLeave={() => setFocus(null)}
              onFocus={() => setFocus(home.id)}
              onBlur={() => setFocus(null)}
              aria-label={`${home.title}, ${fullPrice(home)}`}
            >
              {shortPrice(home)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
