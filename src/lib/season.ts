export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Turns "May to July" or "November to February" into a list of month numbers (0 to 11). */
export function seasonMonths(season: string): number[] {
  if (/year|all/i.test(season)) return MONTHS.map((_, i) => i);
  const found = (season.match(/[a-z]+/gi) ?? [])
    .map((word) => MONTHS.findIndex((month) => word.length >= 3 && month.toLowerCase().startsWith(word.toLowerCase())))
    .filter((month) => month >= 0);
  const [from, to = from] = found;
  if (from === undefined) return [];
  return Array.from({ length: ((to - from + 12) % 12) + 1 }, (_, i) => (from + i) % 12);
}
