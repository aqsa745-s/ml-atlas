import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UIState {
  reduceMotion: boolean;
  seed: number;
  paletteOpen: boolean;
  setReduceMotion: (v: boolean) => void;
  setSeed: (v: number) => void;
  setPaletteOpen: (v: boolean) => void;
}

export const useUI = create<UIState>()(
  persist(
    (set) => ({
      reduceMotion: false,
      seed: 42,
      paletteOpen: false,
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      setSeed: (seed) => set({ seed }),
      setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
    }),
    {
      name: "ml-atlas-ui",
      skipHydration: true,
      partialize: (s) => ({ reduceMotion: s.reduceMotion, seed: s.seed }),
    }
  )
);
