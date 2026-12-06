import React from 'react';
import { FlipHorizontal, FlipVertical } from 'lucide-react';
import {
  FILTER_PRESETS,
  type FrameStyle,
  type GradientPresetId,
  type SymmetryMode,
} from '../../types/editor';

interface FiltersPanelProps {
  filter: string;
  filterIntensity: number;
  gradient: GradientPresetId;
  gradientOpacity: number;
  gradientBlend: GlobalCompositeOperation;
  symmetry: SymmetryMode;
  frame: FrameStyle;
  frameWidth: number;
  onSelectFilter: (id: string) => void;
  onChangeFilterIntensity: (val: number, commit?: boolean) => void;
  onSelectGradient: (id: GradientPresetId) => void;
  onChangeGradientOpacity: (val: number, commit?: boolean) => void;
  onChangeGradientBlend: (blend: GlobalCompositeOperation) => void;
  onSelectSymmetry: (sym: SymmetryMode) => void;
  onFlipH: () => void;
  onFlipV: () => void;
  onChangeFrame: (frame: FrameStyle) => void;
  onChangeFrameWidth: (val: number, commit?: boolean) => void;
}

const GRADIENTS: Array<{ id: GradientPresetId; name: string; swatch: string }> = [
  { id: 'none', name: 'None', swatch: 'none' },
  { id: 'sunset', name: 'Sunset', swatch: 'linear-gradient(135deg,#f43f5e,#a855f7,#fb923c)' },
  { id: 'cyberpunk', name: 'Cyberpunk', swatch: 'linear-gradient(135deg,#06b6d4,#d946ef)' },
  { id: 'neon-pulse', name: 'Neon Studio', swatch: 'linear-gradient(135deg,#38bdf8,#8b5cf6,#ec4899)' },
  { id: 'golden', name: 'Golden', swatch: 'linear-gradient(135deg,#fbbf24,#d97706,#78350f)' },
  { id: 'emerald', name: 'Emerald', swatch: 'linear-gradient(135deg,#10b981,#0f172a)' },
  { id: 'vintage', name: 'Vintage', swatch: 'linear-gradient(135deg,#fde68a,#b45309,#451a03)' },
];

export const FiltersPanel: React.FC<FiltersPanelProps> = ({
  filter,
  filterIntensity,
  gradient,
  gradientOpacity,
  gradientBlend,
  symmetry,
  frame,
  frameWidth,
  onSelectFilter,
  onChangeFilterIntensity,
  onSelectGradient,
  onChangeGradientOpacity,
  onChangeGradientBlend,
  onSelectSymmetry,
  onFlipH,
  onFlipV,
  onChangeFrame,
  onChangeFrameWidth,
}) => {
  return (
    <div className="space-y-5">
      {/* 14 Filter Presets */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-slate-300">Filter Presets (14)</span>
          <span className="font-mono-tabular text-[11px] text-sky-300">{filterIntensity}%</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {FILTER_PRESETS.map((preset) => {
            const active = filter === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectFilter(preset.id)}
                className={`flex min-h-[62px] flex-col items-center justify-center gap-1.5 rounded-xl border p-2 transition ${
                  active
                    ? 'border-sky-400 bg-violet-600/25 text-white shadow-sm shadow-sky-500/20'
                    : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-5 w-9 rounded-md border border-white/15"
                  style={{ background: preset.previewGradient }}
                />
                <span className="max-w-full truncate text-[11px] font-semibold">{preset.name}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Intensity */}
        <div className="space-y-1 pt-1">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="filter-intensity">Filter Intensity</label>
            <span className="font-mono-tabular text-sky-300">{filterIntensity}%</span>
          </div>
          <input
            id="filter-intensity"
            type="range"
            min={0}
            max={100}
            value={filterIntensity}
            disabled={filter === 'none'}
            onChange={(e) => onChangeFilterIntensity(Number(e.target.value), false)}
            onPointerUp={(e) => onChangeFilterIntensity(Number((e.target as HTMLInputElement).value), true)}
            className="studio-slider disabled:opacity-40"
          />
        </div>
      </div>

      {/* Gradient Overlays & Blend Modes */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Gradient Overlays</div>
        <div className="grid grid-cols-3 gap-2">
          {GRADIENTS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => onSelectGradient(g.id)}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-1.5 text-[11px] font-semibold transition ${
                gradient === g.id
                  ? 'border-sky-400 bg-violet-600/25 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/45'
              }`}
            >
              <span
                aria-hidden="true"
                className="grid h-4 w-8 place-items-center rounded border border-white/15 text-[10px]"
                style={g.swatch === 'none' ? undefined : { background: g.swatch }}
              >
                {g.swatch === 'none' ? '✕' : ''}
              </span>
              <span className="truncate">{g.name}</span>
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="grad-opacity">Overlay Opacity</label>
            <span className="font-mono-tabular text-sky-300">{gradientOpacity}%</span>
          </div>
          <input
            id="grad-opacity"
            type="range"
            min={5}
            max={100}
            value={gradientOpacity}
            onChange={(e) => onChangeGradientOpacity(Number(e.target.value), false)}
            onPointerUp={(e) => onChangeGradientOpacity(Number((e.target as HTMLInputElement).value), true)}
            className="studio-slider"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="grad-blend" className="block text-xs text-slate-300">
            Blend Mode
          </label>
          <select
            id="grad-blend"
            value={gradientBlend}
            onChange={(e) => onChangeGradientBlend(e.target.value as GlobalCompositeOperation)}
            className="min-h-[40px] w-full rounded-xl border border-violet-500/25 bg-[#0E132B] px-3 text-xs font-medium text-slate-100"
          >
            <option value="overlay">Overlay</option>
            <option value="screen">Screen</option>
            <option value="multiply">Multiply</option>
            <option value="soft-light">Soft Light</option>
            <option value="color">Color Duotone</option>
          </select>
        </div>
      </div>

      {/* Mirror, Symmetry & Flip */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Mirror, Symmetry &amp; Flip</div>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'none', label: 'Normal' },
              { id: 'horizontal', label: 'H-Mirror' },
              { id: 'vertical', label: 'V-Mirror' },
              { id: 'quad', label: '4-Way Quad' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectSymmetry(s.id)}
              className={`min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition ${
                symmetry === s.id
                  ? 'border-sky-400 bg-violet-600/25 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onFlipH}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50"
          >
            <FlipHorizontal className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Flip H</span>
          </button>
          <button
            type="button"
            onClick={onFlipV}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50"
          >
            <FlipVertical className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Flip V</span>
          </button>
        </div>
      </div>

      {/* Borders / Frames */}
      <div className="space-y-3">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Borders &amp; Frames</div>
        <select
          aria-label="Border frame style"
          value={frame}
          onChange={(e) => onChangeFrame(e.target.value as FrameStyle)}
          className="min-h-[40px] w-full rounded-xl border border-violet-500/25 bg-[#0E132B] px-3 text-xs font-medium text-slate-100"
        >
          <option value="none">None</option>
          <option value="white">Gallery White</option>
          <option value="dark">Obsidian Cinema</option>
          <option value="purple">Studio Neon Purple</option>
          <option value="cyan">Neon Blue Frame</option>
          <option value="polaroid">Classic Polaroid</option>
        </select>

        {frame !== 'none' && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="frame-width">Border Thickness</label>
              <span className="font-mono-tabular text-sky-300">{frameWidth}%</span>
            </div>
            <input
              id="frame-width"
              type="range"
              min={1}
              max={10}
              value={frameWidth}
              onChange={(e) => onChangeFrameWidth(Number(e.target.value), false)}
              onPointerUp={(e) => onChangeFrameWidth(Number((e.target as HTMLInputElement).value), true)}
              className="studio-slider"
            />
          </div>
        )}
      </div>
    </div>
  );
};
