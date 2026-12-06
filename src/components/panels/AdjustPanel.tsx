import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import {
  DEFAULT_ADJUSTMENTS,
  DEFAULT_CURVES,
  type AdjustmentsState,
  type CurveChannel,
  type CurvesState,
} from '../../types/editor';
import { buildCurveLUT } from '../../engine/geometry';

interface AdjustPanelProps {
  adjustments: AdjustmentsState;
  curves: CurvesState;
  histogramCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  onChangeAdjustment: <K extends keyof AdjustmentsState>(key: K, value: AdjustmentsState[K], commit?: boolean) => void;
  onResetAdjustment: (key: keyof AdjustmentsState) => void;
  onResetAllAdjustments: () => void;
  onChangeCurve: (channel: CurveChannel, point: 's' | 'm' | 'h', value: number, commit?: boolean) => void;
  onResetCurves: () => void;
  onAutoEnhance: () => void;
}

const TONE_SLIDERS: Array<{
  key: keyof AdjustmentsState;
  label: string;
  min: number;
  max: number;
  suffix: string;
}> = [
  { key: 'exposure', label: 'Exposure', min: -50, max: 50, suffix: '' },
  { key: 'brightness', label: 'Brightness', min: 0, max: 200, suffix: '%' },
  { key: 'contrast', label: 'Contrast', min: 0, max: 200, suffix: '%' },
  { key: 'highlights', label: 'Highlights', min: -50, max: 50, suffix: '' },
  { key: 'shadows', label: 'Shadows', min: -50, max: 50, suffix: '' },
  { key: 'saturation', label: 'Saturation', min: 0, max: 200, suffix: '%' },
  { key: 'temperature', label: 'Temperature', min: -50, max: 50, suffix: '' },
  { key: 'tint', label: 'Tint', min: -50, max: 50, suffix: '' },
];

const DETAIL_SLIDERS: Array<{
  key: keyof AdjustmentsState;
  label: string;
  min: number;
  max: number;
  suffix: string;
}> = [
  { key: 'sharpness', label: 'Sharpness', min: 0, max: 100, suffix: '%' },
  { key: 'grain', label: 'Grain', min: 0, max: 100, suffix: '%' },
  { key: 'vignette', label: 'Vignette', min: 0, max: 100, suffix: '%' },
  { key: 'blur', label: 'Blur', min: 0, max: 12, suffix: 'px' },
];

const CHANNEL_META: Record<CurveChannel, { label: string; color: string }> = {
  rgb: { label: 'RGB', color: '#A78BFA' },
  r: { label: 'Red', color: '#F87171' },
  g: { label: 'Green', color: '#34D399' },
  b: { label: 'Blue', color: '#38BDF8' },
};

export const AdjustPanel: React.FC<AdjustPanelProps> = ({
  adjustments,
  curves,
  histogramCanvasRef,
  onChangeAdjustment,
  onResetAdjustment,
  onResetAllAdjustments,
  onChangeCurve,
  onResetCurves,
  onAutoEnhance,
}) => {
  const [activeChannel, setActiveChannel] = useState<CurveChannel>('rgb');
  const curveCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingHandleRef = useRef<'s' | 'm' | 'h' | null>(null);

  useEffect(() => {
    const c = curveCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const w = c.width;
    const h = c.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.22)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo((w / 4) * i, 0);
      ctx.lineTo((w / 4) * i, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (h / 4) * i);
      ctx.lineTo(w, (h / 4) * i);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(w, 0);
    ctx.stroke();
    ctx.setLineDash([]);

    const lut = buildCurveLUT(curves[activeChannel]);
    const strokeColor = CHANNEL_META[activeChannel].color;

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x < 256; x++) {
      const px = (x / 255) * w;
      const py = h - (lut[x] / 255) * h;
      if (x === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    const handles = [
      { x: 0.25 * w, y: h - (lut[64] / 255) * h },
      { x: 0.5 * w, y: h - (lut[128] / 255) * h },
      { x: 0.75 * w, y: h - (lut[192] / 255) * h },
    ];
    for (const pt of handles) {
      ctx.fillStyle = '#080B18';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  }, [curves, activeChannel]);

  const handleCurvePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    draggingHandleRef.current = nx < 0.38 ? 's' : nx < 0.63 ? 'm' : 'h';
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCurvePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const handle = draggingHandleRef.current;
    if (!handle) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const baseVal = handle === 's' ? 64 : handle === 'm' ? 128 : 192;
    const offset = Math.max(-60, Math.min(60, Math.round((1 - ny) * 255 - baseVal)));
    onChangeCurve(activeChannel, handle, offset, false);
  };

  const handleCurvePointerUp = () => {
    if (draggingHandleRef.current) {
      const h = draggingHandleRef.current;
      draggingHandleRef.current = null;
      onChangeCurve(activeChannel, h, curves[activeChannel][h], true);
    }
  };

  const renderSlider = (item: (typeof TONE_SLIDERS)[number]) => {
    const val = adjustments[item.key];
    const isModified = val !== DEFAULT_ADJUSTMENTS[item.key];
    return (
      <div key={item.key} className="space-y-1">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor={`adj-${item.key}`} className="font-medium text-slate-200">
            {item.label}
          </label>
          <div className="flex items-center gap-1.5">
            <output
              htmlFor={`adj-${item.key}`}
              className="font-mono-tabular text-[11px] font-semibold text-sky-300"
            >
              {val > 0 && item.min < 0 ? `+${val}` : val}
              {item.suffix}
            </output>
            {isModified && (
              <button
                type="button"
                onClick={() => onResetAdjustment(item.key)}
                title={`Reset ${item.label}`}
                aria-label={`Reset ${item.label}`}
                className="grid h-5 w-5 place-items-center rounded text-slate-400 transition hover:bg-violet-500/20 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
        <input
          id={`adj-${item.key}`}
          type="range"
          min={item.min}
          max={item.max}
          value={val}
          onChange={(e) => onChangeAdjustment(item.key, Number(e.target.value), false)}
          onPointerUp={(e) => onChangeAdjustment(item.key, Number((e.target as HTMLInputElement).value), true)}
          onKeyUp={(e) => onChangeAdjustment(item.key, Number((e.target as HTMLInputElement).value), true)}
          className="studio-slider"
        />
      </div>
    );
  };

  const activeCurve = curves[activeChannel];
  const isCurvesModified = JSON.stringify(curves) !== JSON.stringify(DEFAULT_CURVES);

  return (
    <div className="space-y-5">
      {/* Auto-Enhance Card */}
      <div className="rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-600/15 via-[#131936] to-sky-500/10 p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-white">Auto Enhance</div>
            <p className="text-xs text-slate-400">Balances tone, exposure, and contrast locally</p>
          </div>
          <Sparkles className="h-4 w-4 text-sky-300" aria-hidden="true" />
        </div>
        <button
          type="button"
          onClick={onAutoEnhance}
          className="min-h-[40px] w-full rounded-lg bg-gradient-to-r from-sky-500 to-violet-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-violet-900/40 transition hover:brightness-110"
        >
          Apply Auto Enhance
        </button>
      </div>

      {/* Live RGB Histogram */}
      <div className="space-y-2 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">RGB Histogram</div>
        <div className="overflow-hidden rounded-lg border border-violet-500/20 bg-[#090D1D] p-1.5">
          <canvas
            ref={histogramCanvasRef}
            width={280}
            height={76}
            aria-label="Live RGB tonal histogram"
            className="block h-[74px] w-full"
          />
        </div>
      </div>

      {/* Light & Color */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Light &amp; Color</div>
        {TONE_SLIDERS.map(renderSlider)}
      </div>

      {/* Detail & Texture */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Detail &amp; Atmosphere</div>
        {DETAIL_SLIDERS.map(renderSlider)}
      </div>

      {/* RGB Tone Curves */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-slate-300">RGB Tone Curves</span>
          {isCurvesModified && (
            <button
              type="button"
              onClick={onResetCurves}
              className="text-xs font-semibold text-sky-300 hover:text-sky-200"
            >
              Reset Curves
            </button>
          )}
        </div>

        <div className="grid grid-cols-4 gap-1.5" role="group" aria-label="Tone curve channels">
          {(['rgb', 'r', 'g', 'b'] as CurveChannel[]).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setActiveChannel(ch)}
              className={`min-h-[34px] rounded-lg border text-xs font-semibold transition ${
                activeChannel === ch
                  ? 'border-sky-400 bg-violet-600/30 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-400 hover:text-slate-200'
              }`}
            >
              {CHANNEL_META[ch].label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-violet-500/20 bg-[#090D1D] p-2.5">
          <canvas
            ref={curveCanvasRef}
            width={260}
            height={144}
            onPointerDown={handleCurvePointerDown}
            onPointerMove={handleCurvePointerMove}
            onPointerUp={handleCurvePointerUp}
            onPointerCancel={handleCurvePointerUp}
            aria-label="Interactive RGB tone curve graph"
            className="block h-[140px] w-full cursor-ns-resize touch-none rounded-lg"
          />

          <div className="mt-3 space-y-2">
            {(
              [
                { k: 's', label: 'Shadows' },
                { k: 'm', label: 'Midtones' },
                { k: 'h', label: 'Highlights' },
              ] as const
            ).map(({ k, label }) => (
              <div key={k} className="space-y-0.5">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <label htmlFor={`curve-${k}`}>{label}</label>
                  <span className="font-mono-tabular text-sky-300">{activeCurve[k]}</span>
                </div>
                <input
                  id={`curve-${k}`}
                  type="range"
                  min={-60}
                  max={60}
                  value={activeCurve[k]}
                  onChange={(e) => onChangeCurve(activeChannel, k, Number(e.target.value), false)}
                  onPointerUp={(e) =>
                    onChangeCurve(activeChannel, k, Number((e.target as HTMLInputElement).value), true)
                  }
                  className="studio-slider"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reset All */}
      <button
        type="button"
        onClick={onResetAllAdjustments}
        className="min-h-[42px] w-full rounded-xl border border-violet-500/25 bg-[#121730] px-4 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
      >
        Reset All Adjustments
      </button>
    </div>
  );
};
