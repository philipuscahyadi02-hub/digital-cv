"use client";

import { useEffect, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useInView, useReducedMotion, useSequence } from "./useInView";
import "./previews.css";

const jakarta = Plus_Jakarta_Sans({ weight: ["500", "700", "800"], subsets: ["latin"], display: "swap", preload: false });

// A glimpse of the Ledger Dashboard artifact (trust blue #1450d2, green = money in):
// the scheduled sync lands → new rows slide in → spend and the budget bar catch up → fade.
const STEPS = [
  { phase: "empty", ms: 500 },
  { phase: "hero", ms: 1000 },
  { phase: "sync", ms: 900 },
  { phase: "rows", ms: 2200 },
  { phase: "fade", ms: 800 },
];

const ROWS = [
  { name: "Lunch · Kopi Kenangan", sub: "Food & Beverage · Krom · 12:41", amount: -38_000, color: "#f97316", icon: "M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9" },
  { name: "Transport · Grab", sub: "Transport · GoPayLater · 08:15", amount: -27_500, color: "#0ea5e9", icon: "M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2" },
  { name: "Split-bill refund from Denny", sub: "Reimbursement · BCA · 07:02", amount: 85_000, color: "#0f7b55", icon: "M12 4v14M6 12l6 6 6-6" },
] as const;

const BASE = 4_212_000;
const NEW_SPEND = 65_500;
const BUDGET = 7_000_000;

const rp = (n: number) => Math.round(n).toLocaleString("id-ID");

function useCountTo(target: number, ms = 700) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / ms);
      const next = a + (target - a) * (1 - Math.pow(1 - k, 3));
      from.current = next;
      setV(next);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export default function LedgerPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const i = useSequence(STEPS, inView && !reduced);
  const phase = reduced ? "rows" : STEPS[i].phase;

  const shown = phase !== "empty";
  const synced = phase === "rows" || phase === "fade";
  const spend = useCountTo(!shown ? 0 : synced ? BASE + NEW_SPEND : BASE);
  const pct = Math.min(1, spend / BUDGET) * 100;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated preview of the Ledger Dashboard: a scheduled sync adds new transactions and the monthly spend and budget bar update"
      className={`lg on-${phase} ${jakarta.className}`}
    >
      <div className="lg-hero">
        <div className="lg-top">
          <span className="lg-lbl">Spent this month</span>
          <span className={`lg-sync${phase === "sync" ? " is-on" : synced ? " is-done" : ""}`}>
            {synced ? "✓ +3 from Gmail" : "Syncing…"}
          </span>
        </div>
        <div className="lg-amt">
          <small>Rp</small>
          {rp(spend)}
        </div>
        <div className="lg-track">
          <i style={{ width: `${pct.toFixed(1)}%` }} />
          <em style={{ left: "26%" }} />
        </div>
      </div>

      <ul className="lg-rows">
        {ROWS.map((r, n) => (
          <li key={r.name} className="lg-row" style={{ transitionDelay: phase === "rows" ? `${n * 160}ms` : "0ms" }}>
            <span className="lg-ico" style={{ background: `${r.color}22`, color: r.color }}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d={r.icon} />
              </svg>
            </span>
            <span className="lg-name">
              {r.name}
              <small>{r.sub}</small>
            </span>
            <span className={`lg-a${r.amount > 0 ? " in" : ""}`}>
              {r.amount > 0 ? "+" : "−"}Rp{rp(Math.abs(r.amount))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
