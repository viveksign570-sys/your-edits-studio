import React, { useState } from 'react';
import { Download, Grid, ImagePlus, Layers } from 'lucide-react';
import type { CollageLayoutId, CollageSlot, CollageState } from '../../types/editor';

interface CollagePanelProps {
  collage: CollageState;
  onChangeCollage: (patch: Partial<CollageState>) => void;
  onSetSlotImage: (slotIndex: number, file: File) => void;
  onUpdateSlotTransform: (slotIndex: number, patch: Partial<CollageSlot>) => void;
  onLoadCurrentPhotoIntoSlot: (slotIndex: number) => void;
  onApplyCollageToCanvas: () => void;
  onExportCollageDirect: () => void;
}

const LAYOUTS: Array<{ id: CollageLayoutId; label: string; count: number }> = [
  { id: '2v', label: '2 Vertical', count: 2 },
  { id: '2h', label: '2 Horizontal', count: 2 },
  { id: '3featured', label: '3 Featured', count: 3 },
  { id: '3cols', label: '3 Columns', count: 3 },
  { id: '4grid', label: '4 Grid (2×2)', count: 4 },
  { id: '6grid', label: '6 Grid (3×2)', count: 6 },
];

export const CollagePanel: React.FC<CollagePanelProps> = ({
  collage,
  onChangeCollage,
  onSetSlotImage,
  onUpdateSlotTransform,
  onLoadCurrentPhotoIntoSlot,
  onApplyCollageToCanvas,
  onExportCollageDirect,
}) => {
  const [selectedSlot, setSelectedSlot] = useState(0);
  const activeLayout = LAYOUTS.find((l) => l.id === collage.layout) || LAYOUTS[0];
  const slotCount = activeLayout.count;
  const activeSlotObj = collage.slots[selectedSlot] || collage.slots[0];

  return (
    <div className="space-y-5">
      {/* Layout Templates */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-300">
          <Grid className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <span>Collage Layouts (6 Templates)</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {LAYOUTS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                onChangeCollage({ layout: l.id });
                if (selectedSlot >= l.count) setSelectedSlot(0);
              }}
              className={`min-h-[42px] rounded-xl border px-3 text-xs font-semibold transition ${
                collage.layout === l.id
                  ? 'border-sky-400 bg-violet-600/25 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300 hover:border-violet-400/50'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Image Slots with Drag & Drop */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">
          Photo Slots (Click or Drop Image)
        </div>

        <div className="grid grid-cols-2 gap-2">
          {Array.from({ length: slotCount }).map((_, idx) => {
            const slot = collage.slots[idx];
            const isSelected = selectedSlot === idx;
            return (
              <div
                key={idx}
                onClick={() => setSelectedSlot(idx)}
                onDragOver={(e) => {
                  e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const file = e.dataTransfer.files?.[0];
                  if (file) onSetSlotImage(idx, file);
                }}
                className={`flex flex-col gap-1.5 rounded-xl border p-2 transition ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/10'
                    : 'border-violet-500/20 bg-[#0E132B]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
                  <span>Slot {idx + 1}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onLoadCurrentPhotoIntoSlot(idx);
                    }}
                    className="text-[10px] text-sky-300 hover:underline"
                    title="Use current canvas image"
                  >
                    Use Current
                  </button>
                </div>

                <label className="relative flex h-16 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-violet-400/35 bg-[#080B18]">
                  {slot?.src ? (
                    <img
                      src={slot.src}
                      alt={`Collage slot ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                      <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Upload</span>
                    </span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) onSetSlotImage(idx, f);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
            );
          })}
        </div>

        {/* Individual Image Positioning for Selected Slot */}
        {activeSlotObj && (
          <div className="space-y-2 rounded-xl border border-violet-500/20 bg-[#0C1126] p-3">
            <div className="text-[11px] font-semibold text-sky-300">
              Positioning — Slot {selectedSlot + 1}
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[11px] text-slate-300">
                <label htmlFor="slot-ox">Pan Horizontal</label>
                <span className="font-mono-tabular">{Math.round(activeSlotObj.offsetX * 100)}%</span>
              </div>
              <input
                id="slot-ox"
                type="range"
                min={-100}
                max={100}
                value={Math.round(activeSlotObj.offsetX * 100)}
                onChange={(e) => onUpdateSlotTransform(selectedSlot, { offsetX: Number(e.target.value) / 100 })}
                className="studio-slider"
              />
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[11px] text-slate-300">
                <label htmlFor="slot-oy">Pan Vertical</label>
                <span className="font-mono-tabular">{Math.round(activeSlotObj.offsetY * 100)}%</span>
              </div>
              <input
                id="slot-oy"
                type="range"
                min={-100}
                max={100}
                value={Math.round(activeSlotObj.offsetY * 100)}
                onChange={(e) => onUpdateSlotTransform(selectedSlot, { offsetY: Number(e.target.value) / 100 })}
                className="studio-slider"
              />
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[11px] text-slate-300">
                <label htmlFor="slot-sc">Zoom</label>
                <span className="font-mono-tabular">{Math.round(activeSlotObj.scale * 100)}%</span>
              </div>
              <input
                id="slot-sc"
                type="range"
                min={100}
                max={240}
                value={Math.round(activeSlotObj.scale * 100)}
                onChange={(e) => onUpdateSlotTransform(selectedSlot, { scale: Number(e.target.value) / 100 })}
                className="studio-slider"
              />
            </div>
          </div>
        )}
      </div>

      {/* Spacing, Radius & Background Color */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="space-y-0.5">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="col-gap">Spacing</label>
            <span className="font-mono-tabular text-sky-300">{collage.spacing}px</span>
          </div>
          <input
            id="col-gap"
            type="range"
            min={0}
            max={40}
            value={collage.spacing}
            onChange={(e) => onChangeCollage({ spacing: Number(e.target.value) })}
            className="studio-slider"
          />
        </div>

        <div className="space-y-0.5">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="col-rad">Corner Radius</label>
            <span className="font-mono-tabular text-sky-300">{collage.cornerRadius}px</span>
          </div>
          <input
            id="col-rad"
            type="range"
            min={0}
            max={48}
            value={collage.cornerRadius}
            onChange={(e) => onChangeCollage({ cornerRadius: Number(e.target.value) })}
            className="studio-slider"
          />
        </div>

        <div className="flex items-center justify-between">
          <label htmlFor="col-bg" className="text-xs text-slate-300">
            Background Color
          </label>
          <input
            id="col-bg"
            type="color"
            value={collage.backgroundColor}
            onChange={(e) => onChangeCollage({ backgroundColor: e.target.value })}
            className="h-8 w-10 cursor-pointer rounded border border-violet-500/30 bg-transparent"
          />
        </div>
      </div>

      {/* Build & Export Actions */}
      <div className="space-y-2">
        <button
          type="button"
          onClick={onApplyCollageToCanvas}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-4 text-xs font-semibold text-white shadow hover:brightness-110"
        >
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>Open Collage in Editor</span>
        </button>

        <button
          type="button"
          onClick={onExportCollageDirect}
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-[#121730] px-4 text-xs font-semibold text-slate-100 hover:border-sky-400/60"
        >
          <Download className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <span>Download Collage PNG</span>
        </button>
      </div>
    </div>
  );
};
