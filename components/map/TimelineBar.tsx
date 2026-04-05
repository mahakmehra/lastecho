"use client";

import { useAppState } from "@/context/AppState";

export function TimelineBar({ compact }: { compact?: boolean }) {
  const { year, setYear } = useAppState();

  return (
    <div
      className={`glass-panel w-full rounded-2xl border border-white/[0.06] p-4 ${
        compact ? "" : "md:p-6"
      }`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-on-surface-variant">
            Chronological view
          </p>
          <p className="font-headline text-lg text-primary">{year} C.E.</p>
        </div>
        <div className="flex gap-3 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/70">
          <span>1900</span>
          <span>1950</span>
          <span>2000</span>
          <span>Present</span>
        </div>
      </div>
      <div className="relative pt-2">
        <div
          className="pointer-events-none absolute left-0 right-0 top-[42%] h-1 rounded-full opacity-80"
          style={{
            background:
              "linear-gradient(90deg, #2d5a4a 0%, #c4a574 45%, #b84a3d 100%)",
          }}
        />
        <input
          type="range"
          min={1900}
          max={2100}
          step={1}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent accent-primary"
          aria-label="Timeline year"
        />
      </div>
      <p className="mt-2 text-xs text-on-surface-variant/80">
        Drag to travel through time — map colors and species estimates update
        with the epoch.
      </p>
    </div>
  );
}
