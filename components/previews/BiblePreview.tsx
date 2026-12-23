"use client";

import { useRef } from "react";
import { useInView, useReducedMotion, useSequence } from "./useInView";
import "./previews.css";

// Let's Study Bible: today's chapters are tapped on the book's chapter map, saved, and the streak grows.
// Illustrative only: no real member or reading is shown.
const STEPS = [
  { phase: "idle", ms: 900, picked: 0 },
  { phase: "pick", ms: 500, picked: 1 },
  { phase: "pick", ms: 500, picked: 2 },
  { phase: "pick", ms: 900, picked: 3 },
  { phase: "saved", ms: 2600, picked: 3 },
];
const CHAPTERS = 16; // Mark
const READ = 7;

export default function BiblePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const i = useSequence(STEPS, inView && !reduced);
  const { phase, picked } = reduced ? STEPS[STEPS.length - 1] : STEPS[i];
  const saved = phase === "saved";

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated preview of Let's Study Bible: chapters are marked as read on a chapter map and the daily streak grows"
      className="bp"
    >
      <div className="bp-top">
        <span>
          <b>Mark</b>
          <small>{saved ? READ + 3 : READ} of {CHAPTERS} chapters</small>
        </span>
        <span className={`bp-streak${saved ? " is-up" : ""}`}>{saved ? 13 : 12}-day streak</span>
      </div>
      <div className="bp-map">
        {Array.from({ length: CHAPTERS }, (_, n) => {
          const on = n < READ || (saved && n < READ + picked);
          const sel = !on && n < READ + picked;
          return (
            <span key={n} className={on ? "is-read" : sel ? "is-sel" : ""}>
              {n + 1}
            </span>
          );
        })}
      </div>
      <div className={`bp-cta${saved ? " is-saved" : picked ? " is-ready" : ""}`}>
        {saved ? "✓ Mark 8–10 logged" : picked ? "Mark as read" : "Tap the chapters you read"}
      </div>
    </div>
  );
}
