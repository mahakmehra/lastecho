"use client";

import { useAppState } from "@/context/AppState";

export function ExtinctionToggle() {
  const { extinctionMode, setExtinctionMode } = useAppState();

  return (
    <div className="pointer-events-auto flex justify-center">
      <div className="flex rounded-full border border-white/10 bg-surface-container/90 p-1 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setExtinctionMode(false)}
          className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition duration-500 ${
            !extinctionMode
              ? "bg-primary-container text-primary shadow-[0_0_20px_rgba(161,208,196,0.2)]"
              : "text-on-surface-variant hover:text-on-background"
          }`}
        >
          Current biodiversity
        </button>
        <button
          type="button"
          onClick={() => setExtinctionMode(true)}
          className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest transition duration-500 ${
            extinctionMode
              ? "bg-error-container/80 text-error shadow-[0_0_16px_rgba(255,180,171,0.15)]"
              : "text-on-surface-variant hover:text-on-background"
          }`}
        >
          Extinction mode
        </button>
      </div>
    </div>
  );
}
