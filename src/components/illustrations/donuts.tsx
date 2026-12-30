import type { CSSProperties } from "react";

// Position of each donut's box, its icing, and its sprinkles.
const donuts = [
  { x: 18, y: 20, icing: "#f28bb0", sprinkle: "#ffffff", d: "M111 77L113 85M106 96L108 104M85 120L79 125M65 113L70 120M52 95L58 100M51 62L45 67M67 52L72 59M94 45L87 49M109 65L106 72" },
  { x: 167, y: 20, icing: "#5a3220", sprinkle: "#f7d9a4", d: "M263 84L269 89M258 102L250 104M230 116L234 123M212 110L205 113M196 87L198 95M196 69L203 73M205 52L213 53M228 44L233 51M256 59L260 66" },
  { x: 316, y: 20, icing: "#fff4e2", sprinkle: "#f28bb0", d: "M410 86L412 94M408 101L413 107M387 118L391 124M355 117L363 119M355 97L350 103M349 68L353 75M355 56L363 57M394 45L386 46M409 61L417 61" },
  { x: 18, y: 170, icing: "#fff4e2", sprinkle: "#5a3220", d: "M122 223L121 231M107 259L99 262M89 269L84 275M64 258L70 263M47 241L39 243M50 221L43 226M65 195L64 203M88 195L93 201M113 213L121 214" },
  { x: 167, y: 170, icing: "#f28bb0", sprinkle: "#5a3220", d: "M273 238L269 245M262 252L269 255M227 270L234 272M218 264L216 272M189 241L195 246M187 228L195 228M223 203L217 208M243 192L242 200M260 214L256 221" },
  { x: 316, y: 170, icing: "#e9b45c", sprinkle: "#5a3220", d: "M423 229L417 234M403 256L411 257M393 264L393 272M354 261L361 264M345 245L345 253M345 226L338 230M356 203L359 210M386 200L392 205M407 207L415 209" },
];

/** Six donuts, boxed and numbered the way the counting model marks them. */
export default function Donuts({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 6 462 306'
      role='img'
      aria-label='Drawing of six donuts, each one boxed and numbered'
      className={className}>
      {donuts.map(({ x, y, icing, sprinkle, d }, i) => {
        const cx = x + 64;
        const cy = y + 64;
        return (
          <g key={i} style={{ "--i": i } as CSSProperties}>
            <circle cx={cx + 5} cy={cy + 9} r='55' fill='#d9b48a' />
            <circle cx={cx} cy={cy} r='55' fill='#c98540' />
            <circle cx={cx} cy={cy} r='48' fill={icing} />
            <path
              d={d}
              stroke={sprinkle}
              strokeWidth='3.6'
              strokeLinecap='round'
            />
            <circle cx={cx} cy={cy} r='20' fill='#c98540' />
            <circle cx={cx} cy={cy + 2} r='15' fill='#f0d3ad' />
            <rect
              className='box'
              pathLength={1}
              x={x}
              y={y}
              width='128'
              height='128'
              fill='none'
              stroke='#0062ce'
              strokeWidth='3'
            />
            <g className='tag'>
              <rect
                x={x - 1.5}
                y={y - 1.5}
                width='30'
                height='24'
                fill='#0062ce'
              />
              <text
                x={x + 13.5}
                y={y + 16}
                textAnchor='middle'
                fontSize='16'
                fontWeight='600'
                fill='#ffffff'>
                {i + 1}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
