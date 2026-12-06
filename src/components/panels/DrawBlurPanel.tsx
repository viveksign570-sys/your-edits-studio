import React from 'react';
import {
  ArrowUpRight,
  Circle,
  Eraser,
  Highlighter,
  Minus,
  Paintbrush,
  Sparkles,
  Square,
  Trash2,
} from 'lucide-react';
import type { DrawToolKind } from '../../types/editor';

interface DrawBlurPanelProps {
  drawTool: DrawToolKind;
  brushSize: number;
  brushOpacity: number;
  brushColor: string;
  pixelBlockSize: number;
  onSelectDrawTool: (tool: DrawToolKind) => void;
  onChangeBrushSize: (val: number) => void;
  onChangeBrushOpacity: (val: number) => void;
  onChangeBrushColor: (color: string) => void;
  onChangePixelBlockSize: (val: number) => void;
  onClearDrawings: () => void;
  onClearPrivacy: () => void;
}

const SWATCHES = [
  '#FFFFFF',
  '#0F172A',
  '#38BDF8',
  '#8B5CF6',
  '#EC4899',
  '#EF4444',
  '#F59E0B',
  '#10B981',
];

export const DrawBlurPanel: React.FC<DrawBlurPanelProps> = ({
  drawTool,
  brushSize,
  brushOpacity,
  brushColor,
  pixelBlockSize,
  onSelectDrawTool,
  onChangeBrushSize,
  onChangeBrushOpacity,
  onChangeBrushColor,
  onChangePixelBlockSize,
  onClearDrawings,
  onClearPrivacy,
}) => {
  const isPrivacyOrBlur = drawTool === 'blur' || drawTool === 'pixelate' || drawTool === 'privacy-blur';

  return (
    <div className="space-y-5">
      {/* Freehand Brushes & Eraser */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Freehand Brushes</div>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'brush', label: 'Brush', Icon: Paintbrush },
              { id: 'neon', label: 'Neon Glow', Icon: Sparkles },
              { id: 'highlighter', label: 'Marker', Icon: Highlighter },
              { id: 'eraser', label: 'Eraser', Icon: Eraser },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectDrawTool(id)}
              className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                drawTool === id
                  ? 'border-sky-400 bg-violet-600/30 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              <Icon className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Draw Shapes (Line, Rectangle, Circle, Arrow) */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Draw Shapes on Canvas</div>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'line', label: 'Line', Icon: Minus },
              { id: 'rect', label: 'Rectangle', Icon: Square },
              { id: 'circle', label: 'Circle', Icon: Circle },
              { id: 'arrow', label: 'Arrow', Icon: ArrowUpRight },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectDrawTool(id)}
              className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition ${
                drawTool === id
                  ? 'border-sky-400 bg-violet-600/30 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              <Icon className="h-4 w-4 text-violet-300" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Blur, Pixelate & Privacy Blur */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Blur &amp; Privacy Brushes</div>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: 'blur', label: 'Blur' },
              { id: 'pixelate', label: 'Pixelate' },
              { id: 'privacy-blur', label: 'Privacy Blur' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectDrawTool(item.id)}
              className={`min-h-[40px] rounded-xl border px-2 text-xs font-semibold transition ${
                drawTool === item.id
                  ? 'border-sky-400 bg-sky-500/20 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {drawTool === 'pixelate' && (
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-xs text-slate-300">
              <label htmlFor="pixel-block">Mosaic Block Size</label>
              <span className="font-mono-tabular text-sky-300">{pixelBlockSize}px</span>
            </div>
            <input
              id="pixel-block"
              type="range"
              min={6}
              max={36}
              value={pixelBlockSize}
              onChange={(e) => onChangePixelBlockSize(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
        )}
      </div>

      {/* Brush Settings */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="brush-size">Brush / Stroke Size</label>
            <span className="font-mono-tabular text-sky-300">{brushSize}px</span>
          </div>
          <input
            id="brush-size"
            type="range"
            min={2}
            max={110}
            value={brushSize}
            onChange={(e) => onChangeBrushSize(Number(e.target.value))}
            className="studio-slider"
          />
        </div>

        {!isPrivacyOrBlur && (
          <>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <label htmlFor="brush-opacity">Opacity</label>
                <span className="font-mono-tabular text-sky-300">{brushOpacity}%</span>
              </div>
              <input
                id="brush-opacity"
                type="range"
                min={10}
                max={100}
                value={brushOpacity}
                onChange={(e) => onChangeBrushOpacity(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs text-slate-300">Brush Color</span>
              <div className="flex flex-wrap items-center gap-2">
                {SWATCHES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Select color ${c}`}
                    onClick={() => onChangeBrushColor(c)}
                    className={`h-7 w-7 rounded-full border-2 transition ${
                      brushColor.toUpperCase() === c
                        ? 'scale-110 border-sky-300 ring-2 ring-sky-400/50'
                        : 'border-white/20'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
                <input
                  type="color"
                  aria-label="Custom brush color"
                  value={brushColor}
                  onChange={(e) => onChangeBrushColor(e.target.value)}
                  className="h-7 w-7 cursor-pointer rounded-full border border-violet-500/40 bg-transparent"
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Clear Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onClearDrawings}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-rose-400/50 hover:text-rose-200"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Draw</span>
        </button>
        <button
          type="button"
          onClick={onClearPrivacy}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-violet-500/25 bg-[#121730] px-3 text-xs font-semibold text-slate-200 hover:border-rose-400/50 hover:text-rose-200"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Blur</span>
        </button>
      </div>
    </div>
  );
};
