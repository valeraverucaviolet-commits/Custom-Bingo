import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { LogIn, LogOut, Printer } from 'lucide-react';
import { BingoDesignerView } from './components/BingoDesignerView';
import { CardGeneratorView } from './components/CardGeneratorView';
import { RouletteCallerView } from './components/RouletteCallerView';
import { SafetyDatabaseView } from './components/SafetyDatabaseView';
import {
  buildDeckItems,
  deriveColumnMeta,
  ItemAssetOverride,
  SAFETY_6X10_PRESET,
} from './data/safetyDatabase';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from './firebase';
import {
  BingoDeckConfig,
  BingoItem,
  CardDesignAssets,
  ColumnConfig,
  TopStripeStyle,
  WinPattern,
} from './types/safety';

type AppTab = 'caller' | 'generator' | 'designer' | 'database';

const LIVE_GAME_DOC_PATH = 'games';
const LIVE_GAME_ID = 'live_v2';
const ASSETS_COLLECTION = 'bingoAssets';

interface LiveGameDoc extends BingoDeckConfig {
  drawnNumbers: number[];
  activeSpinTarget: number;
  activeSpinId: string;
  winPattern: WinPattern;
  colFilter: number;
  batchSeed: number;
  cardCount: number;
}

const DEFAULT_GAME_STATE: LiveGameDoc = {
  ...SAFETY_6X10_PRESET,
  drawnNumbers: [],
  activeSpinTarget: 0,
  activeSpinId: '',
  winPattern: 'line',
  colFilter: -1,
  batchSeed: 2026,
  cardCount: 100,
};

function readInitialTab(): AppTab {
  if (typeof window === 'undefined') return 'caller';
  const hash = window.location.hash.replace('#', '');
  if (
    hash === 'generator' ||
    hash === 'designer' ||
    hash === 'database' ||
    hash === 'caller'
  ) {
    return hash;
  }
  return 'caller';
}

function sanitizeColumns(raw: unknown): ColumnConfig[] {
  if (!Array.isArray(raw) || raw.length < 3 || raw.length > 8) {
    return SAFETY_6X10_PRESET.columns;
  }
  const parsed: ColumnConfig[] = [];
  for (let i = 0; i < raw.length; i++) {
    const entry = raw[i] as Partial<ColumnConfig> | null;
    const letter =
      typeof entry?.letter === 'string' && entry.letter.trim().length > 0
        ? entry.letter.trim().toUpperCase().slice(0, 1)
        : 'X';
    const title =
      typeof entry?.title === 'string' && entry.title.trim().length > 0
        ? entry.title.trim().slice(0, 24)
        : `CATEGORY ${i + 1}`;
    const hex =
      typeof entry?.hex === 'string' && /^#[0-9a-fA-F]{6}$/.test(entry.hex)
        ? entry.hex
        : '#1E3A5F';
    const col: ColumnConfig = { letter, title, hex };
    if (typeof entry?.itemCount === 'number' && Number.isFinite(entry.itemCount)) {
      col.itemCount = Math.min(30, Math.max(3, Math.trunc(entry.itemCount)));
    }
    parsed.push(col);
  }
  return parsed;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTabState] = useState<AppTab>(readInitialTab);
  const [gameDocExists, setGameDocExists] = useState(false);
  const [gameState, setGameState] = useState<LiveGameDoc>(DEFAULT_GAME_STATE);
  const [itemOverrides, setItemOverrides] = useState<
    Record<number, ItemAssetOverride>
  >({});
  const [designAssets, setDesignAssets] = useState<CardDesignAssets>({
    logoDataUrl: '',
    backgroundDataUrl: '',
    freeSpaceDataUrl: '',
  });
  const [existingAssetIds, setExistingAssetIds] = useState<Set<string>>(
    () => new Set()
  );

  const canControl = Boolean(user && user.emailVerified);

  const setActiveTab = (tab: AppTab) => {
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${tab}`);
    }
  };

  // 1. Auth Readiness Gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (!nextUser || !nextUser.emailVerified) {
        setActiveTabState('caller');
        if (
          typeof window !== 'undefined' &&
          window.location.hash !== '#caller'
        ) {
          window.history.replaceState(null, '', '#caller');
        }
      }
    });
    return unsubscribe;
  }, []);

  // 2. Real-time Firestore listener for live Bingo configuration & Roulette state
  useEffect(() => {
    const gameRef = doc(db, LIVE_GAME_DOC_PATH, LIVE_GAME_ID);
    const unsubscribe = onSnapshot(
      gameRef,
      (snap) => {
        if (!snap.exists()) {
          setGameDocExists(false);
          setGameState(DEFAULT_GAME_STATE);
          return;
        }
        setGameDocExists(true);
        const data = snap.data();
        const columns = sanitizeColumns(data.columns);
        const itemsPerLetter =
          typeof data.itemsPerLetter === 'number'
            ? Math.min(30, Math.max(3, Math.trunc(data.itemsPerLetter)))
            : SAFETY_6X10_PRESET.itemsPerLetter;
        const rowsPerCard =
          typeof data.rowsPerCard === 'number'
            ? Math.min(8, Math.max(3, Math.trunc(data.rowsPerCard)))
            : SAFETY_6X10_PRESET.rowsPerCard;
        const totalCap = Math.min(
          240,
          deriveColumnMeta(columns, itemsPerLetter).reduce(
            (sum, c) => sum + c.itemCount,
            0
          )
        );

        setGameState({
          deckTitle:
            typeof data.deckTitle === 'string' && data.deckTitle.length > 0
              ? data.deckTitle
              : DEFAULT_GAME_STATE.deckTitle,
          eventTitle:
            typeof data.eventTitle === 'string' && data.eventTitle.length > 0
              ? data.eventTitle
              : DEFAULT_GAME_STATE.eventTitle,
          footerSlogan:
            typeof data.footerSlogan === 'string' &&
            data.footerSlogan.length > 0
              ? data.footerSlogan
              : DEFAULT_GAME_STATE.footerSlogan,
          bannerBgHex:
            typeof data.bannerBgHex === 'string' &&
            /^#[0-9a-fA-F]{6}$/.test(data.bannerBgHex)
              ? data.bannerBgHex
              : DEFAULT_GAME_STATE.bannerBgHex,
          bannerTextHex:
            typeof data.bannerTextHex === 'string' &&
            /^#[0-9a-fA-F]{6}$/.test(data.bannerTextHex)
              ? data.bannerTextHex
              : DEFAULT_GAME_STATE.bannerTextHex,
          accentHex:
            typeof data.accentHex === 'string' &&
            /^#[0-9a-fA-F]{6}$/.test(data.accentHex)
              ? data.accentHex
              : DEFAULT_GAME_STATE.accentHex,
          topStripeStyle: ['hazard', 'solid', 'none'].includes(
            data.topStripeStyle
          )
            ? (data.topStripeStyle as TopStripeStyle)
            : 'hazard',
          columns,
          itemsPerLetter,
          rowsPerCard,
          hasFreeSpace:
            typeof data.hasFreeSpace === 'boolean' ? data.hasFreeSpace : false,
          drawnNumbers: Array.isArray(data.drawnNumbers)
            ? data.drawnNumbers.filter(
                (n): n is number =>
                  typeof n === 'number' && n >= 1 && n <= totalCap
              )
            : [],
          activeSpinTarget:
            typeof data.activeSpinTarget === 'number'
              ? data.activeSpinTarget
              : 0,
          activeSpinId:
            typeof data.activeSpinId === 'string' ? data.activeSpinId : '',
          winPattern: ['line', 'four-corners', 'x-pattern', 'blackout'].includes(
            data.winPattern
          )
            ? (data.winPattern as WinPattern)
            : 'line',
          colFilter:
            typeof data.colFilter === 'number' &&
            data.colFilter >= -1 &&
            data.colFilter < columns.length
              ? data.colFilter
              : -1,
          batchSeed:
            typeof data.batchSeed === 'number' ? data.batchSeed : 2026,
          cardCount:
            typeof data.cardCount === 'number' ? data.cardCount : 100,
        });
      },
      (error) => {
        handleFirestoreError(
          error,
          OperationType.GET,
          `${LIVE_GAME_DOC_PATH}/${LIVE_GAME_ID}`
        );
      }
    );
    return unsubscribe;
  }, []);

  // 3. Real-time Firestore listener for custom uploaded designs & item overrides
  useEffect(() => {
    const q = query(
      collection(db, ASSETS_COLLECTION),
      where('isPublic', '==', true),
      limit(250)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const nextItems: Record<number, ItemAssetOverride> = {};
        const nextDesigns: CardDesignAssets = {
          logoDataUrl: '',
          backgroundDataUrl: '',
          freeSpaceDataUrl: '',
        };
        const ids = new Set<string>();

        snapshot.forEach((docSnap) => {
          ids.add(docSnap.id);
          const data = docSnap.data();
          if (data.kind === 'design') {
            const url =
              typeof data.imageDataUrl === 'string' ? data.imageDataUrl : '';
            if (docSnap.id === 'design-logo') nextDesigns.logoDataUrl = url;
            if (docSnap.id === 'design-background')
              nextDesigns.backgroundDataUrl = url;
            if (docSnap.id === 'design-freespace')
              nextDesigns.freeSpaceDataUrl = url;
          } else if (data.kind === 'item' && typeof data.number === 'number') {
            nextItems[data.number] = {
              label: typeof data.label === 'string' ? data.label : '',
              description:
                typeof data.description === 'string' ? data.description : '',
              iconKey: typeof data.iconKey === 'string' ? data.iconKey : '',
              imageDataUrl:
                typeof data.imageDataUrl === 'string' ? data.imageDataUrl : '',
            };
          }
        });

        setExistingAssetIds(ids);
        setItemOverrides(nextItems);
        setDesignAssets(nextDesigns);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, ASSETS_COLLECTION);
      }
    );
    return unsubscribe;
  }, []);

  const deckConfig: BingoDeckConfig = useMemo(
    () => ({
      deckTitle: gameState.deckTitle,
      eventTitle: gameState.eventTitle,
      footerSlogan: gameState.footerSlogan,
      bannerBgHex: gameState.bannerBgHex,
      bannerTextHex: gameState.bannerTextHex,
      accentHex: gameState.accentHex,
      topStripeStyle: gameState.topStripeStyle,
      columns: gameState.columns,
      itemsPerLetter: gameState.itemsPerLetter,
      rowsPerCard: gameState.rowsPerCard,
      hasFreeSpace: gameState.hasFreeSpace,
    }),
    [gameState]
  );

  const columnsMeta = useMemo(
    () => deriveColumnMeta(gameState.columns, gameState.itemsPerLetter),
    [gameState.columns, gameState.itemsPerLetter]
  );

  const items: BingoItem[] = useMemo(
    () =>
      buildDeckItems(
        gameState.columns,
        gameState.itemsPerLetter,
        itemOverrides
      ),
    [gameState.columns, gameState.itemsPerLetter, itemOverrides]
  );

  // Persist game state patch strictly matching firestore.rules
  const persistGamePatch = async (patch: Partial<LiveGameDoc>) => {
    if (!user || !user.emailVerified) return;
    const gameRef = doc(db, LIVE_GAME_DOC_PATH, LIVE_GAME_ID);
    const path = `${LIVE_GAME_DOC_PATH}/${LIVE_GAME_ID}`;

    const mergedColumns = sanitizeColumns(patch.columns ?? gameState.columns);
    const mergedItemsPerLetter = Math.min(
      30,
      Math.max(3, Math.trunc(patch.itemsPerLetter ?? gameState.itemsPerLetter))
    );
    const mergedRowsPerCard = Math.min(
      8,
      Math.max(3, Math.trunc(patch.rowsPerCard ?? gameState.rowsPerCard))
    );
    const maxNumber = Math.min(
      240,
      deriveColumnMeta(mergedColumns, mergedItemsPerLetter).reduce(
        (sum, c) => sum + c.itemCount,
        0
      )
    );

    const merged: LiveGameDoc = {
      deckTitle:
        (patch.deckTitle ?? gameState.deckTitle).trim().slice(0, 48) ||
        DEFAULT_GAME_STATE.deckTitle,
      eventTitle:
        (patch.eventTitle ?? gameState.eventTitle).trim().slice(0, 100) ||
        DEFAULT_GAME_STATE.eventTitle,
      footerSlogan:
        (patch.footerSlogan ?? gameState.footerSlogan).trim().slice(0, 100) ||
        DEFAULT_GAME_STATE.footerSlogan,
      bannerBgHex: patch.bannerBgHex ?? gameState.bannerBgHex,
      bannerTextHex: patch.bannerTextHex ?? gameState.bannerTextHex,
      accentHex: patch.accentHex ?? gameState.accentHex,
      topStripeStyle: patch.topStripeStyle ?? gameState.topStripeStyle,
      columns: mergedColumns,
      itemsPerLetter: mergedItemsPerLetter,
      rowsPerCard: mergedRowsPerCard,
      hasFreeSpace: patch.hasFreeSpace ?? gameState.hasFreeSpace,
      drawnNumbers: (patch.drawnNumbers ?? gameState.drawnNumbers)
        .filter((n) => n >= 1 && n <= maxNumber)
        .slice(0, 240),
      activeSpinTarget: Math.min(
        maxNumber,
        Math.max(
          0,
          Math.trunc(patch.activeSpinTarget ?? gameState.activeSpinTarget)
        )
      ),
      activeSpinId: (patch.activeSpinId ?? gameState.activeSpinId).slice(0, 64),
      winPattern: patch.winPattern ?? gameState.winPattern,
      colFilter:
        (patch.colFilter ?? gameState.colFilter) >= mergedColumns.length
          ? -1
          : Math.max(-1, Math.trunc(patch.colFilter ?? gameState.colFilter)),
      batchSeed: Math.min(
        99999,
        Math.max(1000, Math.trunc(patch.batchSeed ?? gameState.batchSeed))
      ),
      cardCount: Math.min(
        200,
        Math.max(1, Math.trunc(patch.cardCount ?? gameState.cardCount))
      ),
    };

    try {
      if (!gameDocExists) {
        await setDoc(gameRef, {
          ...merged,
          hostUid: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        const updatePayload: Record<string, unknown> = {
          hostUid: user.uid,
          updatedAt: serverTimestamp(),
        };
        const keys = Object.keys(patch) as (keyof LiveGameDoc)[];
        for (const k of keys) {
          if (patch[k] !== undefined) {
            updatePayload[k] = merged[k];
          }
        }
        await updateDoc(gameRef, updatePayload);
      }
    } catch (error) {
      handleFirestoreError(
        error,
        gameDocExists ? OperationType.UPDATE : OperationType.CREATE,
        path
      );
    }
  };

  const handleStartSpin = (item: BingoItem, spinId: string) => {
    void persistGamePatch({
      activeSpinTarget: item.number,
      activeSpinId: spinId,
    });
  };

  const handleCompleteSpin = (item: BingoItem) => {
    const nextDrawn = gameState.drawnNumbers.includes(item.number)
      ? gameState.drawnNumbers
      : [...gameState.drawnNumbers, item.number];
    void persistGamePatch({
      drawnNumbers: nextDrawn,
      activeSpinTarget: 0,
      activeSpinId: '',
    });
  };

  const handleToggleManualNumber = (num: number) => {
    const nextDrawn = gameState.drawnNumbers.includes(num)
      ? gameState.drawnNumbers.filter((n) => n !== num)
      : [...gameState.drawnNumbers, num];
    void persistGamePatch({
      drawnNumbers: nextDrawn,
      activeSpinTarget: 0,
      activeSpinId: '',
    });
  };

  const handleResetGame = () => {
    void persistGamePatch({
      drawnNumbers: [],
      activeSpinTarget: 0,
      activeSpinId: '',
    });
  };

  const handleReseed = () => {
    const nextSeed = Math.floor(1000 + Math.random() * 9000);
    void persistGamePatch({ batchSeed: nextSeed });
  };

  const handleSaveDeck = async (
    nextDeck: BingoDeckConfig,
    resetDrawn: boolean
  ) => {
    await persistGamePatch({
      ...nextDeck,
      ...(resetDrawn
        ? {
            drawnNumbers: [],
            activeSpinTarget: 0,
            activeSpinId: '',
            colFilter: -1,
          }
        : {}),
    });
  };

  const handleUploadDesignAsset = async (
    slot: 'logo' | 'background' | 'freespace',
    dataUrl: string
  ) => {
    if (!user || !user.emailVerified) return;
    const assetId = `design-${slot}`;
    const docRef = doc(db, ASSETS_COLLECTION, assetId);
    const exists = existingAssetIds.has(assetId);
    try {
      if (!exists) {
        await setDoc(docRef, {
          kind: 'design',
          number: 0,
          label: slot,
          description: '',
          imageDataUrl: dataUrl,
          isPublic: true,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(docRef, {
          label: slot,
          description: '',
          imageDataUrl: dataUrl,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(
        error,
        exists ? OperationType.UPDATE : OperationType.CREATE,
        `${ASSETS_COLLECTION}/${assetId}`
      );
    }
  };

  const handleClearDesignAsset = async (
    slot: 'logo' | 'background' | 'freespace'
  ) => {
    if (!user || !user.emailVerified) return;
    const assetId = `design-${slot}`;
    try {
      await deleteDoc(doc(db, ASSETS_COLLECTION, assetId));
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `${ASSETS_COLLECTION}/${assetId}`
      );
    }
  };

  const handleUpdateItem = async (
    num: number,
    patch: Partial<
      Pick<BingoItem, 'label' | 'description' | 'iconKey' | 'imageDataUrl'>
    >
  ) => {
    if (!user || !user.emailVerified) return;
    const current = items.find((i) => i.number === num);
    const prevOv = itemOverrides[num];
    const assetId = `item-${num}`;
    const docRef = doc(db, ASSETS_COLLECTION, assetId);
    const exists = existingAssetIds.has(assetId);

    const label = (
      patch.label !== undefined
        ? patch.label
        : prevOv?.label || current?.label || `Item ${num}`
    )
      .trim()
      .slice(0, 60);
    const description = (
      patch.description !== undefined
        ? patch.description
        : prevOv?.description || current?.description || ''
    )
      .trim()
      .slice(0, 240);
    const rawIconKey =
      patch.iconKey !== undefined
        ? patch.iconKey
        : prevOv?.iconKey || '';
    const iconKey = rawIconKey.replace(/[^a-z0-9-]/g, '').slice(0, 48);
    const imageDataUrl =
      patch.imageDataUrl !== undefined
        ? patch.imageDataUrl
        : prevOv?.imageDataUrl || '';

    try {
      if (!exists) {
        await setDoc(docRef, {
          kind: 'item',
          number: num,
          label,
          description,
          iconKey,
          imageDataUrl,
          isPublic: true,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(docRef, {
          label,
          description,
          iconKey,
          imageDataUrl,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(
        error,
        exists ? OperationType.UPDATE : OperationType.CREATE,
        `${ASSETS_COLLECTION}/${assetId}`
      );
    }
  };

  const handleResetDefaults = async () => {
    if (!user || !user.emailVerified) return;
    try {
      const q = query(
        collection(db, ASSETS_COLLECTION),
        where('isPublic', '==', true),
        limit(250)
      );
      const snap = await getDocs(q);
      const itemDocs = snap.docs.filter((d) => d.data().kind === 'item');
      if (itemDocs.length === 0) return;
      const batch = writeBatch(db);
      itemDocs.forEach((docSnap) => batch.delete(docSnap.ref));
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, ASSETS_COLLECTION);
    }
  };

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Google sign-in failed.'
      );
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOutUser();
    setActiveTab('caller');
  };

  const handleQuickPrint = () => {
    if (!canControl) return;
    if (activeTab !== 'generator') {
      setActiveTab('generator');
      setTimeout(() => window.print(), 120);
    } else {
      window.print();
    }
  };

  const footerLegend = columnsMeta
    .map((c) => `${c.letter}: ${c.shortTitle} (${c.range[0]}–${c.range[1]})`)
    .join(' · ');

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-slate-900">
      {/* Top Bar Contract: Zone 1 (Wordmark) — Zone 2 (4 Single-Line Nav Links) — Zone 3 (Primary Action) */}
      <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1360px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#caller"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('caller');
            }}
            className="font-display text-2xl font-extrabold tracking-tight text-[#0F294A] whitespace-nowrap shrink-0"
          >
            {gameState.deckTitle}
          </a>

          <nav
            aria-label="Primary sections"
            className="flex items-center gap-6 overflow-x-auto text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveTab('caller')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                activeTab === 'caller'
                  ? 'text-[#0F294A] font-semibold border-[#0F294A]'
                  : 'text-slate-600 hover:text-slate-900 border-transparent'
              }`}
            >
              Roulette Caller
            </button>
            {canControl && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveTab('generator')}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    activeTab === 'generator'
                      ? 'text-[#0F294A] font-semibold border-[#0F294A]'
                      : 'text-slate-600 hover:text-slate-900 border-transparent'
                  }`}
                >
                  Card Generator
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('designer')}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    activeTab === 'designer'
                      ? 'text-[#0F294A] font-semibold border-[#0F294A]'
                      : 'text-slate-600 hover:text-slate-900 border-transparent'
                  }`}
                >
                  Bingo Designer
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('database')}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    activeTab === 'database'
                      ? 'text-[#0F294A] font-semibold border-[#0F294A]'
                      : 'text-slate-600 hover:text-slate-900 border-transparent'
                  }`}
                >
                  Items &amp; Designs
                </button>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {!authReady ? (
              <span className="text-xs text-slate-400 whitespace-nowrap">
                Checking auth...
              </span>
            ) : canControl ? (
              <>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
                <button
                  type="button"
                  onClick={handleQuickPrint}
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F294A] text-white text-xs font-semibold hover:bg-[#173d6e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Cards
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F294A] text-white text-xs font-semibold hover:bg-[#173d6e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-7">
        {authError && (
          <div className="no-print mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            {authError}
          </div>
        )}

        {activeTab === 'caller' && (
          <RouletteCallerView
            items={items}
            deck={deckConfig}
            columnsMeta={columnsMeta}
            drawnNumbers={gameState.drawnNumbers}
            activeSpinTarget={gameState.activeSpinTarget}
            activeSpinId={gameState.activeSpinId}
            canControl={canControl}
            authReady={authReady}
            hostEmail={user?.email}
            onStartSpin={handleStartSpin}
            onCompleteSpin={handleCompleteSpin}
            onToggleManualNumber={handleToggleManualNumber}
            onResetGame={handleResetGame}
            winPattern={gameState.winPattern}
            onWinPatternChange={(pattern) =>
              void persistGamePatch({ winPattern: pattern })
            }
            colFilter={gameState.colFilter}
            onColFilterChange={(colIndex) =>
              void persistGamePatch({ colFilter: colIndex })
            }
          />
        )}

        {canControl && activeTab === 'generator' && (
          <CardGeneratorView
            items={items}
            deck={deckConfig}
            columnsMeta={columnsMeta}
            designAssets={designAssets}
            batchSeed={gameState.batchSeed}
            onReseed={handleReseed}
            onEventTitleChange={(title) =>
              void persistGamePatch({ eventTitle: title })
            }
            cardCount={gameState.cardCount}
            onCardCountChange={(count) =>
              void persistGamePatch({ cardCount: count })
            }
          />
        )}

        {canControl && activeTab === 'designer' && (
          <BingoDesignerView
            deck={deckConfig}
            designAssets={designAssets}
            itemOverrides={itemOverrides}
            batchSeed={gameState.batchSeed}
            onSaveDeck={handleSaveDeck}
            onUploadDesignAsset={handleUploadDesignAsset}
            onClearDesignAsset={handleClearDesignAsset}
          />
        )}

        {canControl && activeTab === 'database' && (
          <SafetyDatabaseView
            items={items}
            columnsMeta={columnsMeta}
            onUpdateItem={handleUpdateItem}
            onResetDefaults={handleResetDefaults}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white py-4 px-6">
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>{footerLegend}</span>
          <span>{gameState.footerSlogan}</span>
        </div>
      </footer>
    </div>
  );
}
