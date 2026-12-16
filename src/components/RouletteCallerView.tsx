import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BingoColumnMeta,
  BingoDeckConfig,
  BingoItem,
  WinPattern,
} from '../types/safety';
import { getWinPatternMeta } from '../utils/bingoEngine';
import { RouletteWheel } from './RouletteWheel';
import { SafetySignGraphic } from './SafetySignGraphic';

interface RouletteCallerViewProps {
  items: BingoItem[];
  deck: BingoDeckConfig;
  columnsMeta: BingoColumnMeta[];
  drawnNumbers: number[];
  activeSpinTarget: number;
  activeSpinId: string;
  canControl: boolean;
  authReady: boolean;
  hostEmail?: string | null;
  onStartSpin: (item: BingoItem, spinId: string) => void;
  onCompleteSpin: (item: BingoItem) => void;
  onToggleManualNumber: (num: number) => void;
  onResetGame: () => void;
  winPattern: WinPattern;
  onWinPatternChange: (pattern: WinPattern) => void;
  colFilter: number;
  onColFilterChange: (colIndex: number) => void;
}

export const RouletteCallerView: React.FC<RouletteCallerViewProps> = ({
  items,
  deck,
  columnsMeta,
  drawnNumbers,
  activeSpinTarget,
  activeSpinId,
  canControl,
  authReady,
  hostEmail,
  onStartSpin,
  onCompleteSpin,
  onToggleManualNumber,
  onResetGame,
  winPattern,
  onWinPatternChange,
  colFilter,
  onColFilterChange,
}) => {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showUncalledPicker, setShowUncalledPicker] = useState(false);

  const totalItems = items.length;
  const wordDashed = columnsMeta.map((c) => c.letter).join('-');
  const winPatternMeta = useMemo(
    () => getWinPatternMeta(columnsMeta.length, deck.rowsPerCard),
    [columnsMeta.length, deck.rowsPerCard]
  );

  const drawnSet = useMemo(() => new Set(drawnNumbers), [drawnNumbers]);

  const availableItems = useMemo(() => {
    return items.filter(
      (item) =>
        !drawnSet.has(item.number) &&
        (colFilter === -1 || item.colIndex === colFilter)
    );
  }, [items, drawnSet, colFilter]);

  const lastDrawnItem = useMemo(() => {
    if (drawnNumbers.length === 0) return null;
    const lastNum = drawnNumbers[drawnNumbers.length - 1];
    return items.find((i) => i.number === lastNum) ?? null;
  }, [drawnNumbers, items]);

  const recentItems = useMemo(() => {
    return [...drawnNumbers]
      .reverse()
      .slice(1, 7)
      .map((num) => items.find((i) => i.number === num))
      .filter((x): x is BingoItem => Boolean(x));
  }, [drawnNumbers, items]);

  const lastDrawnCol = lastDrawnItem
    ? columnsMeta[lastDrawnItem.colIndex] ?? null
    : null;

  // Responsive column count for Callout History Board (supports 3..8 columns cleanly)
  const historyGridClass =
    columnsMeta.length <= 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columnsMeta.length === 5
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
      : columnsMeta.length === 6
      ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4';

  return (
    <div className="space-y-8">
      {/* Top Control & Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span className="font-semibold text-slate-900">
            {!authReady
              ? 'Connecting...'
              : canControl
              ? 'Host Controls Active'
              : 'Live Viewer Feed'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-slate-800">{wordDashed}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-num">
            {drawnNumbers.length} / {totalItems} Called
          </span>
          {canControl && hostEmail && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-xs text-slate-500">{hostEmail}</span>
            </>
          )}
          {authReady && !canControl && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-xs text-slate-500">
                Sign in with Google to spin or customize
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Wheel Pool Filter (Hosts only) */}
          {canControl && (
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
              <button
                type="button"
                onClick={() => onColFilterChange(-1)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  colFilter === -1
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All 1–{totalItems}
              </button>
              {columnsMeta.map((col) => (
                <button
                  key={col.colIndex}
                  type="button"
                  onClick={() => onColFilterChange(col.colIndex)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    colFilter === col.colIndex
                      ? 'text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                  style={
                    colFilter === col.colIndex
                      ? { backgroundColor: col.hex }
                      : undefined
                  }
                >
                  {col.letter}
                </button>
              ))}
            </div>
          )}

          {/* Local speaker mute toggle */}
          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                Sound On
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                Muted
              </>
            )}
          </button>

          {/* Reset Game (Hosts only) */}
          {canControl &&
            (confirmReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetGame();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer whitespace-nowrap"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                disabled={drawnNumbers.length === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                New Game
              </button>
            ))}
        </div>
      </div>

      {/* Main Arena Split: Left Roulette + Right Spotlight & Win Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Roulette Wheel Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center">
          <RouletteWheel
            availableItems={availableItems}
            allItems={items}
            columnsMeta={columnsMeta}
            accentHex={deck.accentHex}
            lastDrawn={lastDrawnItem}
            activeSpinTarget={activeSpinTarget}
            activeSpinId={activeSpinId}
            canControl={canControl}
            authReady={authReady}
            soundEnabled={soundEnabled}
            onStartSpin={onStartSpin}
            onCompleteSpin={onCompleteSpin}
          />
        </div>

        {/* Spotlight + Pattern + Recent Draws */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Current Drawn Item Spotlight */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-slate-900">
                Current Callout
              </h2>
              <span className="text-xs text-slate-500 font-mono-num">
                {lastDrawnItem
                  ? `Call #${drawnNumbers.length}`
                  : 'Waiting for first spin'}
              </span>
            </div>

            {lastDrawnItem && lastDrawnCol ? (
              <div className="py-5 flex flex-col sm:flex-row items-center gap-6">
                <div
                  className="w-36 h-36 rounded-2xl border-2 bg-white flex items-center justify-center shrink-0 p-2.5 overflow-hidden"
                  style={{ borderColor: lastDrawnCol.hex }}
                >
                  <SafetySignGraphic
                    iconKey={lastDrawnItem.iconKey}
                    imageDataUrl={lastDrawnItem.imageDataUrl}
                    label={lastDrawnItem.label}
                    accentHex={lastDrawnCol.hex}
                    fallbackText={String(lastDrawnItem.number)}
                    className="w-full h-full"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-semibold text-slate-500">
                    <span
                      className="font-mono-num font-bold text-sm"
                      style={{ color: lastDrawnCol.textHex }}
                    >
                      {lastDrawnItem.code}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{lastDrawnCol.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lastDrawnItem.subCategory}</span>
                  </div>
                  <h3 className="font-display text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
                    {lastDrawnItem.label}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-xl">
                    {lastDrawnItem.description}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center">
                <p className="text-base font-semibold text-slate-700">
                  {canControl
                    ? 'Click the center of the roulette wheel to pick your first item'
                    : 'Waiting for the host to spin the roulette wheel'}
                </p>
                <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
                  Each spin selects from the 1–{totalItems} ({wordDashed}) pool
                  and updates the Callout History below in real time.
                </p>
              </div>
            )}

            {/* Recent Draws Strip */}
            <div className="pt-4 border-t border-slate-100">
              <div className="text-xs font-semibold text-slate-500 mb-2.5">
                Previous Calls
              </div>
              {recentItems.length === 0 ? (
                <p className="text-xs text-slate-400">
                  No previous calls yet in this round.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                  {recentItems.map((item) => {
                    const col = columnsMeta[item.colIndex];
                    return (
                      <div
                        key={item.number}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-2 flex flex-col items-center text-center"
                      >
                        <span
                          className="font-mono-num text-[10px] font-bold"
                          style={{ color: col?.textHex ?? '#0F294A' }}
                        >
                          {item.code}
                        </span>
                        <SafetySignGraphic
                          iconKey={item.iconKey}
                          imageDataUrl={item.imageDataUrl}
                          label={item.label}
                          accentHex={col?.hex}
                          fallbackText={String(item.number)}
                          className="w-9 h-9 my-1"
                        />
                        <span className="text-[11px] font-semibold text-slate-800 line-clamp-1">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Winning Pattern Selector */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Active Winning Pattern
              </h3>
              <span className="text-xs text-slate-500">
                {winPatternMeta[winPattern].description}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(Object.keys(winPatternMeta) as WinPattern[]).map((key) => {
                const meta = winPatternMeta[key];
                const active = winPattern === key;
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={!canControl}
                    onClick={() => canControl && onWinPatternChange(key)}
                    className={`p-2.5 rounded-xl border text-left transition-colors flex items-center gap-3 ${
                      canControl ? 'cursor-pointer' : 'cursor-default'
                    } ${
                      active
                        ? 'border-[#0F294A] bg-slate-50'
                        : canControl
                        ? 'border-slate-200 bg-white hover:bg-slate-50'
                        : 'border-slate-100 bg-slate-50/40 opacity-60'
                    }`}
                  >
                    <div
                      className="grid gap-0.5 shrink-0"
                      style={{
                        gridTemplateColumns: `repeat(${columnsMeta.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {meta.previewGrid.flatMap((row, r) =>
                        row.map((on, c) => (
                          <span
                            key={`${r}-${c}`}
                            className={`w-1.5 h-1.5 rounded-[1px] ${
                              on ? 'bg-[#0F294A]' : 'bg-slate-200'
                            }`}
                          />
                        ))
                      )}
                    </div>
                    <span className="text-xs font-semibold text-slate-900 leading-tight">
                      {meta.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Callout History Board (Called Items Only, Grouped by Active Columns) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Callout History Board ({wordDashed})
            </h2>
            <p className="text-xs text-slate-500">
              Only called-out items appear below in their {wordDashed} columns
              for easy verification against printed cards.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {canControl && (
              <button
                type="button"
                onClick={() => setShowUncalledPicker((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
              >
                {showUncalledPicker ? (
                  <>
                    <EyeOff className="w-3.5 h-3.5" />
                    Show Called Only
                  </>
                ) : (
                  <>
                    <Eye className="w-3.5 h-3.5" />
                    Manual Call / All {totalItems}
                  </>
                )}
              </button>
            )}
            <span className="text-xs font-mono-num text-slate-600 whitespace-nowrap">
              {drawnNumbers.length} called · {totalItems - drawnNumbers.length}{' '}
              left
            </span>
          </div>
        </div>

        <div className={`grid ${historyGridClass} gap-3 items-start`}>
          {columnsMeta.map((col) => {
            const allColItems = items
              .filter((i) => i.colIndex === col.colIndex)
              .sort((a, b) => a.number - b.number);
            const calledColItems = allColItems.filter((i) =>
              drawnSet.has(i.number)
            );
            const visibleColItems =
              canControl && showUncalledPicker ? allColItems : calledColItems;

            return (
              <div key={col.colIndex} className="space-y-2 min-w-0">
                <div
                  className="rounded-lg px-2.5 h-10 text-white flex items-center justify-between gap-1"
                  style={{ backgroundColor: col.hex }}
                >
                  <span className="font-display text-base font-extrabold leading-none truncate">
                    {col.letter} · {col.title}
                  </span>
                  <span className="font-mono-num text-[11px] opacity-90 shrink-0">
                    {calledColItems.length}/{col.itemCount}
                  </span>
                </div>

                {visibleColItems.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-6 px-2 text-center text-[11px] text-slate-400">
                    No {col.letter} calls yet
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    {visibleColItems.map((item) => {
                      const isDrawn = drawnSet.has(item.number);
                      const isLatest = lastDrawnItem?.number === item.number;
                      return (
                        <div
                          key={item.number}
                          className={`rounded-lg border px-2 py-1.5 flex items-center gap-2 transition-colors ${
                            isLatest
                              ? 'border-slate-900 bg-amber-50 font-bold text-slate-900'
                              : isDrawn
                              ? 'border-emerald-200 bg-emerald-50/60 text-slate-900 font-semibold'
                              : 'border-slate-200 bg-white text-slate-500'
                          }`}
                        >
                          <div className="w-8 h-8 rounded bg-white border border-slate-200 flex items-center justify-center shrink-0 p-0.5 overflow-hidden">
                            <SafetySignGraphic
                              iconKey={item.iconKey}
                              imageDataUrl={item.imageDataUrl}
                              label={item.label}
                              accentHex={col.hex}
                              fallbackText={String(item.number)}
                              className="w-full h-full"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="font-mono-num text-[10px] font-bold leading-none text-slate-500">
                              {item.code}
                            </div>
                            <div className="text-xs leading-tight truncate mt-0.5">
                              {item.label}
                            </div>
                          </div>
                          {canControl && (
                            <button
                              type="button"
                              onClick={() => onToggleManualNumber(item.number)}
                              title={
                                isDrawn
                                  ? `Remove ${item.label} from callout history`
                                  : `Manually mark ${item.label} as called`
                              }
                              className="text-slate-400 hover:text-slate-700 p-0.5 rounded cursor-pointer shrink-0"
                            >
                              {isDrawn ? (
                                <X className="w-3.5 h-3.5" />
                              ) : (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
