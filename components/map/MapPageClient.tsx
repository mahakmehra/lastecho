"use client";

import dynamic from "next/dynamic";
import { useAppState } from "@/context/AppState";
import { isTrackedIso } from "@/lib/dataset";
import { LeftMapHUD } from "@/components/map/LeftMapHUD";
import { RightSpeciesPanel } from "@/components/map/RightSpeciesPanel";
import { TimelineBar } from "@/components/map/TimelineBar";
import { ExtinctionToggle } from "@/components/map/ExtinctionToggle";
import { MapStatsCards } from "@/components/map/MapStatsCards";
import { SoundIndicator } from "@/components/map/SoundIndicator";

const WorldMap = dynamic(() => import("@/components/map/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[min(60vh,560px)] w-full items-center justify-center rounded-3xl border border-white/10 bg-[#0e1210] text-on-surface-variant">
      Loading map…
    </div>
  ),
});

export function MapPageClient() {
  const { extinctionMode, selectedIso } = useAppState();
  const detailOpen =
    Boolean(selectedIso) && isTrackedIso(selectedIso);

  return (
    <main
      className={`relative ml-20 flex min-h-screen flex-col overflow-x-hidden overflow-y-auto pt-20 transition-[filter] duration-500 ${
        extinctionMode ? "brightness-[0.88] grayscale-[0.38]" : ""
      }`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-background" />
      <div
        className={`relative z-10 grid flex-1 gap-6 px-4 pb-8 pt-4 lg:gap-8 lg:px-10 ${
          detailOpen
            ? "grid-cols-1 lg:grid-cols-12"
            : "grid-cols-1"
        }`}
      >
        {detailOpen && (
          <div className="pointer-events-auto hidden lg:col-span-3 lg:block">
            <LeftMapHUD />
          </div>
        )}
        <div
          className={`pointer-events-none flex min-h-0 flex-col gap-4 ${
            detailOpen ? "lg:col-span-6" : "lg:col-span-12"
          }`}
        >
          <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-3">
            <ExtinctionToggle />
            <SoundIndicator />
          </div>
          <div className="pointer-events-auto min-h-[min(58vh,560px)] flex-1">
            <WorldMap />
          </div>
          {detailOpen && (
            <div className="pointer-events-auto lg:hidden">
              <LeftMapHUD />
            </div>
          )}
          <div className="pointer-events-auto">
            <TimelineBar />
          </div>
        </div>
        {detailOpen && (
          <aside className="pointer-events-auto hidden max-h-[calc(100vh-5.5rem)] min-h-0 flex-col gap-4 overflow-y-auto overflow-x-hidden overscroll-y-contain pr-1 [scrollbar-gutter:stable] lg:col-span-3 lg:flex">
            <div className="shrink-0">
              <MapStatsCards />
            </div>
            <div className="min-h-0 w-full shrink-0">
              <RightSpeciesPanel />
            </div>
          </aside>
        )}
      </div>
      {detailOpen && (
        <section className="pointer-events-auto flex flex-col gap-6 px-4 pb-16 pt-2 lg:hidden">
          <MapStatsCards />
          <RightSpeciesPanel />
        </section>
      )}
    </main>
  );
}
