import type { CountryDataset, CountryName } from "@/types/dataset";
import { COUNTRIES_DATA } from "@/data/countriesData";

export type { CountryName, CountryDataset } from "@/types/dataset";

export const TRACKED_COUNTRY_NAMES: CountryName[] = [
  "India",
  "Brazil",
  "Australia",
  "Canada",
  "Indonesia",
  "Kenya",
  "United States",
  "Norway",
  "Madagascar",
  "China",
];

/** ISO 3166-1 alpha-3 → display country name (10 tracked regions) */
export const ISO_TO_COUNTRY_NAME: Record<string, CountryName> = {
  IND: "India",
  BRA: "Brazil",
  AUS: "Australia",
  CAN: "Canada",
  IDN: "Indonesia",
  KEN: "Kenya",
  USA: "United States",
  NOR: "Norway",
  MDG: "Madagascar",
  CHN: "China",
};

export const COUNTRY_NAME_TO_ISO: Record<CountryName, string> = {
  India: "IND",
  Brazil: "BRA",
  Australia: "AUS",
  Canada: "CAN",
  Indonesia: "IDN",
  Kenya: "KEN",
  "United States": "USA",
  Norway: "NOR",
  Madagascar: "MDG",
  China: "CHN",
};

const TIMELINE_YEARS = [1900, 2000, 2025, 2050] as const;

/** Map [lat, lon] from dataset → [lon, lat] for react-simple-maps */
export function toMapCenter(latLon: [number, number]): [number, number] {
  return [latLon[1], latLon[0]];
}

export function isTrackedIso(iso: string | null | undefined): boolean {
  if (!iso) return false;
  return Boolean(ISO_TO_COUNTRY_NAME[iso.toUpperCase()]);
}

/**
 * Primary lookup by country display name (e.g. "India").
 * Returns null if not one of the 10 tracked countries.
 */
export function getCountryData(countryName: string): CountryDataset | null {
  const data = COUNTRIES_DATA[countryName as CountryName];
  return data ?? null;
}

export function getCountryDataByIso(iso: string | null | undefined): CountryDataset | null {
  if (!iso) return null;
  const name = ISO_TO_COUNTRY_NAME[iso.toUpperCase()];
  if (!name) return null;
  return getCountryData(name);
}

export type InterpolatedSnapshot = {
  year: number;
  temperature_rise: number;
  forest_cover: number;
  species_health: string;
  /** Scaled baseline climate fields for HUD */
  co2_intensity: number;
  deforestation_rate: number;
  sea_level_rise: number;
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function interpolateTimelinePoint(
  timeline: CountryDataset["timeline"],
  year: number
): { temperature_rise: number; forest_cover: number; species_health: string } {
  const y = Math.max(1900, Math.min(2100, year));
  const get = (k: string) => timeline[k];

  if (y <= TIMELINE_YEARS[0]) {
    const p = get(String(TIMELINE_YEARS[0]))!;
    return {
      temperature_rise: p.temperature_rise,
      forest_cover: p.forest_cover,
      species_health: p.species_health,
    };
  }
  for (let i = 0; i < TIMELINE_YEARS.length - 1; i++) {
    const y0 = TIMELINE_YEARS[i];
    const y1 = TIMELINE_YEARS[i + 1];
    if (y <= y1) {
      const p0 = get(String(y0))!;
      const p1 = get(String(y1))!;
      const t = (y - y0) / (y1 - y0);
      return {
        temperature_rise: lerp(p0.temperature_rise, p1.temperature_rise, t),
        forest_cover: lerp(p0.forest_cover, p1.forest_cover, t),
        species_health: t < 0.5 ? p0.species_health : p1.species_health,
      };
    }
  }
  const last = get(String(TIMELINE_YEARS[3]))!;
  return {
    temperature_rise: last.temperature_rise,
    forest_cover: last.forest_cover,
    species_health: last.species_health,
  };
}

/** Year factor 0 at 1900, 1 at 2100 — gently scales static climate metrics */
function yearStressFactor(year: number): number {
  return Math.max(0, Math.min(1, (year - 1900) / 200));
}

function buildSnapshot(name: CountryName, year: number): InterpolatedSnapshot {
  const d = COUNTRIES_DATA[name];
  const tl = interpolateTimelinePoint(d.timeline, year);
  const f = yearStressFactor(year);
  const baseCo2 = d.climate.co2_intensity.value;
  const baseDef = d.climate.deforestation_rate.value;
  const baseSea = d.climate.sea_level_rise.value;
  return {
    year,
    temperature_rise: tl.temperature_rise,
    forest_cover: tl.forest_cover,
    species_health: tl.species_health,
    co2_intensity: baseCo2 * (0.75 + 0.45 * f),
    deforestation_rate: Math.min(100, baseDef * (0.85 + 0.35 * f)),
    sea_level_rise: baseSea * (0.7 + 0.55 * f),
  };
}

/** Interpolated climate + timeline fields for one country at `year`. */
export function getInterpolatedData(
  year: number,
  countryName: CountryName
): InterpolatedSnapshot;
export function getInterpolatedData(
  year: number
): Record<CountryName, InterpolatedSnapshot>;
export function getInterpolatedData(
  year: number,
  countryName?: CountryName
): InterpolatedSnapshot | Record<CountryName, InterpolatedSnapshot> {
  if (countryName) {
    return buildSnapshot(countryName, year);
  }

  const out = {} as Record<CountryName, InterpolatedSnapshot>;
  for (const name of TRACKED_COUNTRY_NAMES) {
    out[name] = buildSnapshot(name, year);
  }
  return out;
}

/** Map coloring: temperature at year for ISO */
export function getTemperatureForIso(iso: string | undefined, year: number): number {
  const d = getCountryDataByIso(iso);
  if (!d) return 0.35;
  const name = ISO_TO_COUNTRY_NAME[iso!.toUpperCase()];
  const snap = getInterpolatedData(year, name);
  return snap.temperature_rise;
}

/** Pulsing marker: low / medium / high hazard from interpolated temperature */
export type HazardTier = "low" | "medium" | "high";

export function hazardTierFromTemperature(temp: number): HazardTier {
  if (temp < 0.95) return "low";
  if (temp < 1.55) return "medium";
  return "high";
}

export const HAZARD_COLORS: Record<HazardTier, string> = {
  low: "#5b8fd8",
  medium: "#e6c35c",
  high: "#e05858",
};

/** Interpolate animal population from historical keys */
export function populationAtYear(
  historical: Record<string, number>,
  year: number
): number {
  const years = Object.keys(historical)
    .map(Number)
    .sort((a, b) => a - b);
  const y = Math.max(1900, Math.min(2100, year));
  if (y <= years[0]) return historical[String(years[0])] ?? historical[years[0]];
  if (y >= years[years.length - 1]) {
    const lastY = years[years.length - 1];
    return historical[String(lastY)] ?? historical[lastY];
  }
  for (let i = 0; i < years.length - 1; i++) {
    if (y <= years[i + 1]) {
      const y0 = years[i];
      const y1 = years[i + 1];
      const v0 = historical[String(y0)] ?? 0;
      const v1 = historical[String(y1)] ?? 0;
      const t = (y - y0) / (y1 - y0);
      return lerp(v0, v1, t);
    }
  }
  return 0;
}
