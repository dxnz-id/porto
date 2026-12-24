"use client";

import { createContext, useContext } from "react";
import { useTransition } from "@/hooks/useTransition";
import TransitionOverlay from "./TransitionOverlay";
import { COVER_TILE_DURATION, REVEAL_TILE_DURATION } from "@/lib/transition-constants";

export type TransitionStatus = "idle" | "covering" | "revealing";

export interface GridConfig {
  cols: number;
  rows: number;
  cellSize: number;
  coverEach: number;
  staggerEach: number;
  coverOrder: number[];
  order: number[];
}

interface TransitionContextValue {
  go: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  go: () => {},
});

export function useTransitionContext() {
  return useContext(TransitionContext);
}

interface TransitionProviderProps {
  photos: string[];
  children: React.ReactNode;
}

export default function TransitionProvider({
  photos,
  children,
}: TransitionProviderProps) {
  const {
    status,
    activePhoto,
    gridConfig,
    frozenChildren,
    photoReady,
    photoDims,
    showProgress,
    progressValue,
    handleCovered,
    handleRevealed,
    contextValue,
    updateChildren,
  } = useTransition(photos);

  updateChildren(children);

  return (
    <TransitionContext.Provider value={contextValue}>
      {status !== "idle" && activePhoto && gridConfig && (
        <TransitionOverlay
          photo={activePhoto}
          config={gridConfig}
          status={status}
          coverDuration={COVER_TILE_DURATION}
          revealTileDuration={REVEAL_TILE_DURATION}
          onCovered={handleCovered}
          onRevealed={handleRevealed}
          showProgress={showProgress}
          progressValue={progressValue}
          photoReady={photoReady}
          photoDims={photoDims}
        />
      )}
      {status === "idle" ? children : (frozenChildren ?? children)}
    </TransitionContext.Provider>
  );
}
