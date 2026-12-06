import React, { useState } from 'react';
import {
  Check,
  Crop,
  FlipHorizontal,
  FlipVertical,
  Grid,
  Move,
  RotateCcw,
  RotateCw,
  X,
} from 'lucide-react';
import type { GridConfig, GridLayoutSize, InteractionMode } from '../../types/editor';

interface CropGridPanelProps {
  interactionMode: InteractionMode;
  aspectRatio: string;
  grid: GridConfig;
  onEnterCropMode: (ratio?: string) => void;
  onSelectAspectRatio: (ratio: string) => void;
  onApplyCrop: () => void;
  onCancelCrop: () => void;
  onSwitchToMoveMode: () => void;
  onResetPosition: () => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
  onFlipH: () => void;
  onFlipV: () => void;
  onUpdateGrid: (patch: Partial<GridConfig>) => void;
}

const RATIOS = [
  { id: 'free', title: 'Free Crop', sub: 'Any size' },
  { id: '1:1', title: '1:1', sub: 'Square' },
  { id: '4:5', title: '4:5', sub: 'Portrait' },
  { id: '3:2', title: '3:2', sub: 'Landscape' },
  { id: '16:9', title: '16:9', sub: 'Widescreen' },
  { id: '9:16', title: '9:16', sub: 'Story / Reel' },
  { id: '4:3', title: '4:3', sub: 'Standard' },
];

const GRID_SIZES: GridLayoutSize[] = [1, 2, 3, 4, 5, 6];

export const CropGridPanel: React.FC<CropGridPanelProps> = ({
  interactionMode,
  aspectRatio,
  grid,
  onEnterCropMode,
  onSelectAspectRatio,
  onApplyCrop,
  onCancelCrop,
  onSwitchToMoveMode,
  onResetPosition,
  onRotateLeft,
  onRotateRight,
  onFlipH,
  onFlipV,
  onUpdateGrid,
}) => {
  const [customW, setCustomW] = useState('5');
  const [customH, setCustomH] = useState('4');
  const isCrop = interactionMode === 'crop';

  const applyCustomRatio = () => {
    const w = Math.max(1, Math.min(99, Number(customW) || 1));
    const h = Math.max(1, Math.min(99, Number(customH) || 1));
    onSelectAspectRatio(`${w}:${h}`);
    if (!isCrop) onEnterCropMode(`${w}:${h}`);
  };

  return (
    <div className="space-y-5">
      {/* Mode Clarity Banner (Crop Mode vs Move Mode) */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Workspace Mode</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onEnterCropMode()}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition ${
              isCrop
                ? 'border-sky-400 bg-sky-500/20 text-white'
                : 'border-violet-500/25 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
            }`}
          >
            <Crop className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Crop Mode</span>
          </button>
          <button
            type="button"
            onClick={onSwitchToMoveMode}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition ${
              interactionMode === 'move'
                ? 'border-violet-400 bg-violet-600/25 text-white'
                : 'border-violet-500/25 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
            }`}
          >
            <Move className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>Move Mode</span>
          </button>
        </div>

        {isCrop ? (
          <div className="space-y-2 rounded-xl border border-sky-400/35 bg-sky-500/10 p-3">
            <p className="text-xs text-sky-100">
              Drag the 8 handles or interior box to adjust crop boundaries. After applying, Move Mode activates automatically so you can freely reposition the cropped image.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onApplyCrop}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-violet-600 px-3 text-xs font-semibold text-white shadow"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Apply Crop</span>
              </button>
              <button
                type="button"
                onClick={onCancelCrop}
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-600 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-slate-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between rounded-xl border border-violet-500/20 bg-[#0E132B] px-3 py-2 text-xs text-slate-300">
            <span>Drag image freely to pan</span>
            <button
              type="button"
              onClick={onResetPosition}
              className="font-semibold text-sky-300 hover:text-sky-200"
            >
              Reset Position
            </button>
          </div>
        )}
      </div>

      {/* Aspect Ratios */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Aspect Ratios</div>
        <div className="grid grid-cols-2 gap-2">
          {RATIOS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                onSelectAspectRatio(r.id);
                if (!isCrop) onEnterCropMode(r.id);
              }}
              className={`flex min-h-[48px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition ${
                aspectRatio === r.id
                  ? 'border-sky-400 bg-violet-600/25 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              <span className="text-xs font-bold">{r.title}</span>
              <span className="text-[11px] text-slate-400">{r.sub}</span>
            </button>
          ))}
        </div>

        {/* Custom Aspect Ratio */}
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] font-medium text-slate-400">Custom Aspect Ratio</div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={99}
              value={customW}
              onChange={(e) => setCustomW(e.target.value)}
              aria-label="Custom ratio width"
              className="min-h-[38px] w-16 rounded-lg border border-violet-500/25 bg-[#0E132B] px-2 text-center font-mono-tabular text-xs text-white"
            />
            <span className="text-xs font-bold text-slate-400">:</span>
            <input
              type="number"
              min={1}
              max={99}
              value={customH}
              onChange={(e) => setCustomH(e.target.value)}
              aria-label="Custom ratio height"
              className="min-h-[38px] w-16 rounded-lg border border-violet-500/25 bg-[#0E132B] px-2 text-center font-mono-tabular text-xs text-white"
            />
            <button
              type="button"
              onClick={applyCustomRatio}
              className="min-h-[38px] flex-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 text-xs font-semibold text-sky-200 hover:bg-sky-500/25"
            >
              Set Ratio
            </button>
          </div>
        </div>
      </div>

      {/* Rotate & Flip */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Rotate &amp; Flip</div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onRotateLeft}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
          >
            <RotateCcw className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Rotate Left</span>
          </button>
          <button
            type="button"
            onClick={onRotateRight}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
          >
            <RotateCw className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Rotate Right</span>
          </button>
          <button
            type="button"
            onClick={onFlipH}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
          >
            <FlipHorizontal className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>Flip H</span>
          </button>
          <button
            type="button"
            onClick={onFlipV}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
          >
            <FlipVertical className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>Flip V</span>
          </button>
        </div>
      </div>

      {/* 6 Grid Layout Options (1x1 through 6x6) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-300">
            <Grid className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Grid Layout System (1×1–6×6)</span>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={grid.enabled}
              onChange={(e) => onUpdateGrid({ enabled: e.target.checked })}
              className="h-4 w-4 accent-sky-400"
            />
            <span>Show</span>
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {GRID_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => onUpdateGrid({ size: sz, enabled: true })}
              className={`min-h-[40px] rounded-xl border font-mono-tabular text-xs font-semibold transition ${
                grid.enabled && grid.size === sz
                  ? 'border-sky-400 bg-sky-500/20 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              {sz}×{sz}
            </button>
          ))}
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="grid-spacing">Grid Margin Spacing</label>
              <span className="font-mono-tabular text-sky-300">{grid.spacing}%</span>
            </div>
            <input
              id="grid-spacing"
              type="range"
              min={0}
              max={15}
              value={grid.spacing}
              onChange={(e) => onUpdateGrid({ spacing: Number(e.target.value) })}
              className="studio-slider"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="grid-opacity">Grid Opacity</label>
              <span className="font-mono-tabular text-sky-300">{grid.opacity}%</span>
            </div>
            <input
              id="grid-opacity"
              type="range"
              min={10}
              max={100}
              value={grid.opacity}
              onChange={(e) => onUpdateGrid({ opacity: Number(e.target.value) })}
              className="studio-slider"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <label htmlFor="grid-color" className="text-xs text-slate-300">
              Grid Line Color
            </label>
            <div className="flex items-center gap-1.5">
              {['#38BDF8', '#A855F7', '#FFFFFF', '#F59E0B'].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Set grid color ${c}`}
                  onClick={() => onUpdateGrid({ color: c })}
                  className={`h-6 w-6 rounded-full border-2 ${
                    grid.color.toUpperCase() === c ? 'border-white scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c }}
                />
              ))}
              <input
                id="grid-color"
                type="color"
                value={grid.color}
                onChange={(e) => onUpdateGrid({ color: e.target.value })}
                className="h-7 w-7 cursor-pointer rounded border border-violet-500/30 bg-transparent"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={grid.bakeIntoExport}
              onChange={(e) => onUpdateGrid({ bakeIntoExport: e.target.checked })}
              className="h-4 w-4 accent-violet-500"
            />
            <span>Include grid lines in exported image (off by default)</span>
          </label>
        </div>
      </div>
    </div>
  );
};
