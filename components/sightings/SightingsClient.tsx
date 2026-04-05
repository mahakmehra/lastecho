"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  loadSightings,
  saveSighting,
  type Sighting,
} from "@/lib/sightingsStorage";

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const ACCEPT = "image/jpeg,image/png,image/webp";

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      if (typeof r.result === "string") resolve(r.result);
      else reject(new Error("read"));
    };
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

export default function SightingsClient() {
  const [species, setSpecies] = useState("");
  const [location, setLocation] = useState("");
  const [year, setYear] = useState(2024);
  const [note, setNote] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [items, setItems] = useState<Sighting[]>([]);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(() => {
    setItems(loadSightings());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleFile(file: File | null) {
    setImageError(null);
    if (!file) {
      setImagePreview(null);
      return;
    }
    if (!file.type.startsWith("image/")) {
      setImageError("Please choose an image file (JPEG, PNG, or WebP).");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError("Image must be 2MB or smaller.");
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setImagePreview(dataUrl);
    } catch {
      setImageError("Could not read that file.");
    }
  }

  function clearImage() {
    setImagePreview(null);
    setImageError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!species.trim() || !location.trim()) return;
    saveSighting({
      species: species.trim(),
      location: location.trim(),
      year,
      note: anonymous ? "(anonymous)" : note.trim() || undefined,
      imageDataUrl: imagePreview ?? undefined,
    });
    setSpecies("");
    setLocation("");
    setNote("");
    clearImage();
    refresh();
  }

  return (
    <main className="relative ml-20 min-h-screen px-6 pb-16 pt-24 md:px-12">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage: "url(/media/species/bengal-tiger.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <h1 className="font-headline text-4xl font-bold text-on-background md:text-5xl">
            Live Echoes
          </h1>
          <p className="mt-2 max-w-md text-on-surface-variant">
            Synchronized reports from the field. Add coordinates as{" "}
            <code className="text-primary/90">lat, lon</code> to place markers on
            the map. Optional photo evidence is stored locally in your browser.
          </p>
          <ul className="mt-10 space-y-4">
            {items.length === 0 && (
              <li className="glass-panel rounded-2xl border border-white/[0.06] p-6 text-sm text-on-surface-variant">
                No sightings yet — be the first observer.
              </li>
            )}
            {items.map((s) => (
              <li
                key={s.id}
                className="glass-panel flex gap-4 rounded-2xl border border-white/[0.06] p-4"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-container-high">
                  {s.imageDataUrl ? (
                    <Image
                      src={s.imageDataUrl}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="80px"
                      unoptimized
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-headline font-bold text-primary">
                      {s.species}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">
                      {s.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-on-background/80">{s.location}</p>
                  {s.note && (
                    <p className="mt-2 text-xs italic text-on-surface-variant">
                      {s.note}
                    </p>
                  )}
                  <p className="mt-2 text-[10px] text-on-surface-variant/70">
                    ID {s.id.slice(0, 8)}…
                    {s.imageDataUrl ? " · photo attached" : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel h-fit rounded-[2rem] border border-white/[0.06] p-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-headline text-2xl font-bold text-primary">
              Log sighting
            </h2>
            <span className="rounded-full border border-primary/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
              Network secure
            </span>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-on-surface-variant">Species identifier</span>
              <input
                required
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                placeholder="e.g. Panthera uncia"
                className="rounded-xl border border-white/10 bg-surface-container/80 px-4 py-3 text-on-background placeholder:text-on-surface-variant/50 focus:border-primary/50 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-on-surface-variant">Observation year</span>
              <input
                type="number"
                min={1900}
                max={2100}
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="rounded-xl border border-white/10 bg-surface-container/80 px-4 py-3 text-on-background focus:border-primary/50 focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-on-surface-variant">
                Location (city/country or coordinates)
              </span>
              <input
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Coordinates or City, Country"
                className="rounded-xl border border-white/10 bg-surface-container/80 px-4 py-3 text-on-background placeholder:text-on-surface-variant/50 focus:border-primary/50 focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-2 text-sm">
              <span className="text-on-surface-variant">
                Visual evidence (optional)
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept={ACCEPT}
                className="sr-only"
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  const f = e.dataTransfer.files?.[0];
                  if (f) void handleFile(f);
                }}
                className={`flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 transition-colors ${
                  dragOver
                    ? "border-primary bg-primary/10"
                    : "border-white/20 bg-surface-container/40 hover:border-primary/40"
                }`}
              >
                {imagePreview ? (
                  <div className="relative h-28 w-full max-w-[200px] overflow-hidden rounded-lg">
                    <Image
                      src={imagePreview}
                      alt="Preview"
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-3xl text-primary/80">
                      add_a_photo
                    </span>
                    <span className="text-center text-xs text-on-surface-variant">
                      Drop an image here or click to upload
                    </span>
                    <span className="text-[10px] text-on-surface-variant/70">
                      JPEG, PNG, WebP · max 2MB
                    </span>
                  </>
                )}
              </button>
              {imageError && (
                <p className="text-xs text-error">{imageError}</p>
              )}
              {imagePreview && (
                <button
                  type="button"
                  onClick={clearImage}
                  className="self-start text-xs font-medium uppercase tracking-wider text-on-surface-variant underline hover:text-primary"
                >
                  Remove image
                </button>
              )}
            </div>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-on-surface-variant">Note (optional)</span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="rounded-xl border border-white/10 bg-surface-container/80 px-4 py-3 text-on-background placeholder:text-on-surface-variant/50 focus:border-primary/50 focus:outline-none"
                placeholder="Field notes…"
              />
            </label>
            <label className="flex items-center gap-2 text-sm text-on-surface-variant">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="rounded border-white/20 bg-surface-container"
              />
              Submit as anonymous observer
            </label>
            <button
              type="submit"
              className="mt-2 w-full rounded-full bg-primary py-4 text-xs font-bold uppercase tracking-[0.2em] text-on-primary shadow-[0_4px_20px_rgba(161,208,196,0.25)] transition hover:brightness-110"
            >
              Broadcast sighting
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
