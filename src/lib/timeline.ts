import type { TimelineEntry } from "@/models/timeline";

const months = [
  "January", "February", "March", "April", "May", "June", "July", "August",
  "September", "October", "November", "December",
];

/** A month as a number, counted from year 0, so months can be compared. */
const toMonth = (year: number, month: number) => year * 12 + month;
/** Where a year goes when its month isn't known: the middle. */
const midYear = 6;

/**
 * The first and last month of a date like "January to May 2024" or "2017 to
 * 2020". The last one is Infinity for "… to present".
 */
export function parseWhen(when: string): { first: number; last: number } {
  const match = when.match(
    /^(?:([A-Z][a-z]+) ?)?(\d{4})?(?: to (?:(present)|(?:([A-Z][a-z]+) )?(\d{4})))?$/,
  );
  const fail = () => new Error(`The timeline can't read the date "${when}".`);
  if (!match) throw fail();
  const [, startMonth, startYear, present, endMonth, endYear] = match;

  const monthOf = (name: string | undefined) => {
    if (!name) return midYear;
    const month = months.indexOf(name);
    if (month < 0) throw fail();
    return month;
  };
  // "January to May 2024" has its year at the end only.
  const year = startYear ?? endYear;
  if (!year) throw fail();

  const first = toMonth(Number(year), monthOf(startMonth));
  const last = present
    ? Infinity
    : endYear
      ? toMonth(Number(endYear), monthOf(endMonth))
      : first;
  if (last < first) throw fail();
  return { first, last };
}

/** A month's length on the road, and the room that each start in it adds. */
const monthLength = 16;
const startLength = 150;
/** Something that took a month or less. */
const dashLength = 70;
/** From the end of the last month to now. */
const tailLength = 220;

export interface PlacedEntry extends TimelineEntry {
  /** Where its line starts and ends, in pixels from January of the first year. */
  from: number;
  to: number;
  /** 0 is the middle of the road, less is left of it and more is right. */
  lane: number;
  /** The side its label stands on. */
  side: -1 | 1;
}

/**
 * Puts entries on a road that runs from the first year to now. A month is longer
 * when more things start in it, so their labels never collide, and things that
 * happened at the same time still run side by side, each in its own lane.
 */
export function placeTimeline(entries: TimelineEntry[]) {
  const dated = entries
    .map((entry) => ({ entry, ...parseWhen(entry.when) }))
    // Of those that start together, the longest goes first, nearest the middle.
    .sort((a, b) => a.first - b.first || (a.last === b.last ? 0 : b.last - a.last));

  const firstYear = Math.floor(dated[0].first / 12);
  const lastMonth = Math.max(
    ...dated.map(({ first, last }) => (last === Infinity ? first : last)),
  );

  // Where each month starts.
  const starts = new Map<number, number>();
  let length = 0;
  for (let month = firstYear * 12; month <= lastMonth + 1; month++) {
    starts.set(month, length);
    const starting = dated.filter(({ first }) => first === month).length;
    length += monthLength + starting * startLength;
  }
  length = starts.get(lastMonth + 1)! + tailLength;

  // The last month that each lane is taken.
  const taken = new Map<number, number>();
  const placed = dated.map(({ entry, first, last }, i): PlacedEntry => {
    const side = i % 2 ? -1 : 1;
    // The free lane nearest the middle, on the label's side if there are two.
    let lane = 0;
    for (let n = 0; ; n++) {
      const free = [side * n, -side * n].find(
        (one) => (taken.get(one) ?? -Infinity) < first,
      );
      if (free === undefined) continue;
      lane = free || 0; // never -0
      break;
    }
    taken.set(lane, last);

    const before = dated.slice(0, i).filter((other) => other.first === first).length;
    const from = starts.get(first)! + monthLength / 2 + before * startLength;
    const to =
      last === Infinity
        ? length
        : last === first
          ? from + dashLength
          : starts.get(last + 1)! - monthLength / 2;
    return { ...entry, from, to, lane, side };
  });

  const years = [];
  for (let year = firstYear; year * 12 <= lastMonth; year++)
    years.push({ year, at: starts.get(year * 12)! });

  return {
    entries: placed,
    years,
    length,
    /** How many lanes there are on either side of the middle one. */
    reach: Math.max(...placed.map(({ lane }) => Math.abs(lane))),
  };
}
