"use client";

import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { useAppState } from "@/context/AppState";
import { colorForTemperature, landingStressTemperature } from "@/lib/geo";

const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

/**
 * Full-bleed blurred world map; fill shifts green → yellow → red with timeline year.
 */
export function LandingMapBackdrop() {
  const { year } = useAppState();
  const temp = landingStressTemperature(year);
  const fill = colorForTemperature(temp, false);
  const stroke = "rgba(161,208,196,0.12)";

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0 scale-[1.08] blur-[3px] transition-[filter] duration-500 md:blur-[6px]"
        style={{
          filter: "saturate(1.05)",
        }}
      >
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ scale: 165, center: [0, 15] }}
          width={1200}
          height={720}
          className="h-full w-full [&_svg]:h-full [&_svg]:min-h-[100%] [&_svg]:w-full [&_svg]:object-cover"
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: {
                      fill,
                      outline: "none",
                      stroke,
                      strokeWidth: 0.35,
                      transition:
                        "fill 0.6s cubic-bezier(0.22, 1, 0.36, 1), stroke 0.4s ease",
                    },
                    hover: {
                      fill,
                      outline: "none",
                      stroke,
                    },
                    pressed: {
                      fill,
                      outline: "none",
                    },
                  }}
                />
              ))
            }
          </Geographies>
        </ComposableMap>
      </div>
      {/* Readability + cinematic blend */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/75 to-background transition-opacity duration-500"
        aria-hidden
      />
      <div
        className="absolute inset-0 mix-blend-soft-light transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${fill}33 0%, transparent 55%, rgba(0,0,0,0.5) 100%)`,
        }}
        aria-hidden
      />
    </div>
  );
}
