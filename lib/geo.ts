import { scaleLinear } from "d3-scale";

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number) {
  const parts = [r, g, b].map((x) => {
    const v = Math.min(255, Math.max(0, Math.round(x)));
    return v.toString(16).padStart(2, "0");
  });
  return `#${parts.join("")}`;
}

function mixWithGrey(hex: string, grey: [number, number, number], t: number) {
  const [r, g, b] = hexToRgb(hex);
  return rgbToHex(
    Math.round(r + (grey[0] - r) * t),
    Math.round(g + (grey[1] - g) * t),
    Math.round(b + (grey[2] - b) * t)
  );
}

/** Normalized year position between 1900 and 2100 */
export function yearFactor(year: number): number {
  return Math.max(0, Math.min(1, (year - 1900) / 200));
}

/** Map fill color from temperature rise (°C), low = green, high = orange/red */
const lowColor = "#2d5a4a";
const midColor = "#c4a574";
const highColor = "#b84a3d";

const tempScale = scaleLinear<string>()
  .domain([0, 1.5, 3, 5])
  .range([lowColor, lowColor, midColor, highColor])
  .clamp(true);

export function colorForTemperature(temp: number, extinctionMode: boolean): string {
  const base = tempScale(temp);
  if (!extinctionMode) return base;
  return mixWithGrey(base, [74, 74, 72], 0.62);
}

export function colorForTemperatureHover(
  temp: number,
  extinctionMode: boolean
): string {
  return colorForTemperature(Math.min(5.8, temp + 0.22), extinctionMode);
}

/** Global “life” index 0–1 for sound indicator UI */
export function globalLifeIndex(year: number): number {
  const f = yearFactor(year);
  return Math.max(0.12, 1 - 0.55 * f * f);
}

/** Synthetic “stress” °C for landing-page map tint (1900 → cool, 2100 → hot). */
export function landingStressTemperature(year: number): number {
  const f = yearFactor(year);
  return 0.35 + f * f * 4.5;
}
