import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BingoColumnMeta,
  BingoDeckConfig,
  BingoItem,
  CardDesignAssets,
} from '../types/safety';
import { generateBingoCard } from '../utils/bingoEngine';
import { SafetyBingoCard } from './SafetyBingoCard';

interface CardGeneratorViewProps {
  items: BingoItem[];
  deck: BingoDeckConfig;
  columnsMeta: BingoColumnMeta[];
  designAssets: CardDesignAssets;
  batchSeed: number;
  onReseed: () => void;
  onEventTitleChange: (title: string) => void;
  cardCount: number;
  onCardCountChange: (count: number) => void;
}

type PrintLayout = 1 | 2 | 4;

const SCREEN_PAGE_SIZE = 8;

export const CardGeneratorView: React.FC<CardGeneratorViewProps> = ({
  items,
  deck,
  columnsMeta,
  designAssets,
  batchSeed,
  onReseed,
  onEventTitleChange,
  cardCount,
  onCardCountChange,
}) => {
  const [startNumber, setStartNumber] = useState(1);
  const [showCodes, setShowCodes] = useState(false);
  const [printLayout, setPrintLayout] = useState<PrintLayout>(4);
  const [screenPage, setScreenPage] = useState(1);
  const [draftTitle, setDraftTitle] = useState(deck.eventTitle);

  React.useEffect(() => {
    setDraftTitle(deck.eventTitle);
  }, [deck.eventTitle]);

  const commitTitle = () => {
    const trimmed =
      draftTitle.trim() || 'SPOT THE SAFETY SIGNS & PPE · PLAY SAFE, WORK SAFE';
    setDraftTitle(trimmed);
    if (trimmed !== deck.eventTitle) {
      onEventTitleChange(trimmed);
    }
  };

  const safeCount = Math.min(Math.max(cardCount, 1), 200);
  const safeStart = Math.max(startNumber, 1);

  const cards = useMemo(() => {
    return Array.from({ length: safeCount }, (_, idx) =>
      generateBingoCard(
        safeStart + idx,
        items,
        columnsMeta,
        deck.rowsPerCard,
        deck.hasFreeSpace,
        batchSeed
      )
    );
  }, [
    safeCount,
    safeStart,
    items,
    columnsMeta,
    deck.rowsPerCard,
    deck.hasFreeSpace,
    batchSeed,
  ]);

  const printSheets = useMemo(() => {
    const sheets: typeof cards[] = [];
    for (let i = 0; i < cards.length; i += printLayout) {
      sheets.push(cards.slice(i, i + printLayout));
    }
    return sheets;
  }, [cards, printLayout]);

  const totalScreenPages = Math.max(
    1,
    Math.ceil(cards.length / SCREEN_PAGE_SIZE)
  );
  const clampedScreenPage = Math.min(screenPage, totalScreenPages);
  const previewCards = cards.slice(
    (clampedScreenPage - 1) * SCREEN_PAGE_SIZE,
    clampedScreenPage * SCREEN_PAGE_SIZE
  );

  const wordLabel = columnsMeta.map((c) => c.letter).join('-');
  const sampleCode =
    items.length >= 2
      ? `${items[0].code}, ${items[columnsMeta[0]?.itemCount ?? 1]?.code ?? items[1].code}...`
      : 'S-01...';

  return (
    <div className="space-y-6">
      {/* Studio Controls Panel (hidden when printing) */}
      <div className="no-print bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Card Generator &amp; A4 Print Studio
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Generate up to 200 unique randomized {columnsMeta.length}×
              {deck.rowsPerCard} <strong>{wordLabel}</strong> cards (
              {items.length} total pool items) formatted for A4 Portrait
              printing.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onReseed}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              Shuffle New Deck
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0F294A] text-white text-sm font-semibold hover:bg-[#173d6e] cursor-pointer whitespace-nowrap shadow-xs"
            >
              <Printer className="w-4 h-4" />
              Print {cards.length} Cards ({printSheets.length} A4{' '}
              {printSheets.length === 1 ? 'Page' : 'Pages'})
            </button>
          </div>
        </div>

        {/* Settings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
          {/* Event Banner Subtitle */}
          <div className="lg:col-span-2">
            <label
              htmlFor="event-subtitle"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Card Header Ribbon Text
            </label>
            <input
              id="event-subtitle"
              type="text"
              value={draftTitle}
              maxLength={100}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={commitTitle}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  commitTitle();
                  (e.target as HTMLInputElement).blur();
                }
              }}
              placeholder="SPOT THE SAFETY SIGNS & PPE · PLAY SAFE, WORK SAFE"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-2 focus:outline-[#0F294A]"
            />
          </div>

          {/* Number of Cards */}
          <div>
            <label
              htmlFor="card-count"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Total Cards (1–200)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="card-count"
                type="number"
                min={1}
                max={200}
                value={cardCount}
                onChange={(e) => {
                  const val = Math.min(
                    200,
                    Math.max(1, parseInt(e.target.value, 10) || 1)
                  );
                  onCardCountChange(val);
                  setScreenPage(1);
                }}
                className="w-20 px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num font-semibold text-slate-900 focus:outline-2 focus:outline-[#0F294A]"
              />
              <div className="flex items-center gap-1">
                {[20, 40, 80, 100].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      onCardCountChange(preset);
                      setScreenPage(1);
                    }}
                    className={`px-2 py-1.5 rounded-md text-xs font-mono-num font-semibold cursor-pointer transition-colors ${
                      cardCount === preset
                        ? 'bg-[#0F294A] text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Starting Card Number */}
          <div>
            <label
              htmlFor="start-number"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Starting Card No.
            </label>
            <input
              id="start-number"
              type="number"
              min={1}
              max={900}
              value={startNumber}
              onChange={(e) =>
                setStartNumber(Math.max(1, parseInt(e.target.value, 10) || 1))
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono-num font-semibold text-slate-900 focus:outline-2 focus:outline-[#0F294A]"
            />
          </div>
        </div>

        {/* Secondary Print & Display Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              <span>A4 Portrait Sheet Density:</span>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                {([1, 2, 4] as PrintLayout[]).map((density) => (
                  <button
                    key={density}
                    type="button"
                    onClick={() => setPrintLayout(density)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                      printLayout === density
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {density} / A4 Page
                  </button>
                ))}
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={showCodes}
                onChange={(e) => setShowCodes(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-[#0F294A]"
              />
              Show Item Codes ({sampleCode})
            </label>
          </div>

          <span className="text-xs text-slate-500 font-mono-num">
            Deck Seed #{batchSeed} · {printSheets.length} A4{' '}
            {printSheets.length === 1 ? 'sheet' : 'sheets'} ({printLayout} per
            page)
          </span>
        </div>
      </div>

      {/* Screen Preview Pagination Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-xs font-medium text-slate-600 font-mono-num">
          Previewing Cards #{previewCards[0]?.cardNumber}–#
          {previewCards[previewCards.length - 1]?.cardNumber} of {cards.length}{' '}
          total (all {cards.length} print automatically)
        </span>
        {totalScreenPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={clampedScreenPage <= 1}
              onClick={() => setScreenPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <span className="text-xs font-mono-num font-semibold text-slate-700 px-1">
              {clampedScreenPage} / {totalScreenPages}
            </span>
            <button
              type="button"
              disabled={clampedScreenPage >= totalScreenPages}
              onClick={() =>
                setScreenPage((p) => Math.min(totalScreenPages, p + 1))
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Screen Preview Grid (hidden on print) */}
      <div className="no-print grid grid-cols-1 lg:grid-cols-2 gap-6">
        {previewCards.map((card) => (
          <SafetyBingoCard
            key={card.cardNumber}
            card={card}
            deck={deck}
            columnsMeta={columnsMeta}
            designAssets={designAssets}
            showCodes={showCodes}
          />
        ))}
      </div>

      {/* Dedicated A4 Portrait Print Layout Container (visible only during print) */}
      <div className="hidden print-only">
        {printSheets.map((sheetCards, sheetIdx) => (
          <div
            key={sheetIdx}
            className={`print-sheet ${
              printLayout === 1
                ? 'flex items-center justify-center'
                : printLayout === 2
                ? 'grid grid-cols-1 grid-rows-2 gap-3'
                : 'grid grid-cols-2 grid-rows-2 gap-2.5'
            }`}
          >
            {sheetCards.map((card) => (
              <div
                key={card.cardNumber}
                className={
                  printLayout === 1
                    ? 'w-full max-w-[184mm] mx-auto'
                    : printLayout === 2
                    ? 'w-full max-w-[132mm] mx-auto h-full'
                    : 'w-full h-full min-h-0'
                }
              >
                <SafetyBingoCard
                  card={card}
                  deck={deck}
                  columnsMeta={columnsMeta}
                  designAssets={designAssets}
                  showCodes={showCodes}
                  compact={printLayout === 2}
                  print4Up={printLayout === 4}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
