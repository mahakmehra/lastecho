"use client";

import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { useEffect, useState } from "react";
import { useAppState } from "@/context/AppState";
import {
  colorForTemperature,
  colorForTemperatureHover,
} from "@/lib/geo";
import {
  COUNTRY_NAME_TO_ISO,
  getCountryData,
  getCountryDataByIso,
  getInterpolatedData,
  getTemperatureForIso,
  HAZARD_COLORS,
  hazardTierFromTemperature,
  isTrackedIso,
  toMapCenter,
  TRACKED_COUNTRY_NAMES,
} from "@/lib/dataset";
import { loadSightings, type Sighting } from "@/lib/sightingsStorage";
import { parseCoords } from "@/lib/parseCoords";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const NEUTRAL_FILL = "#1a1f1d";
const NEUTRAL_STROKE = "rgba(100,110,105,0.25)";

function isoFromGeo(properties: Record<string, unknown>): string {
  const raw = (properties.ISO_A3 ??
    properties.iso_a3 ??
    properties.ISO_A2 ??
    properties.ADM0_A3) as string | undefined;
  if (raw && raw !== "-99" && raw.length >= 3) {
    return raw.slice(0, 3).toUpperCase();
  }
  if (raw && raw !== "-99" && raw.length === 2) {
    return raw.toUpperCase();
  }
  return "";
}

const WORLD_CENTER: [number, number] = [0, 12];
const FOCUS_ZOOM = 2.85;
const WORLD_ZOOM = 1;

export default function WorldMap() {
  const {
    year,
    extinctionMode,
    selectedIso,
    setSelectedIso,
    setHoveredIso,
  } = useAppState();
  const [zoom, setZoom] = useState(WORLD_ZOOM);
  const [center, setCenter] = useState<[number, number]>(WORLD_CENTER);
  const [sightings, setSightings] = useState<Sighting[]>([]);

  useEffect(() => {
    const sync = () => setSightings(loadSightings());
    sync();
    window.addEventListener("last-echo-sightings", sync);
    return () => window.removeEventListener("last-echo-sightings", sync);
  }, []);

  useEffect(() => {
    if (selectedIso && isTrackedIso(selectedIso)) {
      const d = getCountryDataByIso(selectedIso);
      if (d) {
        setCenter(toMapCenter(d.meta.coordinates));
        setZoom(FOCUS_ZOOM);
        return;
      }
    }
    setCenter(WORLD_CENTER);
    setZoom(WORLD_ZOOM);
  }, [selectedIso]);

  return (
    <div className="relative h-full w-full min-h-[420px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0e1210]">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 148,
          center: [0, 12],
        }}
        width={980}
        height={520}
        className="h-full w-full [&_svg]:max-h-[70vh] [&_svg]:block [&_svg]:w-full"
      >
        <ZoomableGroup
          zoom={zoom}
          center={center}
          minZoom={0.65}
          maxZoom={5}
          onMoveEnd={(pos) => {
            if (pos?.zoom != null) setZoom(pos.zoom);
            if (pos?.coordinates)
              setCenter(pos.coordinates as [number, number]);
          }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const iso = isoFromGeo(geo.properties as Record<string, unknown>);
                const tracked = isTrackedIso(iso);
                const temp = tracked
                  ? getTemperatureForIso(iso, year)
                  : 0.35;
                const fill = tracked
                  ? colorForTemperature(temp, extinctionMode)
                  : extinctionMode
                    ? "#2a2c2b"
                    : NEUTRAL_FILL;
                const hoverFill = tracked
                  ? colorForTemperatureHover(temp, extinctionMode)
                  : "#252b28";
                const isSelected = iso && iso === selectedIso;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onMouseEnter={() => iso && setHoveredIso(iso)}
                    onMouseLeave={() => setHoveredIso(null)}
                    onClick={() => {
                      if (tracked && iso) setSelectedIso(iso);
                    }}
                    style={{
                      default: {
                        fill,
                        outline: "none",
                        stroke: tracked
                          ? extinctionMode
                            ? "rgba(72,72,70,0.45)"
                            : "rgba(161,208,196,0.12)"
                          : NEUTRAL_STROKE,
                        strokeWidth: isSelected ? 1.15 : 0.35,
                        transition:
                          "fill 0.5s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.4s ease",
                        cursor: tracked ? "pointer" : "default",
                      },
                      hover: {
                        fill: hoverFill,
                        outline: "none",
                        stroke: tracked
                          ? "rgba(161,208,196,0.55)"
                          : NEUTRAL_STROKE,
                        strokeWidth: tracked ? 1 : 0.35,
                        filter: tracked
                          ? "drop-shadow(0 0 10px rgba(161,208,196,0.35))"
                          : "none",
                      },
                      pressed: {
                        fill: hoverFill,
                        outline: "none",
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>

          {TRACKED_COUNTRY_NAMES.map((name) => {
            const d = getCountryData(name);
            if (!d) return null;
            const snap = getInterpolatedData(year, name);
            const tier = hazardTierFromTemperature(snap.temperature_rise);
            const color = HAZARD_COLORS[tier];
            const [lon, lat] = toMapCenter(d.meta.coordinates);
            const iso = COUNTRY_NAME_TO_ISO[name];
            return (
              <Marker key={name} coordinates={[lon, lat]}>
                <g
                  role="button"
                  tabIndex={0}
                  className="cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIso(iso);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIso(iso);
                    }
                  }}
                >
                  <circle
                    r={7}
                    fill={color}
                    stroke="rgba(0,0,0,0.45)"
                    strokeWidth={1}
                    style={{
                      filter:
                        "drop-shadow(0 0 3px rgba(255,255,255,0.35))",
                    }}
                  />
                  <title>
                    {name} — hazard: {tier} ({snap.temperature_rise.toFixed(2)}°C)
                  </title>
                </g>
              </Marker>
            );
          })}

          {sightings.map((s) => {
            const coords = parseCoords(s.location);
            if (!coords) return null;
            return (
              <Marker key={s.id} coordinates={coords}>
                <g className="cursor-pointer">
                  <circle
                    r={5}
                    fill="#a1d0c4"
                    stroke="rgba(0,0,0,0.35)"
                    strokeWidth={0.75}
                  />
                  <title>
                    {s.species} — {s.year}
                  </title>
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/25" />

      <div className="pointer-events-auto absolute bottom-4 left-4 flex max-w-[95%] flex-wrap items-center gap-2 rounded-full border border-white/10 bg-[#0B1F1A]/85 px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant backdrop-blur-md">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#5b8fd8]" />
          Lower hazard
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#e6c35c]" />
          Moderate
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#e05858]" />
          Elevated
        </span>
        <span className="mx-1 h-4 w-px bg-white/15" />
        <span className="text-[9px] font-normal normal-case text-on-surface-variant/80">
          Dots pulse by risk · Only highlighted states open detail
        </span>
        <span className="mx-1 h-4 w-px bg-white/15" />
        <button
          type="button"
          className="rounded-full border border-white/15 px-2 py-1 text-on-background hover:bg-white/5"
          onClick={() => setZoom((z) => Math.min(5, z * 1.2))}
          aria-label="Zoom in"
        >
          +
        </button>
        <button
          type="button"
          className="rounded-full border border-white/15 px-2 py-1 text-on-background hover:bg-white/5"
          onClick={() => setZoom((z) => Math.max(0.65, z / 1.2))}
          aria-label="Zoom out"
        >
          −
        </button>
      </div>
    </div>
  );
}
