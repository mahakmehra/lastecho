"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAppState } from "@/context/AppState";
import {
  getCountryDataByIso,
  getInterpolatedData,
  ISO_TO_COUNTRY_NAME,
  type CountryName,
} from "@/lib/dataset";

export function LeftMapHUD() {
  const { selectedIso, setSelectedIso, year } = useAppState();
  const name = selectedIso
    ? ISO_TO_COUNTRY_NAME[selectedIso.toUpperCase()]
    : null;
  if (!name) return null;

  const data = getCountryDataByIso(selectedIso);
  const snap = getInterpolatedData(year, name as CountryName);
  if (!data) return null;

  const tempUnit = data.climate.temperature_rise.unit;
  const co2Unit = data.climate.co2_intensity.unit;

  return (
    <div className="pointer-events-auto flex flex-col gap-6 self-start">
      <header className="mb-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <motion.h1
              key={name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-headline text-4xl font-bold tracking-tighter text-on-background md:text-5xl"
            >
              {name}
            </motion.h1>
            <p className="mt-2 font-body text-sm uppercase tracking-wide text-on-surface-variant">
              {data.meta.region}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedIso(null)}
            className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-widest text-on-surface-variant transition hover:bg-white/5"
          >
            Back to map
          </button>
        </div>
      </header>

      <div className="glass-panel flex flex-col gap-6 rounded-3xl border border-white/[0.06] p-6">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Climate ({snap.year})
        </h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant">Temperature rise</span>
              <span className="font-headline font-bold text-primary">
                +{snap.temperature_rise.toFixed(2)}
                {tempUnit}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-container">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-primary-container"
                initial={false}
                animate={{
                  width: `${Math.min(100, (snap.temperature_rise / 3) * 100)}%`,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
          <div className="flex items-center justify-between border-b border-white/[0.06] py-2 text-sm">
            <span className="text-on-surface-variant">Forest cover (model)</span>
            <span className="font-medium">{snap.forest_cover.toFixed(0)}%</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/[0.06] py-2 text-sm">
            <span className="text-on-surface-variant">CO₂ intensity</span>
            <span className="font-medium">
              {snap.co2_intensity.toFixed(1)} {co2Unit}
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-white/[0.06] py-2 text-sm">
            <span className="text-on-surface-variant">Deforestation rate</span>
            <span className="font-medium">
              {snap.deforestation_rate.toFixed(0)}{" "}
              {data.climate.deforestation_rate.unit}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 text-sm">
            <span className="text-on-surface-variant">Sea level rise</span>
            <span className="font-medium">
              {snap.sea_level_rise.toFixed(1)}{" "}
              {data.climate.sea_level_rise.unit}
            </span>
          </div>
          <p className="text-xs text-on-surface-variant">
            Species outlook:{" "}
            <span className="text-primary">{snap.species_health}</span>
          </p>
        </div>
      </div>

      <div className="glass-panel rounded-2xl border border-white/[0.06] p-4">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-error">
          Hazards
        </h3>
        <ul className="mt-3 space-y-3 text-sm">
          {data.hazards.map((h) => (
            <li key={h.title}>
              <span className="font-medium text-on-background">{h.title}</span>
              <p className="text-on-surface-variant">{h.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {data.actions.ngos.map((ngo) => (
          <a
            key={ngo.link}
            href={ngo.link}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel flex flex-col items-center gap-2 rounded-2xl p-4 transition-colors hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-xl text-primary">
              volunteer_activism
            </span>
            <span className="text-center text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
              {ngo.name}
            </span>
          </a>
        ))}
        <Link
          href="/sightings"
          className="glass-panel flex flex-col items-center gap-2 rounded-2xl p-4 transition-colors hover:bg-white/10"
        >
          <span className="material-symbols-outlined text-xl text-primary">
            visibility
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
            See sightings
          </span>
        </Link>
        {data.actions.suggestions.slice(0, 2).map((s) => (
          <div
            key={s}
            className="glass-panel flex items-center justify-center rounded-2xl p-4 text-center text-[10px] font-medium leading-snug text-on-surface-variant"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
