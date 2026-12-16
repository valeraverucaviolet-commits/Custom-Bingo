import {
  BingoCardData,
  BingoCell,
  BingoColumnMeta,
  BingoItem,
  WinEvaluation,
  WinPattern,
} from '../types/safety';

/**
 * Deterministic PRNG (Mulberry32) so any Card # + Batch Seed generates the exact same
 * randomized card layout.
 */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateBingoCard(
  cardNumber: number,
  items: BingoItem[],
  columns: BingoColumnMeta[],
  rowsPerCard = 6,
  hasFreeSpace = false,
  batchSeed = 2026
): BingoCardData {
  const cols = columns.length;
  const rows = Math.max(3, Math.min(8, rowsPerCard));
  const freeRow = Math.floor(rows / 2);
  const freeCol = Math.floor(cols / 2);

  const combinedSeed = (batchSeed * 2654435761 + cardNumber * 40503) >>> 0;
  const rng = mulberry32(combinedSeed);

  const pickedCols: BingoItem[][] = columns.map((col, colIndex) => {
    const colItems = items
      .filter((i) => i.colIndex === colIndex)
      .sort((a, b) => a.number - b.number);
    const needed = hasFreeSpace && colIndex === freeCol ? rows - 1 : rows;
    return shuffleWithRng(colItems, rng).slice(0, needed);
  });

  const grid: BingoCell[][] = [];
  for (let row = 0; row < rows; row++) {
    const rowCells: BingoCell[] = [];
    for (let col = 0; col < cols; col++) {
      const letter = columns[col].letter;
      const isFree = hasFreeSpace && row === freeRow && col === freeCol;
      if (isFree) {
        rowCells.push({
          row,
          col,
          letter,
          isFree: true,
          item: null,
        });
      } else {
        let itemIdx = row;
        if (hasFreeSpace && col === freeCol && row > freeRow) {
          itemIdx = row - 1;
        }
        rowCells.push({
          row,
          col,
          letter,
          isFree: false,
          item: pickedCols[col][itemIdx] ?? null,
        });
      }
    }
    grid.push(rowCells);
  }

  return {
    cardNumber,
    seed: batchSeed,
    rows,
    cols,
    grid,
  };
}

export function getWinPatternMeta(
  cols: number,
  rows: number
): Record<WinPattern, { label: string; description: string; previewGrid: boolean[][] }> {
  const makeGrid = (fn: (r: number, c: number) => boolean) =>
    Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => fn(r, c))
    );

  const midRow = Math.floor(rows / 2);
  const minDim = Math.min(rows, cols);

  return {
    line: {
      label: 'Standard Line',
      description: `Any complete row (${cols}), column (${rows}), or diagonal line`,
      previewGrid: makeGrid((r) => r === Math.min(1, midRow)),
    },
    'four-corners': {
      label: 'Four Corners',
      description: 'All 4 outer corners of the card marked',
      previewGrid: makeGrid(
        (r, c) =>
          (r === 0 || r === rows - 1) && (c === 0 || c === cols - 1)
      ),
    },
    'x-pattern': {
      label: 'X-Pattern',
      description: 'Both diagonals forming an X across the card',
      previewGrid: makeGrid((r, c) => {
        if (rows === cols) {
          return r === c || r + c === cols - 1;
        }
        const offset = Math.floor((cols - minDim) / 2);
        return c - offset === r || c - offset === minDim - 1 - r;
      }),
    },
    blackout: {
      label: 'Blackout (Full Card)',
      description: `Every single square on the ${cols}×${rows} card marked`,
      previewGrid: makeGrid(() => true),
    },
  };
}

export function evaluateCardWin(
  card: BingoCardData,
  markedNumbers: Set<number>,
  pattern: WinPattern
): WinEvaluation {
  const { rows, cols } = card;
  const meta = getWinPatternMeta(cols, rows);
  const isMarked = (r: number, c: number): boolean => {
    const cell = card.grid[r][c];
    if (cell.isFree) return true;
    return cell.item ? markedNumbers.has(cell.item.number) : false;
  };

  if (pattern === 'line') {
    const winners = new Set<string>();
    for (let r = 0; r < rows; r++) {
      if (Array.from({ length: cols }, (_, c) => c).every((c) => isMarked(r, c))) {
        for (let c = 0; c < cols; c++) winners.add(`${r}-${c}`);
      }
    }
    for (let c = 0; c < cols; c++) {
      if (Array.from({ length: rows }, (_, r) => r).every((r) => isMarked(r, c))) {
        for (let r = 0; r < rows; r++) winners.add(`${r}-${c}`);
      }
    }
    if (rows === cols) {
      if (Array.from({ length: rows }, (_, i) => i).every((i) => isMarked(i, i))) {
        for (let i = 0; i < rows; i++) winners.add(`${i}-${i}`);
      }
      if (
        Array.from({ length: rows }, (_, i) => i).every((i) =>
          isMarked(i, cols - 1 - i)
        )
      ) {
        for (let i = 0; i < rows; i++) winners.add(`${i}-${cols - 1 - i}`);
      }
    }
    return {
      hasBingo: winners.size > 0,
      winningCells: Array.from(winners),
      patternLabel: meta[pattern].label,
    };
  }

  if (pattern === 'four-corners') {
    const corners: [number, number][] = [
      [0, 0],
      [0, cols - 1],
      [rows - 1, 0],
      [rows - 1, cols - 1],
    ];
    const ok = corners.every(([r, c]) => isMarked(r, c));
    return {
      hasBingo: ok,
      winningCells: ok ? corners.map(([r, c]) => `${r}-${c}`) : [],
      patternLabel: meta[pattern].label,
    };
  }

  if (pattern === 'x-pattern') {
    const minDim = Math.min(rows, cols);
    const offset = Math.floor((cols - minDim) / 2);
    const coords = new Set<string>();
    for (let i = 0; i < minDim; i++) {
      coords.add(`${i}-${i + offset}`);
      coords.add(`${i}-${minDim - 1 - i + offset}`);
    }
    const list = Array.from(coords).map((k) => {
      const [r, c] = k.split('-').map(Number);
      return [r, c] as [number, number];
    });
    const ok = list.every(([r, c]) => isMarked(r, c));
    return {
      hasBingo: ok,
      winningCells: ok ? Array.from(coords) : [],
      patternLabel: meta[pattern].label,
    };
  }

  const allCoords: string[] = [];
  let allMarked = true;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!isMarked(r, c)) allMarked = false;
      allCoords.push(`${r}-${c}`);
    }
  }
  return {
    hasBingo: allMarked,
    winningCells: allMarked ? allCoords : [],
    patternLabel: meta[pattern].label,
  };
}
