export type TopStripeStyle = 'hazard' | 'solid' | 'none';

export interface ColumnConfig {
  letter: string; // Single uppercase letter (e.g., 'S', 'A', 'F', 'E', 'T', 'Y')
  title: string; // Column category title (e.g., 'PPE', 'GREEN SIGNS', 'BLUE SIGNS')
  hex: string; // Column header & border color
  itemCount?: number; // Optional per-letter item count override (3..30)
}

export interface BingoColumnMeta extends ColumnConfig {
  colIndex: number; // 0-based index (supports duplicate letters like CELEBRATE or AWARDS)
  itemCount: number; // Resolved item count for this column
  shortTitle: string;
  legendTitle: string;
  range: [number, number];
  borderHex: string;
  textHex: string;
}

export interface BingoItem {
  number: number; // 1..totalPoolSize (up to 240)
  colIndex: number;
  letter: string;
  code: string; // e.g., "S-01", "A-11"
  label: string;
  subCategory: string;
  description: string;
  iconKey: string; // Built-in vector sign key, or '' for custom items
  imageDataUrl?: string; // Optional user-uploaded image data URL
}

export type SafetyItem = BingoItem;

export interface CardDesignAssets {
  logoDataUrl: string;
  backgroundDataUrl: string;
  freeSpaceDataUrl: string;
}

export interface BingoDeckConfig {
  deckTitle: string;
  eventTitle: string;
  footerSlogan: string;
  bannerBgHex: string;
  bannerTextHex: string;
  accentHex: string;
  topStripeStyle: TopStripeStyle;
  columns: ColumnConfig[];
  itemsPerLetter: number; // Default items per letter (3..30)
  rowsPerCard: number; // Rows per card (3..8), can match header letter count
  hasFreeSpace: boolean;
}

export interface BingoCell {
  row: number;
  col: number;
  letter: string;
  isFree: boolean;
  item: BingoItem | null;
}

export interface BingoCardData {
  cardNumber: number;
  seed: number;
  rows: number;
  cols: number;
  grid: BingoCell[][];
}

export type WinPattern = 'line' | 'four-corners' | 'x-pattern' | 'blackout';

export interface WinEvaluation {
  hasBingo: boolean;
  winningCells: string[];
  patternLabel: string;
}
