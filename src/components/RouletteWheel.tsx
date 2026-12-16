import React, { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { BingoColumnMeta, BingoItem } from '../types/safety';
import { playDrawChime, playWheelTick } from '../utils/soundFx';
import { SafetySignGraphic } from './SafetySignGraphic';

interface RouletteWheelProps {
  availableItems: BingoItem[];
  allItems: BingoItem[];
  columnsMeta: BingoColumnMeta[];
  accentHex?: string;
  lastDrawn: BingoItem | null;
  activeSpinTarget: number;
  activeSpinId: string;
  canControl: boolean;
  authReady: boolean;
  soundEnabled: boolean;
  onStartSpin: (item: BingoItem, spinId: string) => void;
  onCompleteSpin: (item: BingoItem) => void;
}

export const RouletteWheel: React.FC<RouletteWheelProps> = ({
  availableItems,
  allItems,
  columnsMeta,
  accentHex = '#0F294A',
  lastDrawn,
  activeSpinTarget,
  activeSpinId,
  canControl,
  authReady,
  soundEnabled,
  onStartSpin,
  onCompleteSpin,
}) => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rollingItem, setRollingItem] = useState<BingoItem | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const rotationRef = useRef(0);
  const lastHandledSpinIdRef = useRef<string>('');

  const availableRef = useRef(availableItems);
  availableRef.current = availableItems;
  const allItemsRef = useRef(allItems);
  allItemsRef.current = allItems;
  const canControlRef = useRef(canControl);
  canControlRef.current = canControl;
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const onCompleteSpinRef = useRef(onCompleteSpin);
  onCompleteSpinRef.current = onCompleteSpin;

  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const pool = availableItems;
  const totalCount = allItems.length;
  const sliceCount = Math.max(pool.length, 1);
  const sliceAngle = 360 / sliceCount;

  // Watch synced activeSpinId from Firestore so both Host and Viewers animate in real time
  useEffect(() => {
    if (!activeSpinId || activeSpinTarget <= 0) return;
    if (lastHandledSpinIdRef.current === activeSpinId) return;
    lastHandledSpinIdRef.current = activeSpinId;

    const currentPool =
      availableRef.current.length > 0
        ? availableRef.current
        : allItemsRef.current;
    const targetItem =
      currentPool.find((i) => i.number === activeSpinTarget) ??
      allItemsRef.current.find((i) => i.number === activeSpinTarget);

    if (!targetItem) return;

    const targetIndex = Math.max(
      0,
      currentPool.findIndex((i) => i.number === targetItem.number)
    );
    const count = Math.max(currentPool.length, 1);
    const anglePerSlice = 360 / count;
    const sliceCenter = (targetIndex + 0.5) * anglePerSlice;
    const desiredMod = (((360 - sliceCenter) % 360) + 360) % 360;

    const currentRot = rotationRef.current;
    const currentMod = ((currentRot % 360) + 360) % 360;
    const deltaMod = (desiredMod - currentMod + 360) % 360;
    const fullSpins = 5 * 360;
    const targetRotation = currentRot + fullSpins + deltaMod;

    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }

    setIsSpinning(true);
    const startTime = performance.now();
    const duration = 3400;
    let lastTickSlot = -1;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4.2);
      const currentAngle = currentRot + (targetRotation - currentRot) * eased;

      rotationRef.current = currentAngle;
      setRotation(currentAngle);

      const normalized = (((360 - (currentAngle % 360)) % 360) + 360) % 360;
      const currentSlot = Math.floor(normalized / anglePerSlice) % count;

      if (currentSlot !== lastTickSlot) {
        lastTickSlot = currentSlot;
        setRollingItem(currentPool[currentSlot] ?? null);
        if (soundEnabledRef.current && t < 0.97) {
          playWheelTick(520 + (1 - t) * 240);
        }
      }

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setIsSpinning(false);
        setRollingItem(null);
        if (soundEnabledRef.current) playDrawChime();
        if (canControlRef.current) {
          onCompleteSpinRef.current(targetItem);
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(step);
  }, [activeSpinId, activeSpinTarget]);

  const handleHostSpin = () => {
    if (!canControl || isSpinning || pool.length === 0) return;
    const targetIndex = Math.floor(Math.random() * pool.length);
    const chosen = pool[targetIndex];
    const spinId = `spin_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    onStartSpin(chosen, spinId);
  };

  const handleHostSpinRef = useRef(handleHostSpin);
  handleHostSpinRef.current = handleHostSpin;

  useEffect(() => {
    if (!canControl) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.code === 'Space' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        handleHostSpinRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canControl]);

  const displayItem = isSpinning ? rollingItem : lastDrawn;
  const displayMeta = displayItem
    ? columnsMeta[displayItem.colIndex] ?? null
    : null;
  const canClickHub = canControl && !isSpinning && pool.length > 0;

  const hubContent =
    pool.length === 0 ? (
      <span className="text-xs font-bold text-slate-600 uppercase">
        All {totalCount} Called
      </span>
    ) : displayItem && displayMeta ? (
      <>
        <span
          className="font-mono-num text-xs font-bold tracking-wider"
          style={{ color: displayMeta.textHex }}
        >
          {displayItem.code}
        </span>
        <SafetySignGraphic
          iconKey={displayItem.iconKey}
          imageDataUrl={displayItem.imageDataUrl}
          label={displayItem.label}
          accentHex={displayMeta.hex}
          fallbackText={String(displayItem.number)}
          className="w-16 h-16 my-0.5"
        />
        <span className="text-[11px] font-bold text-slate-900 leading-tight line-clamp-2">
          {displayItem.label}
        </span>
        {canClickHub && (
          <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mt-1">
            Tap to spin
          </span>
        )}
      </>
    ) : (
      <>
        <span
          className="font-display text-3xl font-extrabold leading-none"
          style={{ color: accentHex }}
        >
          {canClickHub ? 'SPIN' : 'READY'}
        </span>
        <span className="text-xs text-slate-500 mt-1">
          {canClickHub ? 'Click center' : `${pool.length} remaining`}
        </span>
      </>
    );

  return (
    <div className="flex flex-col items-center w-full">
      {/* Wheel Container */}
      <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
        {/* Top Stationary Pointer Clapper */}
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 drop-shadow-md pointer-events-none">
          <svg width="36" height="40" viewBox="0 0 36 40" aria-hidden="true">
            <path
              d="M18 38 L5 8 C3.5 4 6 1 10 1 H26 C30 1 32.5 4 31 8 Z"
              fill={accentHex}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <circle cx="18" cy="11" r="4" fill="#FACC15" />
          </svg>
        </div>

        {/* Rotating SVG Wheel */}
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full drop-shadow-lg"
          role="img"
          aria-label="Bingo Roulette Wheel"
        >
          {/* Outer Bezel */}
          <circle
            cx="200"
            cy="200"
            r="194"
            fill={accentHex}
            stroke="#E2E8F0"
            strokeWidth="3"
          />
          <circle cx="200" cy="200" r="181" fill="#1E293B" />

          {/* Rotating Wheel Group */}
          <g transform={`rotate(${rotation} 200 200)`}>
            {pool.length === 0 ? (
              <circle cx="200" cy="200" r="176" fill="#334155" />
            ) : pool.length === 1 ? (
              <circle
                cx="200"
                cy="200"
                r="176"
                fill={columnsMeta[pool[0].colIndex]?.hex ?? accentHex}
              />
            ) : (
              pool.map((item, idx) => {
                const startDeg = idx * sliceAngle - 90;
                const endDeg = (idx + 1) * sliceAngle - 90;
                const startRad = (startDeg * Math.PI) / 180;
                const endRad = (endDeg * Math.PI) / 180;
                const r = 176;
                const x1 = 200 + r * Math.cos(startRad);
                const y1 = 200 + r * Math.sin(startRad);
                const x2 = 200 + r * Math.cos(endRad);
                const y2 = 200 + r * Math.sin(endRad);
                const largeArc = sliceAngle > 180 ? 1 : 0;

                const meta = columnsMeta[item.colIndex];
                const sliceHex = meta?.hex ?? accentHex;
                const isEven = idx % 2 === 0;

                const midDeg = startDeg + sliceAngle / 2;
                const midRad = (midDeg * Math.PI) / 180;
                const textR = 152;
                const tx = 200 + textR * Math.cos(midRad);
                const ty = 200 + textR * Math.sin(midRad);

                return (
                  <g key={item.number}>
                    <path
                      d={`M200,200 L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${largeArc},1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`}
                      fill={sliceHex}
                      fillOpacity={isEven ? 1 : 0.84}
                      stroke="#FFFFFF"
                      strokeWidth={
                        pool.length > 80 ? '0.5' : pool.length > 40 ? '0.9' : '1.4'
                      }
                    />
                    {pool.length <= 65 && (
                      <text
                        x={tx}
                        y={ty}
                        fill="#FFFFFF"
                        fontSize={
                          pool.length <= 20
                            ? '11'
                            : pool.length <= 45
                            ? '8.5'
                            : '7'
                        }
                        fontWeight="700"
                        textAnchor="middle"
                        dominantBaseline="central"
                        transform={`rotate(${midDeg + 90} ${tx} ${ty})`}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {item.number}
                      </text>
                    )}
                    <circle
                      cx={200 + 185 * Math.cos(startRad)}
                      cy={200 + 185 * Math.sin(startRad)}
                      r={pool.length > 80 ? '1.3' : pool.length > 45 ? '1.8' : '2.6'}
                      fill="#FACC15"
                    />
                  </g>
                );
              })
            )}
          </g>

          {/* Center Stationary Hub */}
          <circle
            cx="200"
            cy="200"
            r="84"
            fill="#FFFFFF"
            stroke={accentHex}
            strokeWidth="6"
          />
          <circle
            cx="200"
            cy="200"
            r="76"
            fill="none"
            stroke={displayMeta ? displayMeta.hex : '#E2E8F0'}
            strokeWidth="3"
          />
        </svg>

        {/* Center Hub Interactive Button (Hosts) or Read-Only Overlay (Viewers) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {canControl ? (
            <button
              type="button"
              disabled={!canClickHub}
              onClick={handleHostSpin}
              aria-label={
                isSpinning
                  ? 'Spinning roulette wheel'
                  : pool.length === 0
                  ? `All ${totalCount} items called`
                  : 'Spin roulette wheel'
              }
              className={`pointer-events-auto w-[144px] h-[144px] rounded-full flex flex-col items-center justify-center text-center px-2.5 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F294A] ${
                canClickHub
                  ? 'cursor-pointer hover:bg-slate-50/90 hover:scale-[1.03] active:scale-[0.97]'
                  : 'cursor-default'
              }`}
            >
              {hubContent}
            </button>
          ) : (
            <div className="w-[144px] h-[144px] rounded-full flex flex-col items-center justify-center text-center px-2.5">
              {hubContent}
            </div>
          )}
        </div>
      </div>

      {/* Status Footer Below Wheel */}
      {!authReady ? (
        <div className="mt-4 h-8" />
      ) : canControl ? (
        <p className="text-xs text-slate-500 mt-4 text-center">
          Click the center of the wheel or press{' '}
          <kbd className="px-1.5 py-0.5 bg-slate-200 rounded text-slate-700 font-mono-num text-[11px]">
            Space
          </kbd>{' '}
          to spin · {pool.length} of {totalCount} items left
        </p>
      ) : (
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 w-full max-w-[360px]">
          <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>
            Live Viewer Mode · {pool.length} of {totalCount} items remaining
          </span>
        </div>
      )}
    </div>
  );
};
