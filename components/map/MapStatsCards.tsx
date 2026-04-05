"use client";

import { useAppState } from "@/context/AppState";
import { globalLifeIndex } from "@/lib/geo";
import {
  getCountryDataByIso,
  getInterpolatedData,
  ISO_TO_COUNTRY_NAME,
  type CountryName,
} from "@/lib/dataset";
import { getTimelineGlobalMetrics } from "@/lib/biodiversityTimeline";

export function MapStatsCards() {
  const { year, selectedIso } = useAppState();
  const life = globalLifeIndex(year);

  const name = selectedIso
    ? ISO_TO_COUNTRY_NAME[selectedIso.toUpperCase()]
    : null;
  const data = name ? getCountryDataByIso(selectedIso) : null;
  const snap = name && data ? getInterpolatedData(year, name as CountryName) : null;

  if (!data || !snap) {
    return (
      <div className="pointer-events-auto flex flex-col gap-3">
        <div className="glass-panel rounded-2xl border border-white/[0.06] p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
            Echo scope
          </p>
          <p className="mt-2 text-sm leading-relaxed text-on-background/85">
            Select one of the ten highlighted countries on the map to load climate
            metrics, hazards, and species detail.
          </p>
        </div>
        <div className="glass-panel rounded-2xl border border-white/[0.06] p-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
            Global pulse (model)
          </p>
          <p className="mt-2 font-headline text-2xl font-bold text-on-background">
            {(94 * life).toFixed(1)}%
          </p>
          <p className="mt-1 text-xs text-on-surface-variant">
            Planetary life index scales with timeline year.
          </p>
        </div>
      </div>
    );
  }

  const gm = data.global_metrics;
  const gmT = getTimelineGlobalMetrics(
    gm.biomass,
    gm.recovery_species,
    year
  );

  return (
    <div className="pointer-events-auto flex flex-col gap-3">
      <div className="glass-panel rounded-2xl border border-white/[0.06] p-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
          Regional metrics — {name} · {year}
        </p>
        <p className="mt-2 font-headline text-2xl font-bold text-on-background transition-all duration-300">
          Biomass index {gmT.biomass.toFixed(1)}%
        </p>
        <p className="mt-1 text-xs text-on-surface-variant">
          Recovery species (est.): {gmT.recoverySpecies.toLocaleString()}
        </p>
        <p className="mt-2 text-xs text-primary">
          Echo signals: {gm.signal_status}
        </p>
      </div>
      <div className="glass-panel rounded-2xl border border-white/[0.06] p-4">
        <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
          <span className="material-symbols-outlined text-sm text-error">
            warning
          </span>
          Active hazards
        </p>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-on-background/85">
          {data.hazards.map((h) => (
            <li key={h.title}>
              <span className="text-primary">{h.title}:</span> {h.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
