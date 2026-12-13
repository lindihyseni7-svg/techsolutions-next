"use client";

import Image from "next/image";
import { Check, Minus, Plus, ShoppingBag, Star, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./CommercePreview.module.css";

const colours = [
  { id: "caramel", name: "Caramel", swatch: "#c98a52", image: "/media/work/sofa-cognac.webp" },
  { id: "cognac", name: "Cognac", swatch: "#9a5a35", image: "/media/work/sofa-tan.webp" },
  { id: "cobalt", name: "Cobalt", swatch: "#1d3f8f", image: "/media/work/sofa-navy.webp" },
] as const;

const sizes = [
  { id: "2", label: "2-seat", price: 1490 },
  { id: "3", label: "3-seat", price: 1890 },
  { id: "c", label: "Corner", price: 2450 },
] as const;

const euro = (value: number) => `€${value.toLocaleString("en-US")}`;

export function CommercePreview() {
  const [colour, setColour] = useState<(typeof colours)[number]>(colours[0]);
  const [size, setSize] = useState<(typeof sizes)[number]>(sizes[1]);
  const [qty, setQty] = useState(1);
  const [bag, setBag] = useState(0);
  const [bagTotal, setBagTotal] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const add = (count: number, amount: number, label: string) => {
    setBag((value) => value + count);
    setBagTotal((value) => value + amount);
    setToast(label);
  };

  return (
    <div className={styles.app}>
      <header className={styles.nav}>
        <span className={styles.brand}>MAISON</span>
        <span className={styles.links}>
          <span>Living</span>
          <span>Bedroom</span>
          <span>Lighting</span>
        </span>
        <span className={styles.bag} aria-live="polite">
          <ShoppingBag size={15} aria-hidden="true" />
          <span key={bag} className={styles.bagCount} data-empty={bag === 0}>
            {bag}
          </span>
          <span className="sr-only">items in bag</span>
          {bag > 0 ? <span className={styles.bagTotal}>{euro(bagTotal)}</span> : null}
        </span>
      </header>

      <div className={styles.product}>
        <div className={styles.gallery}>
          <div className={styles.main}>
            {colours.map((option) => (
              <Image
                key={option.id}
                src={option.image}
                alt={`Terra sofa in ${option.name}`}
                width={800}
                height={640}
                className={styles.shot}
                data-on={option.id === colour.id}
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            ))}
            <span className={styles.tag}>New in</span>
          </div>
          <div className={styles.thumbs}>
            {colours.map((option) => (
              <button
                key={option.id}
                type="button"
                aria-label={`Show ${option.name}`}
                aria-pressed={option.id === colour.id}
                onClick={() => setColour(option)}
              >
                <Image src={option.image} alt="" width={160} height={128} />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.details}>
          <p className={styles.crumb}>Living / Sofas</p>
          <h4 className={styles.name}>
            Terra sofa <em>— {colour.name}</em>
          </h4>
          <p className={styles.rating}>
            <span aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={11} fill="currentColor" />
              ))}
            </span>
            4.9 · 128 reviews
          </p>
          <p key={size.id} className={styles.price}>
            {euro(size.price)}
          </p>

          <fieldset className={styles.field}>
            <legend>Colour</legend>
            <div className={styles.swatches}>
              {colours.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={option.id === colour.id}
                  aria-label={option.name}
                  onClick={() => setColour(option)}
                  style={{ ["--c" as string]: option.swatch }}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.field}>
            <legend>Size</legend>
            <div className={styles.sizes}>
              {sizes.map((option) => (
                <button key={option.id} type="button" aria-pressed={option.id === size.id} onClick={() => setSize(option)}>
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className={styles.buy}>
            <div className={styles.qty}>
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((value) => Math.max(1, value - 1))}>
                <Minus size={13} aria-hidden="true" />
              </button>
              <output aria-label="Quantity">{qty}</output>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((value) => Math.min(9, value + 1))}>
                <Plus size={13} aria-hidden="true" />
              </button>
            </div>
            <button
              type="button"
              className={styles.add}
              onClick={() => add(qty, qty * size.price, `${qty} × Terra ${size.label}, ${colour.name}`)}
            >
              Add to bag · {euro(qty * size.price)}
            </button>
          </div>

          <p className={styles.ship}>
            <Truck size={13} aria-hidden="true" /> Free delivery in 2–3 weeks
          </p>

          <div className={styles.pair}>
            <Image src="/media/work/chair-mustard.webp" alt="Arc lounge chair in mustard" width={128} height={160} />
            <div>
              <span>Pairs well with</span>
              <b>Arc lounge chair · €640</b>
            </div>
            <button type="button" onClick={() => add(1, 640, "1 × Arc lounge chair")} aria-label="Add Arc lounge chair to bag">
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.toast} data-show={toast !== null} role="status">
        <Check size={14} aria-hidden="true" /> {toast ? `Added ${toast}` : ""}
      </div>
    </div>
  );
}
