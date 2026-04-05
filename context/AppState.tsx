"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AppStateValue = {
  year: number;
  setYear: (y: number) => void;
  extinctionMode: boolean;
  setExtinctionMode: (v: boolean) => void;
  selectedIso: string | null;
  setSelectedIso: (iso: string | null) => void;
  hoveredIso: string | null;
  setHoveredIso: (iso: string | null) => void;
  soundMuted: boolean;
  setSoundMuted: (v: boolean) => void;
};

const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [year, setYear] = useState(2024);
  const [extinctionMode, setExtinctionMode] = useState(false);
  const [selectedIso, setSelectedIso] = useState<string | null>(null);
  const [hoveredIso, setHoveredIso] = useState<string | null>(null);
  const [soundMuted, setSoundMuted] = useState(false);

  const value = useMemo<AppStateValue>(
    () => ({
      year,
      setYear,
      extinctionMode,
      setExtinctionMode,
      selectedIso,
      setSelectedIso,
      hoveredIso,
      setHoveredIso,
      soundMuted,
      setSoundMuted,
    }),
    [year, extinctionMode, selectedIso, hoveredIso, soundMuted]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
