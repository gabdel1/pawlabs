/**
 * Show a breed's size or life span the way its source gives it. Breed standards
 * often set only a limit ("up to 7 pounds", "99 pounds and up") or one figure,
 * so either end may be empty and both may be equal. Null when there is nothing.
 */
export function formatRange(min?: number | null, max?: number | null, unit = '', dash = '–'): string | null {
  if (min && max) return min === max ? `${min}${unit}` : `${min}${dash}${max}${unit}`;
  if (max) return `up to ${max}${unit}`;
  if (min) return `${min}${unit} and up`;
  return null;
}
