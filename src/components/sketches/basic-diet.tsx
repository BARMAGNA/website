"use client";

import { useState } from "react";

const days = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const meals = ["breakfast", "lunch", "dinner"];
const dishes = ["empty", "bowl", "plate", "box"] as const;
const opening = [1, 2, 3, 2, 1, 3, 3, 2, 1, 1, 3, 2, 2, 0, 0, 0, 1, 0, 0, 0, 0];

/** A week of meals. Every slot steps through the dishes when pressed. */
export function BasicDietSketch() {
  const [plan, setPlan] = useState(opening);
  const planned = plan.filter(Boolean).length;

  function step(slot: number) {
    setPlan((current) =>
      current.map((dish, index) =>
        index === slot ? (dish + 1) % dishes.length : dish,
      ),
    );
  }

  return (
    <div className="diet">
      {days.map((day, dayIndex) => {
        const slots = plan.slice(dayIndex * 3, dayIndex * 3 + 3);
        return (
          <div
            key={day}
            className="diet__day"
            data-full={slots.every(Boolean) || undefined}
          >
            <span>{day}</span>
            {slots.map((dish, mealIndex) => (
              <button
                key={meals[mealIndex]}
                type="button"
                data-dish={dishes[dish]}
                aria-label={`${day} ${meals[mealIndex]}: ${dishes[dish]}`}
                onClick={() => step(dayIndex * 3 + mealIndex)}
              >
                <i />
              </button>
            ))}
          </div>
        );
      })}
      <p className="diet__count" role="status">
        <b>{planned}</b> of {plan.length} meals planned
      </p>
    </div>
  );
}
