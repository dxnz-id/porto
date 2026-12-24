export const TRANSITION_TILE_GAP = 0;

export interface TransitionGrid {
  cols: number;
  rows: number;
  cell: number;
}

export function computeGrid(
  viewportWidth: number,
  viewportHeight: number,
  targetSize: number,
  gap: number = TRANSITION_TILE_GAP,
): TransitionGrid {
  const safeWidth = Math.max(1, viewportWidth);
  const safeHeight = Math.max(1, viewportHeight);
  const cols = Math.max(1, Math.round(safeWidth / targetSize));
  const cell = (safeWidth - (cols - 1) * gap) / cols;
  const rows = Math.max(1, Math.ceil((safeHeight + gap) / (cell + gap)));
  return { cols, rows, cell };
}
