"use client";

import { useState, type CSSProperties } from "react";

// Outline simplified from the public country shapes the old globe used.
const egypt =
  "M392.3 102.6L381.8 119.4L373.7 151.2L363.6 173.0L354.8 180.3L342.4 166.8L325.5 148.0L298.8 87.9L294.9 91.7L310.4 136.0L333.4 178.2L361.7 243.6L375.5 266.4L387.5 290.2L421.1 336.7L413.7 344.0L414.9 371.3L458.5 409.0L465.0 417.6L316.6 417.6L171.4 417.6L21.0 417.6L21.0 263.0L21.0 113.6L9.7 79.8L19.4 53.8L13.6 35.9L27.1 15.7L76.9 15.0L113.0 26.1L150.1 38.5L167.4 45.1L196.2 31.7L211.6 19.7L244.6 16.2L271.2 21.5L281.4 42.4L290.1 28.7L320.1 38.6L349.3 41.0L367.7 30.4L392.3 102.6Z";
const cities = [
  { name: "Cairo", x: 254.5, y: 79.9 },
  { name: "Alexandria", x: 205.1, y: 31.2 },
  { name: "Siwa", x: 40.4, y: 115.2 },
  { name: "Minya", x: 236.1, y: 161.8 },
  { name: "Asyut", x: 252.2, y: 200 },
  { name: "Luxor", x: 306.9, y: 262.6 },
  { name: "Aswan", x: 316.6, y: 329.8 },
];

/** Egypt with a few cities to move between. */
export function MinistrySketch() {
  const [active, setActive] = useState(0);
  const city = cities[active];

  return (
    <div className="ministry">
      <svg
        viewBox="0 0 474 426"
        aria-hidden="true"
        style={{ "--x": `${city.x}px`, "--y": `${city.y}px` } as CSSProperties}
      >
        <path d={egypt} />
        {cities.map(({ name, x, y }) => (
          <circle key={name} cx={x} cy={y} r="5" />
        ))}
        <g className="ministry__pin">
          <path d="M0 0C-4 -14 -17 -20 -17 -34A17 17 0 0 1 17 -34C17 -20 4 -14 0 0Z" />
          <circle cy="-34" r="6" />
        </g>
      </svg>
      <div className="ministry__cities" role="group" aria-label="City">
        {cities.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
