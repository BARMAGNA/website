"use client";

import { useState, type CSSProperties } from "react";

// Where each person stands once inside, as a share of the drawing.
const places = [
  [24, 24],
  [68, 18],
  [46, 34],
  [82, 38],
  [14, 44],
  [58, 12],
  [34, 12],
  [90, 16],
];

/** A room from above. The count is the number of people really in it. */
export function TofKsaSketch() {
  const [inside, setInside] = useState(3);
  const [crossings, setCrossings] = useState(0);

  function cross(change: 1 | -1) {
    setInside(inside + change);
    setCrossings(crossings + 1);
  }

  return (
    <div className="tof" data-live={crossings > 0 || undefined}>
      <div className="tof__room">
        <span key={crossings} className="tof__beam" />
        {places.map(([x, y], index) => (
          <i
            key={`${x}-${y}`}
            data-inside={index < inside || undefined}
            style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
          />
        ))}
      </div>
      <p className="tof__count" role="status">
        <b>{inside}</b> inside
      </p>
      <div className="tof__controls">
        <button
          type="button"
          disabled={inside === places.length}
          onClick={() => cross(1)}
        >
          Someone enters
        </button>
        <button type="button" disabled={inside === 0} onClick={() => cross(-1)}>
          Someone leaves
        </button>
      </div>
    </div>
  );
}
