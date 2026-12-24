"use client";

import { useState, type CSSProperties } from "react";

// Position and size of each table as a share of the floor.
const tables = [
  { seats: 2, x: 5, y: 8, width: 17, height: 23 },
  { seats: 4, x: 37, y: 8, width: 26, height: 23 },
  { seats: 2, x: 78, y: 8, width: 17, height: 23 },
  { seats: 6, x: 5, y: 58, width: 42, height: 24 },
  { seats: 2, x: 57, y: 58, width: 17, height: 24 },
  { seats: 2, x: 81, y: 58, width: 14, height: 24 },
];

/** The floor of a restaurant. Press a table to reserve it. */
export function BistroBlissSketch() {
  const [reserved, setReserved] = useState<readonly number[]>([1, 5]);

  function toggle(table: number) {
    setReserved(
      reserved.includes(table)
        ? reserved.filter((item) => item !== table)
        : [...reserved, table],
    );
  }

  return (
    <div className="bistro">
      <div className="bistro__floor">
        {tables.map(({ seats, x, y, width, height }, index) => (
          <button
            key={`${x}-${y}`}
            type="button"
            aria-pressed={reserved.includes(index)}
            aria-label={`Table ${index + 1}, ${seats} seats`}
            onClick={() => toggle(index)}
            style={
              {
                "--x": `${x}%`,
                "--y": `${y}%`,
                "--width": `${width}%`,
                "--height": `${height}%`,
              } as CSSProperties
            }
          >
            <span aria-hidden="true">
              {Array.from({ length: seats }, (_, seat) => (
                <i key={seat} />
              ))}
            </span>
            {seats}
          </button>
        ))}
      </div>
      <p role="status">
        <b>{tables.length - reserved.length}</b> of {tables.length} tables free
      </p>
    </div>
  );
}
