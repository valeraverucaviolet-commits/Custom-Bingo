import React from 'react';
import { Check } from 'lucide-react';
import {
  BingoCardData,
  BingoCell,
  BingoColumnMeta,
  BingoDeckConfig,
  CardDesignAssets,
} from '../types/safety';
import { SafetySignGraphic } from './SafetySignGraphic';

interface SafetyBingoCardProps {
  card: BingoCardData;
  deck: BingoDeckConfig;
  columnsMeta: BingoColumnMeta[];
  designAssets?: CardDesignAssets;
  showCodes?: boolean;
  compact?: boolean;
  print4Up?: boolean;
  markedCells?: Set<string>;
  winningCells?: Set<string>;
  onCellClick?: (cell: BingoCell) => void;
  interactive?: boolean;
}

export const SafetyBingoCard: React.FC<SafetyBingoCardProps> = ({
  card,
  deck,
  columnsMeta,
  designAssets,
  showCodes = false,
  compact = false,
  print4Up = false,
  markedCells,
  winningCells,
  onCellClick,
  interactive = false,
}) => {
  const isDense = compact || print4Up;
  const colCount = columnsMeta.length;
  const isWideCols = colCount >= 6;
  const isUltraDense = colCount >= 7 || card.rows >= 7;

  // Build smooth multi-stop legend bar gradient dynamically from active column colors
  const legendGradient =
    columnsMeta.length > 0
      ? `linear-gradient(90deg, ${columnsMeta
          .map((col, i) => {
            const start = Math.round((i / columnsMeta.length) * 100);
            const end = Math.round(((i + 1) / columnsMeta.length) * 100);
            return `${col.hex} ${start}%, ${col.hex} ${end}%`;
          })
          .join(', ')})`
      : deck.accentHex;

  return (
    <div
      className={`relative bg-white border border-slate-300 shadow-sm overflow-hidden select-none flex flex-col ${
        print4Up ? 'rounded-lg h-full' : compact ? 'rounded-xl' : 'rounded-2xl'
      }`}
    >
      {/* Optional Uploaded Card Background Design */}
      {designAssets?.backgroundDataUrl && (
        <img
          src={designAssets.backgroundDataUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
      )}

      {/* Top Decorative Stripe */}
      {deck.topStripeStyle === 'hazard' && (
        <div
          className={`relative z-10 shrink-0 ${
            print4Up
              ? 'h-1.5 hazard-stripes-sm'
              : compact
              ? 'h-2 hazard-stripes-sm'
              : 'h-3.5 hazard-stripes'
          }`}
        />
      )}
      {deck.topStripeStyle === 'solid' && (
        <div
          className={`relative z-10 shrink-0 ${
            print4Up ? 'h-1.5' : compact ? 'h-2' : 'h-3'
          }`}
          style={{ backgroundColor: deck.accentHex }}
        />
      )}

      {/* Top Title Banner */}
      <div
        className={`relative z-10 flex items-center justify-center gap-2.5 border-b-2 shrink-0 ${
          print4Up ? 'py-1 px-2' : compact ? 'py-1.5 px-3' : 'py-2.5 px-4'
        }`}
        style={{
          backgroundColor: deck.bannerBgHex,
          borderColor: deck.accentHex,
        }}
      >
        {designAssets?.logoDataUrl ? (
          <img
            src={designAssets.logoDataUrl}
            alt="Deck emblem"
            referrerPolicy="no-referrer"
            className={`object-contain shrink-0 ${
              print4Up ? 'w-4 h-4' : compact ? 'w-5 h-5' : 'w-8 h-8'
            }`}
          />
        ) : deck.topStripeStyle === 'hazard' ? (
          <ShieldEmblem
            className={print4Up ? 'w-4 h-4' : compact ? 'w-5 h-5' : 'w-7 h-7'}
          />
        ) : null}

        <h2
          className={`font-display font-extrabold tracking-wide uppercase leading-none truncate ${
            print4Up ? 'text-xl' : compact ? 'text-2xl' : 'text-4xl'
          }`}
          style={{ color: deck.bannerTextHex }}
        >
          {deck.deckTitle}
        </h2>

        {designAssets?.logoDataUrl ? (
          <img
            src={designAssets.logoDataUrl}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`object-contain shrink-0 ${
              print4Up ? 'w-4 h-4' : compact ? 'w-5 h-5' : 'w-8 h-8'
            }`}
          />
        ) : deck.topStripeStyle === 'hazard' ? (
          <ShieldEmblem
            className={print4Up ? 'w-4 h-4' : compact ? 'w-5 h-5' : 'w-7 h-7'}
          />
        ) : null}
      </div>

      {/* Subtitle Ribbon */}
      <div
        className={`relative z-10 text-white text-center font-semibold tracking-wider uppercase truncate shrink-0 ${
          print4Up
            ? 'text-[7px] py-0.5 px-1.5'
            : compact
            ? 'text-[9px] py-1 px-2'
            : 'text-xs py-1.5 px-3'
        }`}
        style={{ backgroundColor: deck.accentHex }}
      >
        CARD NO. {card.cardNumber} <span className="mx-1 opacity-60">·</span>{' '}
        {deck.eventTitle}
      </div>

      {/* Card Body */}
      <div
        className={`relative z-10 flex-1 min-h-0 flex flex-col ${
          print4Up ? 'p-1.5 gap-1' : compact ? 'p-2.5 gap-1.5' : 'p-3.5 gap-2'
        }`}
      >
        {/* Dynamic Column Headers (S-A-F-E-T-Y, B-I-N-G-O, or custom 3-8 letters) */}
        <div
          className={`grid shrink-0 ${
            print4Up
              ? 'gap-0.5'
              : compact
              ? 'gap-1'
              : isWideCols
              ? 'gap-1.5'
              : 'gap-2'
          }`}
          style={{
            gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
          }}
        >
          {columnsMeta.map((col) => (
            <div key={col.colIndex} className="flex flex-col items-center min-w-0">
              <div
                className={`rounded-full flex items-center justify-center text-white font-display font-extrabold shadow-xs border-2 border-white z-10 ${
                  print4Up
                    ? 'w-4.5 h-4.5 text-xs -mb-1.5'
                    : compact
                    ? 'w-6.5 h-6.5 text-base -mb-2'
                    : isWideCols
                    ? 'w-9 h-9 text-xl -mb-3'
                    : 'w-10 h-10 text-2xl -mb-3.5'
                }`}
                style={{ backgroundColor: col.hex }}
              >
                {col.letter}
              </div>
              <div
                className={`w-full rounded text-white font-bold text-center uppercase tracking-tight leading-none flex items-center justify-center overflow-hidden ${
                  print4Up
                    ? 'pt-2 pb-0.5 px-0.5 text-[5px] min-h-[18px]'
                    : compact
                    ? 'pt-2.5 pb-1 px-0.5 text-[6.5px] min-h-[24px]'
                    : isWideCols
                    ? 'pt-3.5 pb-1 px-0.5 text-[8.5px] min-h-[30px]'
                    : 'pt-4 pb-1.5 px-1 text-[9.5px] min-h-[34px]'
                }`}
                style={{ backgroundColor: col.hex }}
              >
                <span className="line-clamp-2">{col.title}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic N x M Grid */}
        <div
          className={`grid flex-1 min-h-0 ${
            print4Up
              ? 'gap-0.5'
              : compact
              ? 'gap-1'
              : isWideCols
              ? 'gap-1.5'
              : 'gap-2'
          }`}
          style={{
            gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${card.rows}, minmax(0, 1fr))`,
          }}
        >
          {card.grid.map((row) =>
            row.map((cell) => {
              const colMeta = columnsMeta[cell.col];
              const key = `${cell.row}-${cell.col}`;
              const isMarked =
                cell.isFree || (markedCells ? markedCells.has(key) : false);
              const isWin = winningCells ? winningCells.has(key) : false;

              return (
                <button
                  key={key}
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && onCellClick?.(cell)}
                  className={`relative w-full h-full min-h-0 overflow-hidden rounded-lg bg-white/95 flex flex-col items-center justify-between transition-transform ${
                    print4Up ? '' : 'aspect-square'
                  } ${
                    print4Up
                      ? 'p-0.5 border-[1.25px]'
                      : compact
                      ? 'p-1 border-[1.5px]'
                      : isUltraDense
                      ? 'p-0.5 border-[1.5px]'
                      : 'p-1 border-2'
                  } ${
                    interactive
                      ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900'
                      : 'cursor-default'
                  } ${
                    isWin
                      ? 'ring-2 ring-emerald-500 ring-offset-1 bg-emerald-50'
                      : isMarked && !cell.isFree
                      ? 'bg-slate-50'
                      : ''
                  }`}
                  style={{
                    borderColor: isWin
                      ? '#10B981'
                      : colMeta?.borderHex ?? '#CBD5E1',
                  }}
                >
                  {/* Optional Item Code overlaid cleanly in top-right */}
                  {showCodes && !cell.isFree && cell.item && (
                    <span
                      className={`absolute top-0.5 right-0.5 font-mono-num font-bold leading-none z-10 bg-white/90 px-0.5 rounded-xs ${
                        print4Up
                          ? 'text-[5px]'
                          : compact
                          ? 'text-[6.5px]'
                          : 'text-[8px]'
                      }`}
                      style={{ color: colMeta?.textHex ?? '#0F172A' }}
                    >
                      {cell.item.code}
                    </span>
                  )}

                  {cell.isFree ? (
                    <div className="flex-1 w-full h-full min-h-0 flex flex-col items-center justify-center">
                      <span
                        className={`font-display font-extrabold text-[#0F294A] leading-none uppercase shrink-0 ${
                          print4Up
                            ? 'text-[5.5px]'
                            : compact
                            ? 'text-[7.5px]'
                            : 'text-[10px]'
                        }`}
                      >
                        FREE
                      </span>
                      <div className="flex-1 min-h-0 w-full flex items-center justify-center p-0.5">
                        <SafetySignGraphic
                          iconKey="free-space"
                          imageDataUrl={designAssets?.freeSpaceDataUrl}
                          label="Free Space"
                          className="w-full h-full max-w-full max-h-full"
                        />
                      </div>
                      <span
                        className={`font-display font-extrabold text-[#128048] leading-none uppercase shrink-0 ${
                          print4Up
                            ? 'text-[5.5px]'
                            : compact
                            ? 'text-[7.5px]'
                            : 'text-[10px]'
                        }`}
                      >
                        SPACE
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 min-h-0 w-full flex items-center justify-center px-0.5 pt-0.5">
                        <SafetySignGraphic
                          iconKey={cell.item?.iconKey ?? ''}
                          imageDataUrl={cell.item?.imageDataUrl}
                          label={cell.item?.label}
                          accentHex={colMeta?.hex}
                          fallbackText={
                            cell.item ? String(cell.item.number) : ''
                          }
                          className="w-full h-full max-w-full max-h-full"
                        />
                      </div>
                      <span
                        className={`font-bold text-slate-900 text-center uppercase leading-[1.05] w-full line-clamp-2 shrink-0 ${
                          print4Up
                            ? isUltraDense
                              ? 'text-[4.2px] pb-0.5 px-0.5'
                              : isWideCols
                              ? 'text-[4.8px] pb-0.5 px-0.5'
                              : 'text-[5.8px] pb-0.5 px-0.5'
                            : compact
                            ? isUltraDense
                              ? 'text-[5.8px] pb-0.5'
                              : 'text-[7px] pb-0.5'
                            : isUltraDense
                            ? 'text-[7.5px] pb-0.5'
                            : isWideCols
                            ? 'text-[9px] pb-0.5'
                            : 'text-[10px] pb-0.5'
                        }`}
                      >
                        {cell.item?.label}
                      </span>
                    </>
                  )}

                  {/* Stamped Dauber Overlay */}
                  {isMarked && !cell.isFree && (
                    <div
                      className={`absolute inset-0 rounded-md flex items-center justify-center pointer-events-none ${
                        isWin ? 'bg-emerald-500/20' : 'bg-slate-900/12'
                      }`}
                    >
                      <div
                        className={`rounded-full flex items-center justify-center shadow-sm border-2 border-white ${
                          isDense ? 'w-5 h-5' : 'w-8 h-8'
                        }`}
                        style={{
                          backgroundColor: isWin
                            ? '#10B981'
                            : colMeta?.hex ?? '#0F294A',
                          opacity: 0.92,
                        }}
                      >
                        <Check
                          className={
                            isDense
                              ? 'w-3 h-3 text-white stroke-[3]'
                              : 'w-4 h-4 text-white stroke-[3]'
                          }
                        />
                      </div>
                    </div>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Bottom Color Legend & Slogan */}
      <div
        className={`relative z-10 shrink-0 ${
          print4Up ? 'px-1.5 pb-1' : compact ? 'px-2.5 pb-2' : 'px-3.5 pb-2.5'
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded text-white font-semibold ${
            print4Up
              ? 'text-[4.8px] py-0.5 px-1'
              : compact
              ? 'text-[6.5px] py-1 px-1.5'
              : 'text-[8.5px] py-1 px-2'
          }`}
          style={{ background: legendGradient }}
        >
          {columnsMeta.map((col, idx) => (
            <React.Fragment key={col.colIndex}>
              <span>{col.legendTitle}</span>
              {idx < columnsMeta.length - 1 && (
                <span aria-hidden="true" className="opacity-70">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
        <p
          className={`text-center font-bold tracking-widest text-slate-800 uppercase truncate ${
            print4Up
              ? 'text-[5.2px] mt-0.5'
              : compact
              ? 'text-[7px] mt-1'
              : 'text-[9.5px] mt-1'
          }`}
        >
          {deck.footerSlogan}
        </p>
      </div>
    </div>
  );
};

function ShieldEmblem({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 3 L27 7.5 V16 C27 23.5 16 29 16 29 C16 29 5 23.5 5 16 V7.5 Z"
        fill="#128048"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 10 H18 V14 H22 V18 H18 V22 H14 V18 H10 V14 H14 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
