/** Best-effort parse for "lat, lon" pairs in free text */
export function parseCoords(text: string): [number, number] | null {
  const m = text.trim().match(/(-?\d{1,3}\.?\d*)\s*,\s*(-?\d{1,3}\.?\d*)/);
  if (!m) return null;
  const a = parseFloat(m[1]);
  const b = parseFloat(m[2]);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  if (Math.abs(a) > 90 || Math.abs(b) > 180) return null;
  return [b, a];
}
