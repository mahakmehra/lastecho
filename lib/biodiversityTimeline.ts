import { yearFactor } from "@/lib/geo";

/**
 * Model endangered / extinct counts vs timeline year (slider-driven, demo math).
 */
export function getTimelineBiodiversityDisplay(
  endangered: number,
  extinct: number,
  year: number
) {
  const f = yearFactor(year);
  return {
    endangered: Math.max(
      0,
      Math.round(endangered * (0.78 + 0.32 * f + 0.15 * f * f))
    ),
    extinct: Math.max(0, Math.round(extinct * (0.65 + 0.5 * f + 0.35 * f * f))),
  };
}

/** Regional biomass / recovery shift with timeline (model). */
export function getTimelineGlobalMetrics(
  biomass: number,
  recoverySpecies: number,
  year: number
) {
  const f = yearFactor(year);
  return {
    biomass: Math.max(0, biomass * (1 - 0.07 * f)),
    recoverySpecies: Math.max(
      0,
      Math.round(recoverySpecies * (1 - 0.11 * f))
    ),
  };
}
