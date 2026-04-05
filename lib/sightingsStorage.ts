export type Sighting = {
  id: string;
  species: string;
  location: string;
  year: number;
  note?: string;
  /** Base64 data URL (JPEG/PNG/WebP) — optional evidence photo */
  imageDataUrl?: string;
  createdAt: number;
};

const KEY = "last-echo-sightings-v2";
const LEGACY_KEY = "last-echo-sightings-v1";

function migrateLegacy(): void {
  if (typeof window === "undefined") return;
  try {
    const hasNew = localStorage.getItem(KEY);
    if (hasNew) return;
    const old = localStorage.getItem(LEGACY_KEY);
    if (old) {
      localStorage.setItem(KEY, old);
    }
  } catch {
    /* ignore */
  }
}

export function loadSightings(): Sighting[] {
  if (typeof window === "undefined") return [];
  migrateLegacy();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Sighting[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSighting(
  entry: Omit<Sighting, "id" | "createdAt">
): Sighting {
  const list = loadSightings();
  const full: Sighting = {
    ...entry,
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: Date.now(),
  };
  const next = [full, ...list].slice(0, 120);
  localStorage.setItem(KEY, JSON.stringify(next));
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("last-echo-sightings"));
  }
  return full;
}
