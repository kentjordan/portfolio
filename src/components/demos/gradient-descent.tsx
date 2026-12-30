"use client";
import { useEffect, useRef, useState } from "react";
import DemoPanel from "./demo-panel";

const POINTS = [
  [0.5, 1.6], [1.2, 2.9], [1.9, 2.1], [2.6, 3.9], [3.4, 3.2], [4.1, 4.9],
  [4.9, 4.3], [5.6, 6.1], [6.3, 5.2], [7, 6.9], [7.8, 6.4], [8.5, 8.3],
  [9.3, 7.7],
];

/** A line, y = w * normalize(x) + b, and how many steps it took to get there. */
interface Fit {
  w: number;
  b: number;
  step: number;
}

const START: Fit = { w: -2.6, b: 7.4, step: 0 };
const TOTAL_STEPS = 48;
const LEARNING_RATE = 0.16;

const normalize = (x: number) => (x - 5) / 2.8;
const predict = ({ w, b }: Fit, x: number) => w * normalize(x) + b;

/** One step of gradient descent on the squared error. */
function descend(fit: Fit): Fit {
  let gradW = 0;
  let gradB = 0;
  for (const [x, y] of POINTS) {
    const error = predict(fit, x) - y;
    gradW += error * normalize(x);
    gradB += error;
  }
  return {
    w: fit.w - (LEARNING_RATE * gradW) / POINTS.length,
    b: fit.b - (LEARNING_RATE * gradB) / POINTS.length,
    step: fit.step + 1,
  };
}

let trained = START;
while (trained.step < TOTAL_STEPS) trained = descend(trained);
const TRAINED = trained;

// Data coordinates to positions in the 640 by 330 drawing.
const px = (x: number) => 10 + x * 62;
const py = (y: number) => 320 - y * 35;

const buttonClass = "btn min-h-11 px-5";

/** A line learning to fit the points, one step at a time. Starts trained. */
export default function GradientDescent() {
  const [fit, setFit] = useState(TRAINED);
  const timer = useRef<ReturnType<typeof setInterval>>();

  const stop = () => clearInterval(timer.current);

  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => {
    if (fit.step >= TOTAL_STEPS) clearInterval(timer.current);
  }, [fit.step]);

  const run = () => {
    stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFit(TRAINED);
      return;
    }
    setFit(START);
    timer.current = setInterval(
      () => setFit((f) => (f.step >= TOTAL_STEPS ? f : descend(f))),
      60,
    );
  };

  const stepOnce = () => {
    stop();
    setFit((f) => (f.step >= TOTAL_STEPS ? START : descend(f)));
  };

  const averageError =
    POINTS.reduce((sum, [x, y]) => sum + Math.abs(predict(fit, x) - y), 0) /
    POINTS.length;

  return (
    <DemoPanel>
      <svg
        viewBox='0 0 640 330'
        role='img'
        aria-label='Scatter plot with a line moving to fit the points'
        fill='none'
        className='w-full overflow-hidden'>
        <path d='M10 320H630M10 215H630M10 110H630' stroke='#38383a' />
        <path
          d={POINTS.map(
            ([x, y]) =>
              `M${px(x)} ${py(y)}V${py(predict(fit, x)).toFixed(1)}`,
          ).join("")}
          stroke='#7d7d84'
          strokeWidth='1.6'
        />
        <path
          d={`M${px(0)} ${py(predict(fit, 0)).toFixed(1)}L${px(10)} ${py(predict(fit, 10)).toFixed(1)}`}
          stroke='#f5f5f7'
          strokeWidth='3.6'
          strokeLinecap='round'
        />
        <path
          d={POINTS.map(([x, y]) => `M${px(x)} ${py(y)}h.01`).join("")}
          stroke='#3f9eff'
          strokeWidth='12'
          strokeLinecap='round'
        />
      </svg>
      <div className='flex flex-wrap items-center justify-between gap-4'>
        <p className='font-medium tabular-nums'>
          Step {fit.step}, average error {averageError.toFixed(2)}
        </p>
        <div className='flex gap-2.5'>
          <button
            type='button'
            onClick={stepOnce}
            className={`${buttonClass} bg-[#3a3a3c]`}>
            Step
          </button>
          <button
            type='button'
            onClick={run}
            className={`${buttonClass} bg-action text-white`}>
            Run again
          </button>
        </div>
      </div>
    </DemoPanel>
  );
}
