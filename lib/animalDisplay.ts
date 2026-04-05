import type { AnimalDef, AnimalStatus } from "@/types/dataset";
import { populationAtYear } from "@/lib/dataset";

/** Timeline + extinction mode adjust presentation */
export function effectiveAnimalStatus(
  animal: AnimalDef,
  year: number,
  extinctionMode: boolean
): AnimalStatus {
  if (animal.extinction.is_extinct) return "extinct";
  const pop = populationAtYear(animal.population.historical, year);
  if (pop <= 0) return "extinct";
  if (extinctionMode && animal.status === "critically_endangered" && year >= 2040) {
    if (pop < Math.max(50, animal.population.current * 0.08)) return "extinct";
  }
  if (extinctionMode && animal.status === "endangered" && year >= 2075 && pop < 200) {
    return "extinct";
  }
  return animal.status;
}
