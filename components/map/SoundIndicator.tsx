"use client";

import { useAppState } from "@/context/AppState";
import { globalLifeIndex } from "@/lib/geo";

export function SoundIndicator() {
  const { year, soundMuted } = useAppState();
  const life = globalLifeIndex(year);
  const bars = 5;

  return (
    <div
      className="flex items-end gap-1 rounded-full border border-white/10 bg-[#0B1F1A]/50 px-3 py-2 backdrop-blur-md"
      title="Echo intensity — falls as planetary stress rises"
    >
      {Array.from({ length: bars }).map((_, i) => {
        const h = 6 + i * 4;
        const threshold = (i + 1) / bars;
        const active = life >= threshold - 0.01;
        return (
          <div
            key={i}
            className="w-1 rounded-sm bg-primary transition-all duration-500"
            style={{
              height: h,
              opacity: soundMuted ? 0.15 : active ? 0.2 + life * 0.65 : 0.12,
              transform: soundMuted ? "scaleY(0.35)" : `scaleY(${0.5 + life * 0.5})`,
            }}
          />
        );
      })}
    </div>
  );
}
