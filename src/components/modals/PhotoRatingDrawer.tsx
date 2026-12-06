import React from 'react';
import { BarChart3, Sparkles, X } from 'lucide-react';
import type { PhotoHeuristicResult } from '../../engine/geometry';

interface PhotoRatingDrawerProps {
  open: boolean;
  result: PhotoHeuristicResult | null;
  hasImage: boolean;
  onClose: () => void;
  onAnalyzeNow: () => void;
  onApplyAutoEnhance: () => void;
}

export const PhotoRatingDrawer: React.FC<PhotoRatingDrawerProps> = ({
  open,
  result,
  hasImage,
  onClose,
  onAnalyzeNow,
  onApplyAutoEnhance,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="heuristicDrawerTitle"
      className="fixed bottom-4 right-4 z-40 flex w-[360px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-2xl border border-violet-500/35 bg-[#0F1429]/98 shadow-2xl shadow-violet-950/75 backdrop-blur-xl portal-enter"
    >
      <div className="flex items-center justify-between border-b border-violet-500/20 bg-[#121732] px-4 py-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <div>
            <h2 id="heuristicDrawerTitle" className="text-sm font-bold text-white">
              Photo Exposure &amp; Tone Check
            </h2>
            <p className="text-[11px] text-slate-400">
              Local pixel heuristic analyzer (luminance, contrast &amp; saturation)
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tone analyzer"
          className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-violet-500/20 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3.5 p-4 text-xs">
        <p className="rounded-lg border border-violet-500/20 bg-[#0A0E21] px-3 py-2 text-[11px] text-slate-300">
          This lightweight assistant computes mathematical luminance, contrast standard deviation, and HSV saturation directly from your canvas pixels in-browser. It is a transparent heuristic estimate, not a cloud AI critique.
        </p>

        {!hasImage ? (
          <div className="py-4 text-center text-slate-400">
            Open a photo first to run a local exposure and color balance check.
          </div>
        ) : result ? (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 px-3.5 py-2.5">
              <span className="font-semibold text-slate-200">Heuristic Balance Score</span>
              <span className="font-mono-tabular text-lg font-extrabold text-sky-300">
                {result.score} / 10
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-violet-500/20 bg-[#0A0E21] p-2">
                <div className="text-[10px] text-slate-400">Luminance</div>
                <div className="font-mono-tabular text-xs font-bold text-white">{result.avgLum}/255</div>
              </div>
              <div className="rounded-lg border border-violet-500/20 bg-[#0A0E21] p-2">
                <div className="text-[10px] text-slate-400">Contrast σ</div>
                <div className="font-mono-tabular text-xs font-bold text-white">{result.stdContrast}</div>
              </div>
              <div className="rounded-lg border border-violet-500/20 bg-[#0A0E21] p-2">
                <div className="text-[10px] text-slate-400">Saturation</div>
                <div className="font-mono-tabular text-xs font-bold text-white">{result.avgSat}%</div>
              </div>
            </div>

            <ul className="space-y-1 text-slate-200">
              {result.notes.map((n, i) => (
                <li key={i} className="leading-relaxed">
                  • {n}
                </li>
              ))}
            </ul>

            {result.tips.length > 0 && (
              <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 p-2.5 text-slate-200">
                <div className="mb-1 font-semibold text-violet-200">Suggested Adjustments</div>
                {result.tips.map((tip, i) => (
                  <p key={i} className="leading-relaxed text-[11px]">
                    {tip}
                  </p>
                ))}
              </div>
            )}
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            disabled={!hasImage}
            onClick={onAnalyzeNow}
            className="min-h-[38px] rounded-xl border border-sky-400/40 bg-sky-500/15 px-3 font-semibold text-sky-100 hover:bg-sky-500/25 disabled:opacity-40"
          >
            Analyze Canvas
          </button>
          <button
            type="button"
            disabled={!hasImage}
            onClick={onApplyAutoEnhance}
            className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-3 font-semibold text-white disabled:opacity-40"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Auto Balance</span>
          </button>
        </div>
      </div>
    </div>
  );
};
