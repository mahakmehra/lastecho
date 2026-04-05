"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { TimelineBar } from "@/components/map/TimelineBar";
import { SubscribeModal } from "@/components/SubscribeModal";

const LandingMapBackdrop = dynamic(
  () =>
    import("@/components/landing/LandingMapBackdrop").then((m) => m.LandingMapBackdrop),
  { ssr: false, loading: () => <div className="absolute inset-0 z-0 bg-background" /> }
);

export default function HomePageContent() {
  const [subscribeOpen, setSubscribeOpen] = useState(false);

  return (
    <main className="relative ml-20 min-h-screen overflow-x-hidden overflow-y-auto pt-24">
      <LandingMapBackdrop />

      <div className="relative z-10 flex min-h-[calc(100vh-6rem)] flex-col items-center justify-center px-6 text-center">
        <h1 className="font-headline text-5xl font-bold tracking-tighter text-on-background drop-shadow-md md:text-7xl">
          TheLastEcho
        </h1>
        <p className="mt-4 max-w-xl font-body text-lg text-on-surface-variant drop-shadow">
          The planet is calling. Will you respond?
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/map"
            className="rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-on-primary shadow-[0_4px_24px_rgba(161,208,196,0.35)] transition hover:brightness-110"
          >
            Enter the experience
          </Link>
          <Link
            href="/sightings"
            className="rounded-full border border-white/20 bg-[#0B1F1A]/50 px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-on-background backdrop-blur-md transition hover:bg-white/5"
          >
            Report a sighting
          </Link>
          <button
            type="button"
            onClick={() => setSubscribeOpen(true)}
            className="rounded-full border border-primary/40 bg-primary/10 px-8 py-4 text-sm font-bold uppercase tracking-[0.15em] text-primary backdrop-blur-md transition hover:bg-primary/20"
          >
            Adopt / Support
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-12">
        <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-on-surface-variant">
          <span className="material-symbols-outlined text-sm">tune</span>
          Climate pulse
        </div>
        <p className="mb-4 text-sm text-on-surface-variant">
          Witness the transition of ecological stability through a century of
          transformation. Drag the node to travel through time — the map
          shifts from cooler greens toward warmer yellows and reds.
        </p>
        <TimelineBar compact />
        <div className="glass-panel mt-8 flex items-start gap-4 rounded-2xl border border-white/[0.06] p-5">
          <span className="material-symbols-outlined text-error">warning</span>
          <div className="text-left">
            <p className="font-headline text-sm font-bold text-error">
              Critical habitat warning
            </p>
            <p className="mt-1 text-sm text-on-background/80">
              Amazon basin biodiversity metrics have dropped by 12% in the last
              48 hours (simulated).
            </p>
            <Link
              href="/map"
              className="mt-3 inline-block text-xs font-bold uppercase tracking-widest text-primary"
            >
              View impact zone
            </Link>
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed -z-10 top-1/4 right-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      <div className="pointer-events-none fixed -z-10 bottom-0 left-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary-container/20 blur-[150px]" />

      <SubscribeModal
        open={subscribeOpen}
        onClose={() => setSubscribeOpen(false)}
        source="landing"
      />
    </main>
  );
}
