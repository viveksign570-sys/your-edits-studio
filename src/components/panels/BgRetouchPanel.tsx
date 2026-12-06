import React from 'react';
import { Check, Eraser, Pipette, RotateCcw, Sparkles, Wand2, X } from 'lucide-react';
import type {
  BgRemovalConfig,
  ColorGradingState,
  InteractionMode,
  RetouchToolKind,
} from '../../types/editor';

interface BgRetouchPanelProps {
  bgConfig: BgRemovalConfig;
  bgProcessing: boolean;
  bgRemovedPercent: number | null;
  bgError: string | null;
  interactionMode: InteractionMode;
  retouchTool: RetouchToolKind;
  retouchBrushSize: number;
  retouchStrength: number;
  colorGrading: ColorGradingState;
  onUpdateBgConfig: (patch: Partial<BgRemovalConfig>) => void;
  onRunAutoBgPreview: () => void;
  onStartColorPickBg: () => void;
  onToggleBgRefineBrush: (action: 'erase' | 'restore') => void;
  onApplyBgRemoval: () => void;
  onCancelBgPreview: () => void;
  onRestoreOriginalBg: () => void;
  onSelectRetouchTool: (tool: RetouchToolKind) => void;
  onChangeRetouchSize: (val: number) => void;
  onChangeRetouchStrength: (val: number) => void;
  onClearRetouch: () => void;
  onChangeColorGrading: <K extends keyof ColorGradingState>(key: K, val: ColorGradingState[K], commit?: boolean) => void;
  onResetColorGrading: () => void;
}

export const BgRetouchPanel: React.FC<BgRetouchPanelProps> = ({
  bgConfig,
  bgProcessing,
  bgRemovedPercent,
  bgError,
  interactionMode,
  retouchTool,
  retouchBrushSize,
  retouchStrength,
  colorGrading,
  onUpdateBgConfig,
  onRunAutoBgPreview,
  onStartColorPickBg,
  onToggleBgRefineBrush,
  onApplyBgRemoval,
  onCancelBgPreview,
  onRestoreOriginalBg,
  onSelectRetouchTool,
  onChangeRetouchSize,
  onChangeRetouchStrength,
  onClearRetouch,
  onChangeColorGrading,
  onResetColorGrading,
}) => {
  const [r, g, b] = bgConfig.targetColor;
  const swatchCss = `rgb(${r}, ${g}, ${b})`;

  return (
    <div className="space-y-5">
      {/* Local Background Remover */}
      <div className="space-y-3 border-b border-violet-500/15 pb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-200">
            <Eraser className="h-4 w-4 text-sky-300" aria-hidden="true" />
            <span>Background Remover (Local)</span>
          </div>
          {bgConfig.applied && (
            <button
              type="button"
              onClick={onRestoreOriginalBg}
              className="text-[11px] font-semibold text-sky-300 hover:text-sky-200"
            >
              Restore BG
            </button>
          )}
        </div>

        <p className="text-[11px] leading-relaxed text-slate-400">
          Runs 100% locally in your browser using perimeter flood-fill or picked-color keying—no photo upload required. Preview before applying, then export as transparent PNG/WebP.
        </p>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={bgProcessing}
            onClick={onRunAutoBgPreview}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-3 text-xs font-semibold text-white shadow transition hover:brightness-110 disabled:opacity-50"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{bgProcessing ? 'Processing...' : 'Auto Detect BG'}</span>
          </button>

          <button
            type="button"
            onClick={onStartColorPickBg}
            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
              interactionMode === 'bg-pick'
                ? 'border-sky-400 bg-sky-500/25 text-white'
                : 'border-violet-500/25 bg-[#0E132B] text-slate-200 hover:border-sky-400/50'
            }`}
          >
            <Pipette className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span>Pick Color</span>
          </button>
        </div>

        {interactionMode === 'bg-pick' && (
          <div className="rounded-lg border border-sky-400/40 bg-sky-500/10 px-3 py-2 text-[11px] text-sky-100">
            Click anywhere on the background area of your photo to key out that color.
          </div>
        )}

        {bgError && (
          <div className="rounded-lg border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-200">
            {bgError}
          </div>
        )}

        {/* Tolerance & Feathering */}
        <div className="space-y-2 rounded-xl border border-violet-500/20 bg-[#0C1126] p-3">
          <div className="flex items-center justify-between text-[11px] text-slate-300">
            <span>Target Color Sample</span>
            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
              <span className="h-3.5 w-3.5 rounded-full border border-white/40" style={{ background: swatchCss }} />
              {bgConfig.mode === 'auto-edge' ? 'Edge Auto' : `${r},${g},${b}`}
            </span>
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="bg-tol">Sensitivity / Tolerance</label>
              <span className="font-mono-tabular text-sky-300">{bgConfig.tolerance}</span>
            </div>
            <input
              id="bg-tol"
              type="range"
              min={5}
              max={115}
              value={bgConfig.tolerance}
              onChange={(e) => onUpdateBgConfig({ tolerance: Number(e.target.value) })}
              className="studio-slider"
            />
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="bg-feather">Edge Feathering</label>
              <span className="font-mono-tabular text-sky-300">{bgConfig.feather}px</span>
            </div>
            <input
              id="bg-feather"
              type="range"
              min={0}
              max={20}
              value={bgConfig.feather}
              onChange={(e) => onUpdateBgConfig({ feather: Number(e.target.value) })}
              className="studio-slider"
            />
          </div>

          {/* Preview Backdrop Switcher */}
          {bgConfig.active && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>Preview Backdrop</span>
                {bgRemovedPercent !== null && (
                  <span className="font-mono-tabular text-sky-300">{bgRemovedPercent}% removed</span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: 'checker', label: 'Alpha' },
                    { id: 'red-mask', label: 'Mask' },
                    { id: 'dark', label: 'Dark' },
                    { id: 'white', label: 'White' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onUpdateBgConfig({ previewBg: p.id })}
                    className={`min-h-[30px] rounded-lg border text-[11px] font-semibold ${
                      bgConfig.previewBg === p.id
                        ? 'border-sky-400 bg-violet-600/30 text-white'
                        : 'border-violet-500/20 bg-[#121730] text-slate-400'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Manual Refine Brush */}
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => onToggleBgRefineBrush('erase')}
                  className={`min-h-[34px] rounded-lg border text-[11px] font-semibold ${
                    interactionMode === 'bg-refine' && bgConfig.refineAction === 'erase'
                      ? 'border-rose-400 bg-rose-500/25 text-white'
                      : 'border-violet-500/20 bg-[#121730] text-slate-300'
                  }`}
                >
                  Erase BG Brush
                </button>
                <button
                  type="button"
                  onClick={() => onToggleBgRefineBrush('restore')}
                  className={`min-h-[34px] rounded-lg border text-[11px] font-semibold ${
                    interactionMode === 'bg-refine' && bgConfig.refineAction === 'restore'
                      ? 'border-emerald-400 bg-emerald-500/25 text-white'
                      : 'border-violet-500/20 bg-[#121730] text-slate-300'
                  }`}
                >
                  Restore Subject
                </button>
              </div>

              {/* Apply / Cancel */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={onApplyBgRemoval}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-500"
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Apply Cutout</span>
                </button>
                <button
                  type="button"
                  onClick={onCancelBgPreview}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-slate-600 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-slate-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Cancel</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Retouch Brushes */}
      <div className="space-y-3 border-b border-violet-500/15 pb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-200">
            <Wand2 className="h-4 w-4 text-violet-300" aria-hidden="true" />
            <span>Retouch Brushes</span>
          </div>
          <button
            type="button"
            onClick={onClearRetouch}
            className="text-[11px] font-semibold text-slate-400 hover:text-rose-300"
          >
            Clear Retouch
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'heal', label: 'Spot Heal' },
              { id: 'soften', label: 'Soften Skin' },
              { id: 'sharpen', label: 'Local Sharpen' },
              { id: 'dodge', label: 'Brighten (Dodge)' },
              { id: 'burn', label: 'Darken (Burn)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectRetouchTool(item.id)}
              className={`min-h-[38px] rounded-xl border px-2.5 text-xs font-semibold transition ${
                interactionMode === 'retouch' && retouchTool === item.id
                  ? 'border-sky-400 bg-violet-600/30 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <div className="space-y-0.5">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="retouch-size">Brush Size</label>
              <span className="font-mono-tabular text-sky-300">{retouchBrushSize}px</span>
            </div>
            <input
              id="retouch-size"
              type="range"
              min={10}
              max={120}
              value={retouchBrushSize}
              onChange={(e) => onChangeRetouchSize(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
          <div className="space-y-0.5">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="retouch-str">Intensity</label>
              <span className="font-mono-tabular text-sky-300">{retouchStrength}%</span>
            </div>
            <input
              id="retouch-str"
              type="range"
              min={10}
              max={100}
              value={retouchStrength}
              onChange={(e) => onChangeRetouchStrength(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
        </div>
      </div>

      {/* Split-Tone Color Grading */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-slate-200">Color Grading (Split Tone)</span>
          <button
            type="button"
            onClick={onResetColorGrading}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300 hover:text-sky-200"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="space-y-2">
          <div className="space-y-0.5">
            <div className="flex justify-between text-[11px] text-slate-300">
              <label htmlFor="cg-sh-hue">Shadows Hue</label>
              <span className="font-mono-tabular text-sky-300">{colorGrading.shadowsHue}°</span>
            </div>
            <input
              id="cg-sh-hue"
              type="range"
              min={0}
              max={360}
              value={colorGrading.shadowsHue}
              onChange={(e) => onChangeColorGrading('shadowsHue', Number(e.target.value), false)}
              onPointerUp={(e) => onChangeColorGrading('shadowsHue', Number((e.target as HTMLInputElement).value), true)}
              className="studio-slider"
            />
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-[11px] text-slate-300">
              <label htmlFor="cg-sh-sat">Shadows Tint Amount</label>
              <span className="font-mono-tabular text-sky-300">{colorGrading.shadowsSat}%</span>
            </div>
            <input
              id="cg-sh-sat"
              type="range"
              min={0}
              max={60}
              value={colorGrading.shadowsSat}
              onChange={(e) => onChangeColorGrading('shadowsSat', Number(e.target.value), false)}
              onPointerUp={(e) => onChangeColorGrading('shadowsSat', Number((e.target as HTMLInputElement).value), true)}
              className="studio-slider"
            />
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-[11px] text-slate-300">
              <label htmlFor="cg-hi-hue">Highlights Hue</label>
              <span className="font-mono-tabular text-sky-300">{colorGrading.highlightsHue}°</span>
            </div>
            <input
              id="cg-hi-hue"
              type="range"
              min={0}
              max={360}
              value={colorGrading.highlightsHue}
              onChange={(e) => onChangeColorGrading('highlightsHue', Number(e.target.value), false)}
              onPointerUp={(e) => onChangeColorGrading('highlightsHue', Number((e.target as HTMLInputElement).value), true)}
              className="studio-slider"
            />
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-[11px] text-slate-300">
              <label htmlFor="cg-hi-sat">Highlights Tint Amount</label>
              <span className="font-mono-tabular text-sky-300">{colorGrading.highlightsSat}%</span>
            </div>
            <input
              id="cg-hi-sat"
              type="range"
              min={0}
              max={60}
              value={colorGrading.highlightsSat}
              onChange={(e) => onChangeColorGrading('highlightsSat', Number(e.target.value), false)}
              onPointerUp={(e) => onChangeColorGrading('highlightsSat', Number((e.target as HTMLInputElement).value), true)}
              className="studio-slider"
            />
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-[11px] text-slate-300">
              <label htmlFor="cg-bal">Tone Balance</label>
              <span className="font-mono-tabular text-sky-300">{colorGrading.balance}</span>
            </div>
            <input
              id="cg-bal"
              type="range"
              min={-50}
              max={50}
              value={colorGrading.balance}
              onChange={(e) => onChangeColorGrading('balance', Number(e.target.value), false)}
              onPointerUp={(e) => onChangeColorGrading('balance', Number((e.target as HTMLInputElement).value), true)}
              className="studio-slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
