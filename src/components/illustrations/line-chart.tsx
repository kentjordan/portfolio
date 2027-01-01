import { cn } from "@/lib/utils";

interface Tick {
  /** A value on the y axis, or an index into the values on the x axis. */
  at: number;
  label: string;
}

const WIDTH = 300;
const HEIGHT = 188;
// Room for the labels: on the left, and under the chart.
const LEFT = 38;
const BOTTOM = 24;
const TOP = 8;
const RIGHT = 8;

/** A small chart of a model's real output, in place of a screenshot. */
export default function LineChart({
  title,
  description,
  values,
  xTicks,
  yTicks,
  className,
}: {
  title: string;
  /** What the chart shows, for screen readers. */
  description: string;
  /** Evenly spaced along the chart. */
  values: number[];
  xTicks: Tick[];
  /** From the bottom of the chart to the top. */
  yTicks: Tick[];
  className?: string;
}) {
  const last = values.length - 1;
  const low = yTicks[0].at;
  const high = yTicks[yTicks.length - 1].at;
  const x = (i: number) => LEFT + (i / last) * (WIDTH - LEFT - RIGHT);
  const y = (v: number) =>
    HEIGHT - BOTTOM - ((v - low) / (high - low)) * (HEIGHT - BOTTOM - TOP);

  return (
    <div
      role='img'
      aria-label={description}
      className={cn("w-full max-w-[350px]", className)}>
      <p className='mb-2 text-[14px] font-semibold leading-[1.5]'>{title}</p>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        fontSize='12.5'
        className='plot w-full fill-muted'>
        {yTicks.map(({ at, label }) => (
          <g key={at}>
            <path
              d={`M${LEFT} ${y(at).toFixed(1)}H${WIDTH - RIGHT}`}
              className='stroke-rule-soft'
            />
            <text x={LEFT - 8} y={y(at) + 4} textAnchor='end'>
              {label}
            </text>
          </g>
        ))}
        {xTicks.map(({ at, label }) => (
          <text
            key={at}
            x={x(at)}
            y={HEIGHT - 5}
            textAnchor={at === 0 ? "start" : at === last ? "end" : "middle"}>
            {label}
          </text>
        ))}
        <polyline
          points={values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
          fill='none'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          className='stroke-link'
        />
      </svg>
    </div>
  );
}
