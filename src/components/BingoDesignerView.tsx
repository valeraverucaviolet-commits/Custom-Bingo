import React, { useMemo, useState } from 'react';
import {
  Check,
  ImagePlus,
  Layers,
  Link2,
  Minus,
  Palette,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  ALL_SAFETY_ICON_TEMPLATES,
  buildDeckItems,
  CLASSIC_BINGO_5X15_PRESET,
  CUSTOM_PARTY_PRESET,
  deriveColumnMeta,
  ItemAssetOverride,
  PALETTE_SWATCHES,
  resolveColumnItemCount,
  SAFETY_110_PRESET,
  SAFETY_6X10_PRESET,
} from '../data/safetyDatabase';
import {
  BingoDeckConfig,
  CardDesignAssets,
  ColumnConfig,
  TopStripeStyle,
} from '../types/safety';
import { generateBingoCard } from '../utils/bingoEngine';
import { compressImageFile } from '../utils/imageUpload';
import { SafetyBingoCard } from './SafetyBingoCard';

interface BingoDesignerViewProps {
  deck: BingoDeckConfig;
  designAssets: CardDesignAssets;
  itemOverrides: Record<number, ItemAssetOverride>;
  batchSeed: number;
  onSaveDeck: (nextDeck: BingoDeckConfig, resetDrawn: boolean) => Promise<void>;
  onUploadDesignAsset: (
    slot: 'logo' | 'background' | 'freespace',
    dataUrl: string
  ) => Promise<void>;
  onClearDesignAsset: (
    slot: 'logo' | 'background' | 'freespace'
  ) => Promise<void>;
}

const MAX_ITEMS_PER_LETTER = 30;
const MIN_ITEMS_PER_LETTER = 3;

export const BingoDesignerView: React.FC<BingoDesignerViewProps> = ({
  deck,
  designAssets,
  itemOverrides,
  batchSeed,
  onSaveDeck,
  onUploadDesignAsset,
  onClearDesignAsset,
}) => {
  const [draft, setDraft] = useState<BingoDeckConfig>(deck);
  const [wordInput, setWordInput] = useState(() =>
    deck.columns.map((c) => c.letter).join('')
  );
  const [globalCountInput, setGlobalCountInput] = useState(() =>
    String(deck.itemsPerLetter)
  );
  const [matchRowsToWord, setMatchRowsToWord] = useState(
    () => deck.rowsPerCard === deck.columns.length
  );
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [uploadBusy, setUploadBusy] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  React.useEffect(() => {
    setDraft(deck);
    setWordInput(deck.columns.map((c) => c.letter).join(''));
    setGlobalCountInput(String(deck.itemsPerLetter));
    setMatchRowsToWord(deck.rowsPerCard === deck.columns.length);
  }, [deck]);

  const columnsMeta = useMemo(
    () => deriveColumnMeta(draft.columns, draft.itemsPerLetter),
    [draft.columns, draft.itemsPerLetter]
  );

  const previewItems = useMemo(
    () => buildDeckItems(draft.columns, draft.itemsPerLetter, itemOverrides),
    [draft.columns, draft.itemsPerLetter, itemOverrides]
  );

  const previewCard = useMemo(
    () =>
      generateBingoCard(
        1,
        previewItems,
        columnsMeta,
        draft.rowsPerCard,
        draft.hasFreeSpace,
        batchSeed
      ),
    [previewItems, columnsMeta, draft.rowsPerCard, draft.hasFreeSpace, batchSeed]
  );

  const totalItems = previewItems.length;
  const hasMixedCounts = useMemo(() => {
    const first = columnsMeta[0]?.itemCount ?? draft.itemsPerLetter;
    return columnsMeta.some((c) => c.itemCount !== first);
  }, [columnsMeta, draft.itemsPerLetter]);

  const hasUnsavedChanges = JSON.stringify(draft) !== JSON.stringify(deck);

  const applyUniformItemCount = (nextCount: number) => {
    const minNeeded = Math.max(MIN_ITEMS_PER_LETTER, draft.rowsPerCard);
    const clamped = Math.min(MAX_ITEMS_PER_LETTER, Math.max(minNeeded, nextCount));
    setGlobalCountInput(String(clamped));
    setDraft((prev) => ({
      ...prev,
      itemsPerLetter: clamped,
      columns: prev.columns.map((c) => ({ ...c, itemCount: clamped })),
    }));
  };

  const handleGlobalCountChange = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, '').slice(0, 2);
    setGlobalCountInput(digits);
    const parsed = parseInt(digits, 10);
    if (!Number.isNaN(parsed) && parsed >= draft.rowsPerCard && parsed <= MAX_ITEMS_PER_LETTER) {
      setDraft((prev) => ({
        ...prev,
        itemsPerLetter: parsed,
        columns: prev.columns.map((c) => ({ ...c, itemCount: parsed })),
      }));
    }
  };

  const handleGlobalCountBlur = () => {
    const parsed = parseInt(globalCountInput, 10);
    if (Number.isNaN(parsed)) {
      setGlobalCountInput(String(draft.itemsPerLetter));
      return;
    }
    applyUniformItemCount(parsed);
  };

  const handleWordChange = (raw: string) => {
    const cleaned = raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 8);
    setWordInput(cleaned);
    if (cleaned.length < 3) return;

    const letters = cleaned.split('');
    setDraft((prev) => {
      const nextRows = matchRowsToWord ? letters.length : prev.rowsPerCard;
      const nextDefaultCount = Math.max(prev.itemsPerLetter, nextRows);
      const nextCols: ColumnConfig[] = letters.map((letter, idx) => {
        const existing = prev.columns[idx];
        const colCount = Math.max(
          nextRows,
          existing?.itemCount ?? nextDefaultCount
        );
        return {
          letter,
          title: existing ? existing.title : `CATEGORY ${idx + 1}`,
          hex: existing
            ? existing.hex
            : PALETTE_SWATCHES[idx % PALETTE_SWATCHES.length],
          itemCount: Math.min(MAX_ITEMS_PER_LETTER, colCount),
        };
      });
      setGlobalCountInput(String(nextDefaultCount));
      return {
        ...prev,
        rowsPerCard: nextRows,
        itemsPerLetter: nextDefaultCount,
        columns: nextCols,
      };
    });
  };

  const handleRowsChange = (nextRows: number) => {
    const clampedRows = Math.min(8, Math.max(3, nextRows));
    setMatchRowsToWord(clampedRows === draft.columns.length);
    setDraft((prev) => {
      const nextDefault = Math.max(prev.itemsPerLetter, clampedRows);
      setGlobalCountInput(String(nextDefault));
      return {
        ...prev,
        rowsPerCard: clampedRows,
        itemsPerLetter: nextDefault,
        columns: prev.columns.map((c) => ({
          ...c,
          itemCount: Math.max(
            clampedRows,
            resolveColumnItemCount(c, prev.itemsPerLetter)
          ),
        })),
      };
    });
  };

  const handleToggleMatchRows = (checked: boolean) => {
    setMatchRowsToWord(checked);
    if (checked) {
      handleRowsChange(draft.columns.length);
    }
  };

  const updateColumn = (idx: number, patch: Partial<ColumnConfig>) => {
    setDraft((prev) => ({
      ...prev,
      columns: prev.columns.map((col, i) =>
        i === idx ? { ...col, ...patch } : col
      ),
    }));
  };

  const updateColumnItemCount = (idx: number, nextCount: number) => {
    const minNeeded = Math.max(MIN_ITEMS_PER_LETTER, draft.rowsPerCard);
    const clamped = Math.min(MAX_ITEMS_PER_LETTER, Math.max(minNeeded, nextCount));
    updateColumn(idx, { itemCount: clamped });
  };

  const applyPreset = (preset: BingoDeckConfig) => {
    setDraft(preset);
    setWordInput(preset.columns.map((c) => c.letter).join(''));
    setGlobalCountInput(String(preset.itemsPerLetter));
    setMatchRowsToWord(preset.rowsPerCard === preset.columns.length);
  };

  const handleSave = async () => {
    if (draft.columns.length < 3) return;
    setSaving(true);
    setSavedNotice(false);
    try {
      const prevPool = deriveColumnMeta(deck.columns, deck.itemsPerLetter).map(
        (c) => c.itemCount
      );
      const nextPool = columnsMeta.map((c) => c.itemCount);
      const structureChanged =
        draft.columns.length !== deck.columns.length ||
        JSON.stringify(prevPool) !== JSON.stringify(nextPool);

      await onSaveDeck(draft, structureChanged);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2400);
    } finally {
      setSaving(false);
    }
  };

  const handleDesignFileChange = async (
    slot: 'logo' | 'background' | 'freespace',
    file: File | null
  ) => {
    if (!file) return;
    setUploadError(null);
    setUploadBusy(slot);
    try {
      const dims =
        slot === 'background'
          ? { maxWidth: 640, maxHeight: 860, quality: 0.72, maxChars: 112000 }
          : { maxWidth: 260, maxHeight: 260, quality: 0.84, maxChars: 75000 };
      const dataUrl = await compressImageFile(file, dims);
      await onUploadDesignAsset(slot, dataUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Failed to upload design image.'
      );
    } finally {
      setUploadBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Custom Bingo Designer &amp; Templates
          </h1>
          <p className="text-sm text-slate-600 mt-0.5">
            Customize your header word (3–8 letters), sync rows to match your
            word, set custom item counts per letter (up to 30 each), or load all{' '}
            {ALL_SAFETY_ICON_TEMPLATES.length} built-in safety icon templates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Check className="w-4 h-4" />
              Live game updated
            </span>
          )}
          <button
            type="button"
            disabled={saving || !hasUnsavedChanges || draft.columns.length < 3}
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F294A] text-white text-sm font-semibold hover:bg-[#173d6e] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            {saving ? 'Publishing...' : 'Save & Publish Changes'}
          </button>
        </div>
      </div>

      {/* Quick Presets Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            id: 'safety-6x10',
            name: 'S-A-F-E-T-Y (6×6 · 60 items)',
            desc: '10 per letter across PPE, Green, Blue, Red, Yellow & Traffic',
            preset: SAFETY_6X10_PRESET,
          },
          {
            id: 'safety-110',
            name: 'Full 110 Safety Icons (S-A-F-E-T-Y)',
            desc: 'All 110 built-in icon templates (20 PPE + 18 per sign color)',
            preset: SAFETY_110_PRESET,
          },
          {
            id: 'bingo-5x15',
            name: 'Classic B-I-N-G-O (5×5 · 75)',
            desc: 'Traditional 15 items per letter with Center Free Space',
            preset: CLASSIC_BINGO_5X15_PRESET,
          },
          {
            id: 'custom-party',
            name: 'Celebration P-A-R-T-Y (5×5)',
            desc: 'Clean non-safety template ready for custom photos & themes',
            preset: CUSTOM_PARTY_PRESET,
          },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p.preset)}
            className="bg-white border border-slate-200 hover:border-[#0F294A] rounded-xl p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2"
          >
            <div>
              <div className="flex items-center gap-1">
                {p.preset.columns.map((c, idx) => (
                  <span
                    key={idx}
                    className="w-5 h-5 rounded-full text-[11px] font-display font-extrabold text-white flex items-center justify-center"
                    style={{ backgroundColor: c.hex }}
                  >
                    {c.letter}
                  </span>
                ))}
              </div>
              <h2 className="text-sm font-bold text-slate-900 mt-2.5 leading-snug">
                {p.name}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                {p.desc}
              </p>
            </div>
            <span className="text-xs font-semibold text-[#16538E]">
              Load Template
            </span>
          </button>
        ))}
      </div>

      {/* Main Split: Left Configuration Form, Right Live Card Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 space-y-6">
          {/* 1. Header Word, Rows & Items Per Letter */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0F294A]" />
                <h2 className="text-base font-bold text-slate-900">
                  1. Header Word, Card Grid &amp; Pool Size
                </h2>
              </div>
              <span className="text-xs font-mono-num font-semibold text-slate-500">
                Total pool: {totalItems} items
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Word Input */}
              <div>
                <label
                  htmlFor="header-word"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Header Word (3–8 Letters)
                </label>
                <input
                  id="header-word"
                  type="text"
                  value={wordInput}
                  maxLength={8}
                  onChange={(e) => handleWordChange(e.target.value)}
                  placeholder="SAFETY"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-base font-display font-extrabold tracking-widest uppercase text-slate-900 focus:outline-2 focus:outline-[#0F294A]"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  {draft.columns.length} columns active ({draft.columns.map((c) => c.letter).join('-')})
                </p>
              </div>

              {/* Rows per Card matching header word */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label
                    htmlFor="rows-per-card"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Rows per Card (3–8)
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#16538E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={matchRowsToWord}
                      onChange={(e) => handleToggleMatchRows(e.target.checked)}
                      className="w-3.5 h-3.5 rounded accent-[#0F294A]"
                    />
                    <Link2 className="w-3 h-3" />
                    Match header ({draft.columns.length})
                  </label>
                </div>

                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                  {[3, 4, 5, 6, 7, 8].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => handleRowsChange(r)}
                      className={`flex-1 py-1.5 rounded-md text-xs font-mono-num font-bold cursor-pointer transition-colors ${
                        draft.rowsPerCard === r
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>

                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.hasFreeSpace}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        hasFreeSpace: e.target.checked,
                      }))
                    }
                    className="w-3.5 h-3.5 rounded accent-[#0F294A]"
                  />
                  Include Center Free Space
                </label>
              </div>
            </div>

            {/* Set Items per Letter (Uniform Quick Control + Per-Letter Below) */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="items-per-letter"
                  className="text-xs font-semibold text-slate-700"
                >
                  Items per Letter (Set All Columns · {draft.rowsPerCard}–{MAX_ITEMS_PER_LETTER})
                </label>
                {hasMixedCounts && (
                  <span className="text-[11px] font-semibold text-[#16538E]">
                    Custom count per letter active below
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => applyUniformItemCount(draft.itemsPerLetter - 1)}
                    disabled={draft.itemsPerLetter <= draft.rowsPerCard}
                    aria-label="Decrease items per letter"
                    className="px-2.5 py-2 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <input
                    id="items-per-letter"
                    type="text"
                    inputMode="numeric"
                    value={globalCountInput}
                    onChange={(e) => handleGlobalCountChange(e.target.value)}
                    onBlur={handleGlobalCountBlur}
                    className="w-14 text-center py-1.5 text-sm font-mono-num font-bold text-slate-900 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => applyUniformItemCount(draft.itemsPerLetter + 1)}
                    disabled={draft.itemsPerLetter >= MAX_ITEMS_PER_LETTER}
                    aria-label="Increase items per letter"
                    className="px-2.5 py-2 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {[8, 10, 12, 15, 18, 20, 25, 30].map((n) => (
                    <button
                      key={n}
                      type="button"
                      disabled={n < draft.rowsPerCard}
                      onClick={() => applyUniformItemCount(n)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-mono-num font-semibold cursor-pointer disabled:opacity-35 ${
                        !hasMixedCounts && draft.itemsPerLetter === n
                          ? 'bg-[#0F294A] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Per-Column Category Titles, Individual Item Counts & Colors */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Per-Letter Categories, Item Counts &amp; Colors
                </span>
                <span className="text-[11px] text-slate-500">
                  Adjust any letter individually
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {columnsMeta.map((col, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 bg-slate-50/70"
                  >
                    <span
                      className="w-8 h-8 rounded-full text-white font-display text-lg font-extrabold flex items-center justify-center shrink-0"
                      style={{ backgroundColor: col.hex }}
                    >
                      {col.letter}
                    </span>
                    <div className="flex-1 min-w-0 space-y-1">
                      <input
                        type="text"
                        value={col.title}
                        maxLength={24}
                        onChange={(e) =>
                          updateColumn(idx, { title: e.target.value })
                        }
                        aria-label={`Category name for column ${col.letter}`}
                        className="w-full px-2 py-1 rounded border border-slate-300 bg-white text-xs font-semibold text-slate-900"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono-num text-slate-500">
                          #{col.range[0]}–{col.range[1]}
                        </span>
                        <div className="inline-flex items-center gap-1">
                          <span className="text-[10px] text-slate-500">Qty:</span>
                          <input
                            type="number"
                            min={draft.rowsPerCard}
                            max={MAX_ITEMS_PER_LETTER}
                            value={col.itemCount}
                            onChange={(e) => {
                              const parsed = parseInt(e.target.value, 10);
                              if (!Number.isNaN(parsed)) {
                                updateColumnItemCount(idx, parsed);
                              }
                            }}
                            aria-label={`Items count for column ${col.letter}`}
                            className="w-12 px-1.5 py-0.5 rounded border border-slate-300 bg-white text-[11px] font-mono-num font-bold text-slate-900 text-center"
                          />
                        </div>
                      </div>
                    </div>
                    <input
                      type="color"
                      value={col.hex}
                      onChange={(e) =>
                        updateColumn(idx, { hex: e.target.value })
                      }
                      aria-label={`Color for column ${col.letter}`}
                      className="w-8 h-8 rounded cursor-pointer border border-slate-300 bg-white p-0.5 shrink-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Card Branding & Uploaded Designs */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Palette className="w-4 h-4 text-[#0F294A]" />
              <h2 className="text-base font-bold text-slate-900">
                2. Card Theme &amp; Custom Design Uploads
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="deck-title"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Main Banner Title
                </label>
                <input
                  id="deck-title"
                  type="text"
                  maxLength={48}
                  value={draft.deckTitle}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, deckTitle: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="stripe-style"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Top Accent Trim
                </label>
                <select
                  id="stripe-style"
                  value={draft.topStripeStyle}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      topStripeStyle: e.target.value as TopStripeStyle,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white text-slate-900"
                >
                  <option value="hazard">Safety Hazard Stripes</option>
                  <option value="solid">Solid Accent Bar</option>
                  <option value="none">No Top Stripe</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="designer-subtitle"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Subtitle Ribbon
                </label>
                <input
                  id="designer-subtitle"
                  type="text"
                  maxLength={100}
                  value={draft.eventTitle}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, eventTitle: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="designer-footer"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Bottom Footer Slogan
                </label>
                <input
                  id="designer-footer"
                  type="text"
                  maxLength={100}
                  value={draft.footerSlogan}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      footerSlogan: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900"
                />
              </div>

              {/* Theme Color Pickers */}
              <div className="sm:col-span-2 flex flex-wrap items-center gap-5 pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="color"
                    value={draft.bannerBgHex}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        bannerBgHex: e.target.value,
                      }))
                    }
                    className="w-7 h-7 rounded border border-slate-300 cursor-pointer"
                  />
                  Banner Background
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="color"
                    value={draft.bannerTextHex}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        bannerTextHex: e.target.value,
                      }))
                    }
                    className="w-7 h-7 rounded border border-slate-300 cursor-pointer"
                  />
                  Banner Title Color
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <input
                    type="color"
                    value={draft.accentHex}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        accentHex: e.target.value,
                      }))
                    }
                    className="w-7 h-7 rounded border border-slate-300 cursor-pointer"
                  />
                  Ribbon &amp; Wheel Accent
                </label>
              </div>
            </div>

            {/* Custom Artwork Upload Slots */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="text-xs font-semibold text-slate-700">
                Upload Custom Card Artwork (PNG, JPG, WebP)
              </div>

              {uploadError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                  {uploadError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    {
                      slot: 'logo',
                      title: 'Header Logo',
                      desc: 'Replaces banner shields',
                      url: designAssets.logoDataUrl,
                    },
                    {
                      slot: 'background',
                      title: 'Card Background',
                      desc: 'Watermark/frame behind grid',
                      url: designAssets.backgroundDataUrl,
                    },
                    {
                      slot: 'freespace',
                      title: 'Free Space Icon',
                      desc: 'Custom center square art',
                      url: designAssets.freeSpaceDataUrl,
                    },
                  ] as const
                ).map((item) => (
                  <div
                    key={item.slot}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {item.desc}
                      </div>
                    </div>

                    {item.url ? (
                      <div className="h-16 rounded-lg border border-slate-200 bg-white flex items-center justify-center p-1 overflow-hidden">
                        <img
                          src={item.url}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="h-16 rounded-lg border border-dashed border-slate-300 bg-white/70 flex items-center justify-center text-[11px] text-slate-400">
                        Default design
                      </div>
                    )}

                    <div className="flex items-center gap-1.5">
                      <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap">
                        <ImagePlus className="w-3.5 h-3.5" />
                        {uploadBusy === item.slot
                          ? 'Uploading...'
                          : item.url
                          ? 'Replace'
                          : 'Upload'}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          className="sr-only"
                          onChange={(e) => {
                            void handleDesignFileChange(
                              item.slot,
                              e.target.files?.[0] ?? null
                            );
                            e.target.value = '';
                          }}
                        />
                      </label>
                      {item.url && (
                        <button
                          type="button"
                          onClick={() => void onClearDesignAsset(item.slot)}
                          title={`Remove ${item.title}`}
                          className="p-1.5 rounded-lg border border-slate-300 bg-white text-slate-500 hover:text-red-600 hover:border-red-200 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Live Card Preview */}
        <div className="xl:col-span-5 xl:sticky xl:top-20 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Live Card Preview
            </span>
            <span className="text-xs font-mono-num text-slate-500">
              {draft.columns.length} cols × {draft.rowsPerCard} rows ·{' '}
              {totalItems} items
            </span>
          </div>
          <SafetyBingoCard
            card={previewCard}
            deck={draft}
            columnsMeta={columnsMeta}
            designAssets={designAssets}
            showCodes
          />
          <p className="text-xs text-slate-500 px-1">
            Open <strong>Items &amp; Designs</strong> to pick from all{' '}
            {ALL_SAFETY_ICON_TEMPLATES.length} built-in safety icon templates or
            upload your own images per square.
          </p>
        </div>
      </div>
    </div>
  );
};
