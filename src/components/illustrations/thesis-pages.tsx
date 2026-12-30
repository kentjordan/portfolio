import type { CSSProperties } from "react";

/**
 * Three thesis pages, the front one with a highlighted line. Decorative. The
 * two behind fan out from it: `from` and `turn` are where each one starts.
 * Each is a plane of its own, so they slide past each other with the scroll.
 */
const sheet = (from: string, turn: string) =>
  ({ "--from": from, "--turn": turn }) as CSSProperties;

export default function ThesisPages({ className }: { className?: string }) {
  return (
    <svg viewBox='58 22 420 228' aria-hidden className={className}>
      <g stroke='#c9c9cf' strokeWidth='1.5'>
        <g className='plane [--depth:-6px]'>
          <path
            className='sheet'
            style={sheet("-112px", "-10deg")}
            d='M286 74l146 26-34 190-146-26z'
            fill='#e4e4e9'
          />
        </g>
        <g className='plane [--depth:4px]'>
          <path
            className='sheet'
            style={sheet("-72px", "-5deg")}
            d='M236 58l148 13-17 196-148-13z'
            fill='#eeeef2'
          />
        </g>
      </g>
      <g className='plane [--depth:15px]'>
        <path
          d='M150 46h156v240H150z'
          fill='#ffffff'
          stroke='#c9c9cf'
          strokeWidth='1.5'
        />
        <path d='M174 78h72' stroke='#1d1d1f' strokeWidth='9' />
        <path
          d='M174 106h108M174 124h108M174 142h84M174 196h108M174 214h108M174 232h60'
          stroke='#c9c9cf'
          strokeWidth='6'
        />
        <path
          className='marker'
          pathLength={1}
          d='M166 169h124'
          stroke='#ffd60a'
          strokeWidth='24'
        />
        <path d='M174 169h100' stroke='#1d1d1f' strokeWidth='6' />
      </g>
    </svg>
  );
}
