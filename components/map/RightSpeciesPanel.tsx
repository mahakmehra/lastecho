"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useAppState } from "@/context/AppState";
import { SubscribeModal } from "@/components/SubscribeModal";
import {
  getCountryDataByIso,
  getInterpolatedData,
  ISO_TO_COUNTRY_NAME,
  populationAtYear,
  type CountryName,
} from "@/lib/dataset";
import { effectiveAnimalStatus } from "@/lib/animalDisplay";
import { getTimelineBiodiversityDisplay } from "@/lib/biodiversityTimeline";

export function RightSpeciesPanel() {
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const { selectedIso, year, extinctionMode } = useAppState();

  const toggleSound = useCallback(
    (animalId: string, src: string) => {
      let a = audioRef.current;
      if (!a) {
        a = new Audio();
        audioRef.current = a;
      }
      if (playingId === animalId) {
        a.pause();
        a.currentTime = 0;
        setPlayingId(null);
        return;
      }
      a.pause();
      a.src = src;
      const stop = () => setPlayingId(null);
      a.onended = stop;
      a.onerror = stop;
      void a
        .play()
        .then(() => setPlayingId(animalId))
        .catch(stop);
    },
    [playingId]
  );

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);
  const name = selectedIso
    ? ISO_TO_COUNTRY_NAME[selectedIso.toUpperCase()]
    : null;
  if (!name) return null;

  const data = getCountryDataByIso(selectedIso);
  if (!data) return null;

  const snap = getInterpolatedData(year, name as CountryName);
  const { endangered: endN, extinct: exN } = getTimelineBiodiversityDisplay(
    data.biodiversity.endangered,
    data.biodiversity.extinct,
    year
  );
  const primaryAnimal = data.animals[0];
  const pop = primaryAnimal
    ? populationAtYear(primaryAnimal.population.historical, year)
    : 0;
  const histKeys = Object.keys(primaryAnimal?.population.historical ?? {})
    .map(Number)
    .sort((a, b) => a - b);
  const baseline =
    primaryAnimal && histKeys.length
      ? primaryAnimal.population.historical[String(histKeys[0])] ?? 1
      : 1;
  const pctSinceStart = Math.round(((pop - baseline) / baseline) * 100);

  return (
    <>
    <motion.div
      key={name + year}
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto w-full space-y-5"
    >
      <div className="glass-panel rounded-2xl border border-white/[0.06] p-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Biodiversity
        </h2>
        <p className="mt-1 text-xs text-on-surface-variant">
          Trend: {data.biodiversity.trend} · Forest{" "}
          {snap.forest_cover.toFixed(0)}% · Year {year}
        </p>
        <div className="mt-3 flex justify-between gap-4 text-sm">
          <div>
            <p className="text-on-surface-variant">Endangered (est.)</p>
            <p className="font-headline text-2xl font-bold transition-all duration-300">
              {endN.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-on-surface-variant">Extinct (reg.)</p>
            <p className="font-headline text-2xl font-bold text-error transition-all duration-300">
              {exN.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {data.animals.map((animal) => {
        const eff = effectiveAnimalStatus(animal, year, extinctionMode);
        const p = populationAtYear(animal.population.historical, year);
        const grey =
          extinctionMode && (eff === "extinct" || animal.extinction.is_extinct);
        const showImage =
          animal.image.startsWith("/") || animal.image.startsWith("http");

        return (
          <div
            key={animal.id}
            className="glass-panel flex flex-col overflow-hidden rounded-[2rem] border border-white/[0.06]"
          >
            {showImage ? (
              <div className="relative h-44 shrink-0 md:h-48">
                <Image
                  src={animal.image}
                  alt={animal.name}
                  fill
                  className={`object-cover transition duration-500 ${
                    grey ? "grayscale brightness-[0.45]" : ""
                  }`}
                  sizes="(max-width: 768px) 100vw, 380px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-headline text-2xl font-bold">{animal.name}</h3>
                  <p className="text-xs italic text-on-surface-variant opacity-90">
                    {animal.scientific_name}
                  </p>
                  <p className="text-[10px] text-primary/90">
                    {animal.indigenous_name}
                  </p>
                </div>
              </div>
            ) : (
              <div className="shrink-0 bg-gradient-to-br from-primary-container to-background p-6">
                <h3 className="font-headline text-2xl font-bold">{animal.name}</h3>
                <p className="text-xs italic text-on-surface-variant">
                  {animal.scientific_name}
                </p>
              </div>
            )}
            <div className="flex flex-col gap-4 p-6">
              <p className="text-sm leading-relaxed text-on-background/85">
                {animal.climate_link}
              </p>
              <p className="text-xs text-on-surface-variant">
                Causes: {animal.causes.join(", ")}
              </p>
              <div
                className={`rounded-2xl bg-surface-container/80 p-3 ${
                  grey ? "opacity-45 grayscale" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-primary">Population</span>
                  <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
                    {eff.replace(/_/g, " ")}
                  </span>
                </div>
                <p className="mt-1 text-xs text-on-surface-variant">
                  Est. {Math.round(p).toLocaleString()} in {year} · Habitat loss{" "}
                  {animal.habitat_loss}%
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => toggleSound(animal.id, animal.audio.call)}
                  className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-surface-container-high py-3 transition-all hover:bg-surface-container-highest"
                >
                  <span className="material-symbols-outlined text-primary transition-transform group-hover:scale-110">
                    {playingId === animal.id ? "pause" : "volume_up"}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest">
                    {playingId === animal.id ? "Pause" : "Play sound"}
                  </span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setSubscribeOpen(true)}
                className="w-full rounded-full bg-primary py-4 text-xs font-bold uppercase tracking-[0.2em] text-on-primary shadow-[0_4px_20px_rgba(161,208,196,0.3)] transition hover:brightness-110"
              >
                Adopt / Support
              </button>
            </div>
          </div>
        );
      })}

      <div className="glass-panel rounded-[2rem] border border-white/[0.06] p-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-on-surface-variant">
          Population trend (flagship)
        </h4>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-headline text-3xl font-bold">
            {primaryAnimal ? Math.round(pop).toLocaleString() : "—"}
          </span>
          <span className="text-sm font-medium text-error">
            {pctSinceStart}% vs {histKeys[0]} baseline
          </span>
        </div>
      </div>
    </motion.div>
    <SubscribeModal
      open={subscribeOpen}
      onClose={() => setSubscribeOpen(false)}
      source="adopt_support"
    />
    </>
  );
}
