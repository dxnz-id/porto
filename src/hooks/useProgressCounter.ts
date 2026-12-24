import { useCallback, useRef, useState } from "react";
import { PROGRESS_DELAY } from "@/lib/transition-constants";

interface ProgressCounterState {
  showProgress: boolean;
  progressValue: number;
}

export function useProgressCounter() {
  const [state, setState] = useState<ProgressCounterState>({
    showProgress: false,
    progressValue: 0,
  });

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number>(0);

  const stopCounting = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setState({ showProgress: false, progressValue: 0 });
  }, []);

  const startCounting = useCallback(
    (gen: number, getGen: () => number, hasPendingHref: () => boolean) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      timerRef.current = setTimeout(() => {
        if (getGen() !== gen || !hasPendingHref()) return;
        setState((prev) => ({ ...prev, showProgress: true }));

        const start = Date.now();
        const RAMP_DURATION = 1500;

        const tick = () => {
          if (getGen() !== gen || !hasPendingHref()) return;
          const elapsed = Date.now() - start;
          if (elapsed < RAMP_DURATION) {
            setState((prev) => ({
              ...prev,
              progressValue: Math.min(99, Math.floor((elapsed / RAMP_DURATION) * 99)),
            }));
          } else {
            setState((prev) => ({
              ...prev,
              progressValue: Math.min(99, prev.progressValue + 1),
            }));
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      }, PROGRESS_DELAY);
    },
    [],
  );

  return {
    showProgress: state.showProgress,
    progressValue: state.progressValue,
    startCounting,
    stopCounting,
  };
}
