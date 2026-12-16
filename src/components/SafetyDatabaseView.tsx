import React, { useMemo, useState } from 'react';
import {
  ImagePlus,
  LayoutGrid,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ALL_SAFETY_ICON_TEMPLATES,
  SAFETY_ICON_CATEGORIES,
  SafetyIconTemplate,
} from '../data/safetyDatabase';
import { BingoColumnMeta, BingoItem } from '../types/safety';
import { compressImageFile, labelFromFilename } from '../utils/imageUpload';
import { SafetySignGraphic } from './SafetySignGraphic';

interface SafetyDatabaseViewProps {
  items: BingoItem[];
  columnsMeta: BingoColumnMeta[];
  onUpdateItem: (
    number: number,
    patch: Partial<
      Pick<BingoItem, 'label' | 'description' | 'iconKey' | 'imageDataUrl'>
    >
  ) => Promise<void>;
  onResetDefaults: () => Promise<void>;
}

export const SafetyDatabaseView: React.FC<SafetyDatabaseViewProps> = ({
  items,
  columnsMeta,
  onUpdateItem,
  onResetDefaults,
}) => {
  const [selectedCol, setSelectedCol] = useState<number>(-1); // -1 = ALL
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNumber, setEditingNumber] = useState<number | null>(null);
  const [draftLabel, setDraftLabel] = useState('');
  const [draftDescription, setDraftDescription] = useState('');
  const [uploadingId, setUploadingId] = useState<number | 'bulk' | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // 110 Safety Icon Template Library modal state
  const [templateTargetItem, setTemplateTargetItem] =
    useState<BingoItem | null>(null);
  const [showGalleryOnly, setShowGalleryOnly] = useState(false);
  const [templateCategory, setTemplateCategory] = useState<string>('all');
  const [templateSearch, setTemplateSearch] = useState('');
  const [applyTemplateText, setApplyTemplateText] = useState(true);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items
      .filter((item) => {
        if (selectedCol !== -1 && item.colIndex !== selectedCol) {
          return false;
        }
        if (!q) return true;
        return (
          item.label.toLowerCase().includes(q) ||
          item.code.toLowerCase().includes(q) ||
          item.subCategory.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          String(item.number) === q
        );
      })
      .sort((a, b) => a.number - b.number);
  }, [items, selectedCol, searchQuery]);

  const filteredTemplates = useMemo(() => {
    const q = templateSearch.trim().toLowerCase();
    return ALL_SAFETY_ICON_TEMPLATES.filter((t) => {
      if (templateCategory !== 'all' && t.categoryId !== templateCategory) {
        return false;
      }
      if (!q) return true;
      return (
        t.label.toLowerCase().includes(q) ||
        t.subCategory.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [templateCategory, templateSearch]);

  const startEdit = (item: BingoItem) => {
    setEditingNumber(item.number);
    setDraftLabel(item.label);
    setDraftDescription(item.description);
  };

  const saveEdit = async () => {
    if (editingNumber === null) return;
    await onUpdateItem(editingNumber, {
      label: draftLabel.trim() || 'Bingo Item',
      description: draftDescription.trim(),
    });
    setEditingNumber(null);
  };

  const handleSelectTemplate = async (template: SafetyIconTemplate) => {
    if (!templateTargetItem) return;
    const targetNum = templateTargetItem.number;
    setTemplateTargetItem(null);
    setUploadingId(targetNum);
    try {
      await onUpdateItem(targetNum, {
        iconKey: template.iconKey,
        imageDataUrl: '',
        ...(applyTemplateText
          ? { label: template.label, description: template.description }
          : {}),
      });
    } finally {
      setUploadingId(null);
    }
  };

  const handleSingleImageUpload = async (item: BingoItem, file: File | null) => {
    if (!file) return;
    setUploadError(null);
    setUploadingId(item.number);
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 220,
        maxHeight: 220,
        quality: 0.82,
        maxChars: 80000,
      });
      await onUpdateItem(item.number, { imageDataUrl: dataUrl });
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Failed to upload item image.'
      );
    } finally {
      setUploadingId(null);
    }
  };

  const handleBulkUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    setUploadingId('bulk');
    try {
      const targetItems =
        selectedCol === -1
          ? [...items].sort((a, b) => a.number - b.number)
          : items
              .filter((i) => i.colIndex === selectedCol)
              .sort((a, b) => a.number - b.number);

      const fileArr = Array.from(files).slice(0, targetItems.length);
      for (let i = 0; i < fileArr.length; i++) {
        const file = fileArr[i];
        const target = targetItems[i];
        const dataUrl = await compressImageFile(file, {
          maxWidth: 220,
          maxHeight: 220,
          quality: 0.8,
          maxChars: 75000,
        });
        await onUpdateItem(target.number, {
          label: labelFromFilename(file.name),
          imageDataUrl: dataUrl,
        });
      }
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Bulk image upload failed.'
      );
    } finally {
      setUploadingId(null);
    }
  };

  const activeColMeta =
    selectedCol >= 0 ? columnsMeta[selectedCol] ?? null : null;
  const isModalOpen = Boolean(templateTargetItem) || showGalleryOnly;

  return (
    <div className="space-y-6">
      {/* Header & Search Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              1–{items.length} Items &amp; Icon Designs
            </h1>
            <p className="text-sm text-slate-600 mt-0.5">
              Assign any of the {ALL_SAFETY_ICON_TEMPLATES.length} built-in
              safety icon templates, edit clues, or upload your own PNG/JPG
              artwork per square or in bulk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setTemplateTargetItem(null);
                setShowGalleryOnly(true);
                setTemplateCategory('all');
                setTemplateSearch('');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#0F294A]" />
              Browse {ALL_SAFETY_ICON_TEMPLATES.length} Safety Templates
            </button>

            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F294A] text-white text-xs font-semibold hover:bg-[#173d6e] cursor-pointer whitespace-nowrap">
              <Upload className="w-3.5 h-3.5" />
              {uploadingId === 'bulk'
                ? 'Uploading Images...'
                : activeColMeta
                ? `Bulk Upload to ${activeColMeta.letter} (${activeColMeta.shortTitle})`
                : 'Bulk Upload Images'}
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp,image/gif"
                className="sr-only"
                onChange={(e) => {
                  void handleBulkUpload(e.target.files);
                  e.target.value = '';
                }}
              />
            </label>

            <button
              type="button"
              onClick={() => void onResetDefaults()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Custom Items
            </button>
          </div>
        </div>

        {uploadError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
            {uploadError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setSelectedCol(-1)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                selectedCol === -1
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All {items.length}
            </button>
            {columnsMeta.map((col) => (
              <button
                key={col.colIndex}
                type="button"
                onClick={() => setSelectedCol(col.colIndex)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                  selectedCol === col.colIndex
                    ? 'text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                style={
                  selectedCol === col.colIndex
                    ? { backgroundColor: col.hex }
                    : undefined
                }
              >
                {col.letter} · {col.shortTitle} ({col.range[0]}–{col.range[1]})
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search item, number..."
              className="w-full pl-9 pr-8 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-2 focus:outline-[#0F294A]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No items match &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCol(-1);
            }}
            className="mt-3 text-xs font-semibold text-[#16538E] hover:underline cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => {
            const colMeta = columnsMeta[item.colIndex];
            const isEditing = editingNumber === item.number;

            return (
              <div
                key={item.number}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <span
                        className="font-mono-num font-bold"
                        style={{ color: colMeta?.textHex ?? '#0F294A' }}
                      >
                        {item.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.subCategory}</span>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setShowGalleryOnly(false);
                          setTemplateTargetItem(item);
                          setTemplateCategory('all');
                          setTemplateSearch('');
                        }}
                        title={`Choose from ${ALL_SAFETY_ICON_TEMPLATES.length} safety icon templates`}
                        className="text-slate-400 hover:text-[#0F294A] p-1 rounded cursor-pointer"
                      >
                        <LayoutGrid className="w-3.5 h-3.5" />
                      </button>
                      <label
                        title="Upload custom image for this item"
                        className="text-slate-400 hover:text-[#0F294A] p-1 rounded cursor-pointer"
                      >
                        <ImagePlus className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          className="sr-only"
                          onChange={(e) => {
                            void handleSingleImageUpload(
                              item,
                              e.target.files?.[0] ?? null
                            );
                            e.target.value = '';
                          }}
                        />
                      </label>
                      {item.imageDataUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            void onUpdateItem(item.number, {
                              imageDataUrl: '',
                            })
                          }
                          title="Remove uploaded image"
                          className="text-slate-400 hover:text-red-600 p-1 rounded cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {!isEditing && (
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          className="text-slate-400 hover:text-slate-700 p-1 rounded cursor-pointer"
                          title={`Edit ${item.label}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Sign Graphic + Title */}
                  <div className="flex items-center gap-3.5 mt-3">
                    <div
                      className="w-16 h-16 rounded-xl border-2 bg-white flex items-center justify-center shrink-0 p-1 overflow-hidden"
                      style={{ borderColor: colMeta?.borderHex ?? '#CBD5E1' }}
                    >
                      {uploadingId === item.number ? (
                        <span className="text-[10px] font-semibold text-slate-400">
                          Saving...
                        </span>
                      ) : (
                        <SafetySignGraphic
                          iconKey={item.iconKey}
                          imageDataUrl={item.imageDataUrl}
                          label={item.label}
                          accentHex={colMeta?.hex}
                          fallbackText={String(item.number)}
                          className="w-full h-full"
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      {isEditing ? (
                        <input
                          type="text"
                          value={draftLabel}
                          maxLength={60}
                          onChange={(e) => setDraftLabel(e.target.value)}
                          className="w-full px-2.5 py-1 rounded border border-slate-300 text-sm font-bold text-slate-900"
                        />
                      ) : (
                        <h3 className="text-base font-bold text-slate-900 leading-tight">
                          {item.label}
                        </h3>
                      )}
                      <p className="text-xs text-slate-500 mt-0.5">
                        Column {item.letter} · {colMeta?.shortTitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Callout description or edit controls */}
                {isEditing ? (
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <textarea
                      rows={2}
                      maxLength={240}
                      value={draftDescription}
                      onChange={(e) => setDraftDescription(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 text-xs text-slate-800"
                    />
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingNumber(null)}
                        className="px-2.5 py-1 rounded text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => void saveEdit()}
                        className="px-3 py-1 rounded bg-[#0F294A] text-white text-xs font-semibold hover:bg-[#173d6e] cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    {item.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 110 Safety Icon Template Picker / Gallery Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Safety Icon Template Library"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {templateTargetItem
                    ? `Pick Safety Icon Template for ${templateTargetItem.code} (${templateTargetItem.label})`
                    : `Safety Bingo Icon Templates (${ALL_SAFETY_ICON_TEMPLATES.length} Designs)`}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {templateTargetItem
                    ? 'Click any icon design below to apply it immediately to this Bingo square.'
                    : 'Click the template grid icon on any square in your deck to assign any of these 110 built-in vector designs.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTemplateTargetItem(null);
                  setShowGalleryOnly(false);
                }}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                aria-label="Close template library"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Filters + Search */}
            <div className="px-6 py-3.5 border-b border-slate-100 bg-slate-50/70 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTemplateCategory('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      templateCategory === 'all'
                        ? 'bg-[#0F294A] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    All ({ALL_SAFETY_ICON_TEMPLATES.length})
                  </button>
                  {SAFETY_ICON_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setTemplateCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        templateCategory === cat.id
                          ? 'text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                      style={
                        templateCategory === cat.id
                          ? { backgroundColor: cat.hex }
                          : undefined
                      }
                    >
                      {cat.label} ({cat.bank.length})
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-56">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={templateSearch}
                    onChange={(e) => setTemplateSearch(e.target.value)}
                    placeholder="Filter 110 designs..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-900"
                  />
                </div>
              </div>

              {templateTargetItem && (
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyTemplateText}
                    onChange={(e) => setApplyTemplateText(e.target.checked)}
                    className="w-3.5 h-3.5 rounded accent-[#0F294A]"
                  />
                  Also update item title &amp; callout clue from selected template
                </label>
              )}
            </div>

            {/* 110 Templates Grid */}
            <div className="p-6 overflow-y-auto flex-1">
              {filteredTemplates.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  No icon templates match &ldquo;{templateSearch}&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                  {filteredTemplates.map((tpl) => {
                    const isCurrent =
                      templateTargetItem?.iconKey === tpl.iconKey &&
                      !templateTargetItem?.imageDataUrl;
                    return (
                      <button
                        key={tpl.iconKey}
                        type="button"
                        disabled={!templateTargetItem}
                        onClick={() => void handleSelectTemplate(tpl)}
                        className={`rounded-xl border-2 p-2.5 flex flex-col items-center text-center gap-1.5 transition-all bg-white ${
                          templateTargetItem
                            ? 'cursor-pointer hover:scale-[1.02] hover:shadow-sm'
                            : 'cursor-default'
                        } ${
                          isCurrent
                            ? 'ring-2 ring-[#0F294A] ring-offset-1'
                            : ''
                        }`}
                        style={{ borderColor: tpl.hex }}
                      >
                        <div className="w-16 h-16 flex items-center justify-center p-0.5">
                          <SafetySignGraphic
                            iconKey={tpl.iconKey}
                            label={tpl.label}
                            accentHex={tpl.hex}
                            className="w-full h-full"
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-900 leading-tight line-clamp-2">
                          {tpl.label}
                        </span>
                        <span
                          className="text-[9px] font-semibold uppercase tracking-wide"
                          style={{ color: tpl.hex }}
                        >
                          {tpl.categoryLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
