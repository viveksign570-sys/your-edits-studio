import React, { useState } from 'react';
import {
  ArrowRight,
  Circle,
  Diamond,
  Heart,
  Hexagon,
  ImagePlus,
  Minus,
  Square,
  Star,
  Triangle,
} from 'lucide-react';
import type { StudioLayer, VectorShapeKind } from '../../types/editor';

interface StickersShapesPanelProps {
  selectedLayer: StudioLayer | null;
  onAddSticker: (emoji: string) => void;
  onAddShape: (config: {
    kind: VectorShapeKind;
    fillColor: string;
    strokeColor: string;
    strokeWidth: number;
    filled: boolean;
  }) => void;
  onAddCustomImageSticker: (file: File) => void;
  onUpdateSelectedLayer: (patch: Partial<StudioLayer>, commit?: boolean) => void;
}

const STICKER_GROUPS: Array<{ title: string; items: string[] }> = [
  { title: 'Highlights & Badges', items: ['⭐', '✨', '🔥', '👑', '💎', '🎯', '⚡', '🏆'] },
  { title: 'Hearts & Expressions', items: ['❤️', '💜', '💙', '😎', '🥳', '🤩', '🙌', '💯'] },
  { title: 'Arrows & Creative', items: ['➡️', '⬆️', '↘️', '📸', '🎬', '🎨', '🎵', '🌈'] },
];

const VECTOR_SHAPES: Array<{ kind: VectorShapeKind; label: string; Icon: React.ComponentType<{ className?: string }> }> = [
  { kind: 'rect', label: 'Rectangle', Icon: Square },
  { kind: 'rounded-rect', label: 'Rounded', Icon: Square },
  { kind: 'circle', label: 'Circle', Icon: Circle },
  { kind: 'triangle', label: 'Triangle', Icon: Triangle },
  { kind: 'star', label: 'Star', Icon: Star },
  { kind: 'heart', label: 'Heart', Icon: Heart },
  { kind: 'arrow', label: 'Arrow', Icon: ArrowRight },
  { kind: 'diamond', label: 'Diamond', Icon: Diamond },
  { kind: 'hexagon', label: 'Hexagon', Icon: Hexagon },
  { kind: 'line', label: 'Line', Icon: Minus },
];

export const StickersShapesPanel: React.FC<StickersShapesPanelProps> = ({
  selectedLayer,
  onAddSticker,
  onAddShape,
  onAddCustomImageSticker,
  onUpdateSelectedLayer,
}) => {
  const [fillColor, setFillColor] = useState('#8B5CF6');
  const [strokeColor, setStrokeColor] = useState('#38BDF8');
  const [strokeWidth, setStrokeWidth] = useState(4);
  const [filled, setFilled] = useState(true);

  const isShapeSelected = selectedLayer?.type === 'shape';

  return (
    <div className="space-y-5">
      {/* Vector Shapes */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Geometric &amp; Vector Shapes</div>

        <div className="grid grid-cols-2 gap-2">
          {VECTOR_SHAPES.map(({ kind, label, Icon }) => (
            <button
              key={kind}
              type="button"
              onClick={() => onAddShape({ kind, fillColor, strokeColor, strokeWidth, filled })}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-violet-500/20 bg-[#0E132B] px-3 text-xs font-semibold text-slate-200 transition hover:border-sky-400/60 hover:bg-violet-600/20"
            >
              <Icon className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Shape Fill & Stroke Controls */}
        <div className="space-y-2.5 rounded-xl border border-violet-500/20 bg-[#0C1126] p-3">
          <div className="flex items-center justify-between gap-2">
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={isShapeSelected ? selectedLayer.filled !== false : filled}
                onChange={(e) => {
                  setFilled(e.target.checked);
                  if (isShapeSelected) onUpdateSelectedLayer({ filled: e.target.checked }, true);
                }}
                className="h-4 w-4 accent-violet-500"
              />
              <span>Fill</span>
              <input
                type="color"
                aria-label="Shape fill color"
                value={isShapeSelected ? selectedLayer.fillColor || fillColor : fillColor}
                onChange={(e) => {
                  setFillColor(e.target.value);
                  if (isShapeSelected) onUpdateSelectedLayer({ fillColor: e.target.value }, false);
                }}
                className="h-7 w-7 cursor-pointer rounded border border-violet-500/30 bg-transparent"
              />
            </label>

            <label className="flex items-center gap-2 text-xs text-slate-300">
              <span>Stroke</span>
              <input
                type="color"
                aria-label="Shape stroke color"
                value={isShapeSelected ? selectedLayer.strokeColor || strokeColor : strokeColor}
                onChange={(e) => {
                  setStrokeColor(e.target.value);
                  if (isShapeSelected) onUpdateSelectedLayer({ strokeColor: e.target.value }, false);
                }}
                className="h-7 w-7 cursor-pointer rounded border border-violet-500/30 bg-transparent"
              />
            </label>
          </div>

          <div className="space-y-0.5">
            <div className="flex justify-between text-[11px] text-slate-300">
              <label htmlFor="shape-stroke-w">Stroke Width</label>
              <span className="font-mono-tabular text-sky-300">
                {isShapeSelected ? selectedLayer.strokeWidth ?? strokeWidth : strokeWidth}px
              </span>
            </div>
            <input
              id="shape-stroke-w"
              type="range"
              min={0}
              max={24}
              value={isShapeSelected ? selectedLayer.strokeWidth ?? strokeWidth : strokeWidth}
              onChange={(e) => {
                const v = Number(e.target.value);
                setStrokeWidth(v);
                if (isShapeSelected) onUpdateSelectedLayer({ strokeWidth: v }, false);
              }}
              onPointerUp={() => {
                if (isShapeSelected) onUpdateSelectedLayer({}, true);
              }}
              className="studio-slider"
            />
          </div>
        </div>
      </div>

      {/* Custom Image Sticker Upload */}
      <div className="space-y-2 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Custom Image Sticker</div>
        <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-sky-400/45 bg-sky-500/10 px-3 text-xs font-semibold text-sky-200 transition hover:bg-sky-500/20">
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          <span>Upload PNG / Logo Sticker</span>
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onAddCustomImageSticker(f);
              e.target.value = '';
            }}
          />
        </label>
        <p className="text-[11px] text-slate-400">
          Placed as an editable layer—move, resize, rotate, change opacity, or reorder anytime.
        </p>
      </div>

      {/* Built-in Stickers */}
      <div className="space-y-3">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Decorative Stickers</div>
        {STICKER_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1.5">
            <div className="text-[11px] font-medium text-slate-400">{group.title}</div>
            <div className="grid grid-cols-4 gap-1.5">
              {group.items.map((sticker) => (
                <button
                  key={sticker}
                  type="button"
                  onClick={() => onAddSticker(sticker)}
                  aria-label={`Add sticker ${sticker}`}
                  className="grid h-11 place-items-center rounded-xl border border-violet-500/20 bg-[#0E132B] text-xl transition hover:scale-105 hover:border-sky-400"
                >
                  {sticker}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
