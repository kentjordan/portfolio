"use client";
import { useState } from "react";
import DemoPanel from "./demo-panel";

const MAX = 100;

/** Each step of the search: the range still in play, and the middle it checks. */
function search(target: number) {
  const steps: Array<{ low: number; high: number; middle: number }> = [];
  let low = 1;
  let high = MAX;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    steps.push({ low, high, middle });
    if (middle === target) break;
    if (middle < target) low = middle + 1;
    else high = middle - 1;
  }
  return steps;
}

/** Pick a number and see the range halve until it's found. */
export default function BinarySearch() {
  const [target, setTarget] = useState(73);
  const steps = search(target);

  return (
    <DemoPanel>
      {/* Tall enough for the longest search, seven steps, so nothing jumps. */}
      <div className='flex min-h-[294px] flex-col gap-3.5'>
        {steps.map(({ low, high, middle }) => {
          const found = middle === target;
          return (
            <div
              key={middle}
              className='grid h-[30px] grid-cols-[minmax(0,1fr)_36px] items-center gap-4'>
              <div className='relative h-[22px] rounded-full bg-night-button'>
                <div
                  className={`absolute inset-y-0 min-w-[22px] rounded-full ${found ? "bg-paper" : "bg-[#0a6fd6]"}`}
                  style={{
                    left: `${((low - 1) / MAX) * 100}%`,
                    width: `${((high - low + 1) / MAX) * 100}%`,
                  }}
                />
              </div>
              <span
                className={`text-right font-semibold tabular-nums ${found ? "text-paper" : "text-night-text"}`}>
                {middle}
              </span>
            </div>
          );
        })}
      </div>
      <div className='mt-1'>
        <label htmlFor='find' className='font-medium tabular-nums'>
          Searching 1 to {MAX}. Found {target} in {steps.length}{" "}
          {steps.length === 1 ? "step" : "steps"}.
        </label>
        <input
          id='find'
          type='range'
          min={1}
          max={MAX}
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          className='block h-11 w-full cursor-pointer accent-[#0a84ff]'
        />
      </div>
    </DemoPanel>
  );
}
