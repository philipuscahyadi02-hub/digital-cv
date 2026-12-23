"use client";

import { useRef } from "react";
import { useInView, useReducedMotion, useSequence } from "./useInView";
import "./previews.css";

// Moab: pins drop on a map, nearby coffee shops appear in each 1 km circle, then the areas are compared.
// Illustrative only: the scores and places are made up.
const STEPS = [
  { phase: "empty", ms: 500, pins: 0 },
  { phase: "pins", ms: 900, pins: 1 },
  { phase: "pins", ms: 1100, pins: 2 },
  { phase: "score", ms: 3000, pins: 2 },
];
const AREAS = [
  { id: "A", x: 27, y: 48, score: 72, rivals: [[18, 38], [33, 62], [36, 36]] },
  { id: "B", x: 73, y: 52, score: 58, rivals: [[64, 40], [68, 66], [80, 36], [83, 62], [76, 72], [62, 56]] },
];

export default function MoabPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion();
  const i = useSequence(STEPS, inView && !reduced);
  const { phase, pins } = reduced ? STEPS[STEPS.length - 1] : STEPS[i];

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animated preview of Moab: two locations are pinned on a map, nearby coffee shops appear, and the areas are scored side by side"
      className={`mb${phase === "score" ? " is-scored" : ""}`}
    >
      <div className="mb-map">
        {AREAS.map((a, n) => (
          <div key={a.id} className={`mb-area${n < pins ? " is-on" : ""}`}>
            <span className="mb-ring" style={{ left: `${a.x}%`, top: `${a.y}%` }} />
            {a.rivals.map(([x, y]) => (
              <i key={`${x}-${y}`} style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
            <b style={{ left: `${a.x}%`, top: `${a.y}%` }}>{a.id}</b>
          </div>
        ))}
      </div>
      <div className="mb-scores">
        {AREAS.map((a) => (
          <div key={a.id}>
            <span>
              Area {a.id} <small>{a.rivals.length} rivals in 1 km</small>
            </span>
            <em>
              <u style={{ transform: `scaleX(${phase === "score" ? a.score / 100 : 0})` }} />
            </em>
            <strong>{phase === "score" ? a.score : "–"}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
