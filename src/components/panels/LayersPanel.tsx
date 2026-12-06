import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  FolderPlus,
  Lock,
  Pencil,
  Trash2,
  Unlock,
} from 'lucide-react';
import type {
  BlendModeValue,
  InteractionMode,
  SmartGuidesConfig,
  StudioLayer,
} from '../../types/editor';

interface LayersPanelProps {
  layers: StudioLayer[];
  selectedLayerId: string | null;
  smartGuides: SmartGuidesConfig;
  interactionMode: InteractionMode;
  maskAction: 'hide' | 'reveal';
  maskEdge: 'soft' | 'hard';
  maskBrushSize: number;
  onSelectLayer: (id: string) => void;
  onUpdateLayer: (id: string, patch: Partial<StudioLayer>, commit?: boolean) => void;
  onMoveLayer: (id: string, direction: 'up' | 'down') => void;
  onDuplicateLayer: (id: string) => void;
  onDeleteLayer: (id: string) => void;
  onAssignGroup: (id: string, groupName: string) => void;
  onToggleGroupVisibility: (groupName: string) => void;
  onAlignLayer: (id: string, alignment: 'left' | 'center-x' | 'right' | 'top' | 'center-y' | 'bottom') => void;
  onUpdateSmartGuides: (patch: Partial<SmartGuidesConfig>) => void;
  onToggleMaskMode: () => void;
  onChangeMaskAction: (action: 'hide' | 'reveal') => void;
  onChangeMaskEdge: (edge: 'soft' | 'hard') => void;
  onChangeMaskBrushSize: (val: number) => void;
  onInvertMask: () => void;
  onResetMask: () => void;
}

const LAYER_TYPE_LABEL: Record<StudioLayer['type'], string> = {
  text: 'TXT',
  emoji: 'EMJ',
  sticker: 'STK',
  shape: 'SHP',
  image: 'IMG',
  watermark: 'WMK',
  meme: 'MEM',
};

export const LayersPanel: React.FC<LayersPanelProps> = ({
  layers,
  selectedLayerId,
  smartGuides,
  interactionMode,
  maskAction,
  maskEdge,
  maskBrushSize,
  onSelectLayer,
  onUpdateLayer,
  onMoveLayer,
  onDuplicateLayer,
  onDeleteLayer,
  onAssignGroup,
  onToggleGroupVisibility,
  onAlignLayer,
  onUpdateSmartGuides,
  onToggleMaskMode,
  onChangeMaskAction,
  onChangeMaskEdge,
  onChangeMaskBrushSize,
  onInvertMask,
  onResetMask,
}) => {
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [groupDraft, setGroupDraft] = useState('');

  const selected = layers.find((l) => l.id === selectedLayerId) || null;
  const groups = Array.from(new Set(layers.map((l) => l.groupName).filter(Boolean) as string[]));

  const commitRename = (id: string) => {
    const trimmed = renameDraft.trim();
    if (trimmed) onUpdateLayer(id, { name: trimmed }, true);
    setRenamingId(null);
  };

  return (
    <div className="space-y-5">
      {/* Layer Stack */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide text-slate-300">
            Layers ({layers.length})
          </span>
          {groups.length > 0 && (
            <span className="text-[11px] text-sky-300">{groups.length} group(s)</span>
          )}
        </div>

        {/* Layer Groups Strip */}
        {groups.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {groups.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => onToggleGroupVisibility(grp)}
                className="rounded-lg border border-violet-400/35 bg-violet-500/15 px-2.5 py-1 text-[11px] font-semibold text-violet-200 hover:bg-violet-500/25"
                title={`Toggle visibility of group "${grp}"`}
              >
                Group: {grp}
              </button>
            ))}
          </div>
        )}

        <div className="studio-scroll max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-violet-500/20 bg-[#0A0E21] p-2">
          {layers.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-slate-400">
              No overlay layers yet. Add text, emojis, stickers, shapes, or watermarks to manage them here.
            </div>
          ) : (
            [...layers].reverse().map((layer) => {
              const isSel = layer.id === selectedLayerId;
              const isRenaming = renamingId === layer.id;
              return (
                <div
                  key={layer.id}
                  onClick={() => onSelectLayer(layer.id)}
                  className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 transition ${
                    isSel
                      ? 'border-sky-400 bg-violet-600/25 text-white'
                      : 'border-violet-500/15 bg-[#10152E] text-slate-300 hover:border-violet-400/40'
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-sky-300">
                      {LAYER_TYPE_LABEL[layer.type]}
                    </span>
                    {isRenaming ? (
                      <input
                        type="text"
                        value={renameDraft}
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => setRenameDraft(e.target.value)}
                        onBlur={() => commitRename(layer.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitRename(layer.id);
                          if (e.key === 'Escape') setRenamingId(null);
                        }}
                        className="w-full rounded border border-sky-400 bg-[#080B18] px-1.5 py-0.5 text-xs text-white"
                      />
                    ) : (
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold">{layer.name}</div>
                        <div className="font-mono-tabular text-[10px] text-slate-400">
                          {Math.round(layer.opacity * 100)}%
                          {layer.groupName ? ` · ${layer.groupName}` : ''}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Rename ${layer.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setRenamingId(layer.id);
                        setRenameDraft(layer.name);
                      }}
                      className="grid h-7 w-7 place-items-center rounded text-slate-400 hover:bg-slate-800 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={layer.visible ? `Hide ${layer.name}` : `Show ${layer.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateLayer(layer.id, { visible: !layer.visible }, true);
                      }}
                      className="grid h-7 w-7 place-items-center rounded text-slate-400 hover:bg-slate-800 hover:text-sky-300"
                    >
                      {layer.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5 text-slate-500" />}
                    </button>
                    <button
                      type="button"
                      aria-label={layer.locked ? `Unlock ${layer.name}` : `Lock ${layer.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateLayer(layer.id, { locked: !layer.locked }, true);
                      }}
                      className="grid h-7 w-7 place-items-center rounded text-slate-400 hover:bg-slate-800 hover:text-amber-300"
                    >
                      {layer.locked ? <Lock className="h-3.5 w-3.5 text-amber-300" /> : <Unlock className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Layer Controls */}
        {selected && (
          <div className="space-y-3 rounded-xl border border-violet-500/20 bg-[#0C1126] p-3">
            <div className="space-y-0.5">
              <div className="flex justify-between text-xs text-slate-300">
                <label htmlFor="layer-op">Layer Opacity</label>
                <span className="font-mono-tabular text-sky-300">{Math.round(selected.opacity * 100)}%</span>
              </div>
              <input
                id="layer-op"
                type="range"
                min={0}
                max={100}
                value={Math.round(selected.opacity * 100)}
                onChange={(e) => onUpdateLayer(selected.id, { opacity: Number(e.target.value) / 100 }, false)}
                onPointerUp={() => onUpdateLayer(selected.id, {}, true)}
                className="studio-slider"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="layer-blend" className="block text-xs text-slate-300">
                Blend Mode
              </label>
              <select
                id="layer-blend"
                value={selected.blendMode}
                onChange={(e) => onUpdateLayer(selected.id, { blendMode: e.target.value as BlendModeValue }, true)}
                className="min-h-[38px] w-full rounded-lg border border-violet-500/25 bg-[#121730] px-2.5 text-xs text-white"
              >
                <option value="source-over">Normal</option>
                <option value="multiply">Multiply</option>
                <option value="screen">Screen</option>
                <option value="overlay">Overlay</option>
                <option value="soft-light">Soft Light</option>
                <option value="darken">Darken</option>
                <option value="lighten">Lighten</option>
              </select>
            </div>

            {/* Layer Order / Duplicate / Delete */}
            <div className="grid grid-cols-4 gap-1.5">
              <button
                type="button"
                onClick={() => onMoveLayer(selected.id, 'up')}
                title="Move Layer Up"
                className="flex min-h-[38px] flex-col items-center justify-center rounded-lg border border-violet-500/20 bg-[#121730] text-[10px] font-semibold text-slate-200 hover:border-sky-400"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Up</span>
              </button>
              <button
                type="button"
                onClick={() => onMoveLayer(selected.id, 'down')}
                title="Move Layer Down"
                className="flex min-h-[38px] flex-col items-center justify-center rounded-lg border border-violet-500/20 bg-[#121730] text-[10px] font-semibold text-slate-200 hover:border-sky-400"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Down</span>
              </button>
              <button
                type="button"
                onClick={() => onDuplicateLayer(selected.id)}
                title="Duplicate Layer"
                className="flex min-h-[38px] flex-col items-center justify-center rounded-lg border border-violet-500/20 bg-[#121730] text-[10px] font-semibold text-slate-200 hover:border-sky-400"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clone</span>
              </button>
              <button
                type="button"
                onClick={() => onDeleteLayer(selected.id)}
                title="Delete Layer"
                className="flex min-h-[38px] flex-col items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-[10px] font-semibold text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete</span>
              </button>
            </div>

            {/* Layer Grouping */}
            <div className="flex gap-1.5">
              <input
                type="text"
                value={groupDraft}
                onChange={(e) => setGroupDraft(e.target.value)}
                placeholder="Assign group name..."
                aria-label="Layer group name"
                className="min-h-[36px] flex-1 rounded-lg border border-violet-500/25 bg-[#121730] px-2.5 text-xs text-white placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => {
                  onAssignGroup(selected.id, groupDraft.trim());
                  setGroupDraft('');
                }}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-violet-400/35 bg-violet-600/25 px-2.5 text-xs font-semibold text-white"
              >
                <FolderPlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Group</span>
              </button>
            </div>

            {/* Quick Layer Alignment */}
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-slate-400">Align Selected Layer</div>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    { id: 'left', label: 'Left' },
                    { id: 'center-x', label: 'Center X' },
                    { id: 'right', label: 'Right' },
                    { id: 'top', label: 'Top' },
                    { id: 'center-y', label: 'Center Y' },
                    { id: 'bottom', label: 'Bottom' },
                  ] as const
                ).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onAlignLayer(selected.id, a.id)}
                    className="min-h-[30px] rounded-md border border-violet-500/20 bg-[#121730] text-[11px] font-medium text-slate-200 hover:border-sky-400"
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Smart Guides & Alignment Settings */}
      <div className="space-y-2 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Smart Guides &amp; Snapping</div>
        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
          <input
            type="checkbox"
            checked={smartGuides.enabled}
            onChange={(e) => onUpdateSmartGuides({ enabled: e.target.checked })}
            className="h-4 w-4 accent-sky-400"
          />
          <span>Smart Alignment Guides (Center, Edge, Spacing)</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
          <input
            type="checkbox"
            checked={smartGuides.snapToGrid}
            onChange={(e) => onUpdateSmartGuides({ snapToGrid: e.target.checked })}
            className="h-4 w-4 accent-violet-500"
          />
          <span>Snap Layers to Active Grid</span>
        </label>
      </div>

      {/* Non-Destructive Layer Masking */}
      <div className="space-y-2.5">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Edit Masking (Hide / Reveal)</div>
        <button
          type="button"
          onClick={onToggleMaskMode}
          className={`min-h-[40px] w-full rounded-xl border text-xs font-semibold transition ${
            interactionMode === 'mask'
              ? 'border-sky-400 bg-sky-500/25 text-white'
              : 'border-violet-500/25 bg-[#0E132B] text-slate-200 hover:border-sky-400/50'
          }`}
        >
          {interactionMode === 'mask' ? 'Mask Brush: ACTIVE (Paint on Photo)' : 'Enable Mask Brush'}
        </button>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onChangeMaskAction('hide')}
            className={`min-h-[34px] rounded-lg border text-xs font-semibold ${
              maskAction === 'hide' ? 'border-sky-400 bg-violet-600/30 text-white' : 'border-violet-500/20 bg-[#0E132B] text-slate-400'
            }`}
          >
            Hide Edits
          </button>
          <button
            type="button"
            onClick={() => onChangeMaskAction('reveal')}
            className={`min-h-[34px] rounded-lg border text-xs font-semibold ${
              maskAction === 'reveal' ? 'border-sky-400 bg-violet-600/30 text-white' : 'border-violet-500/20 bg-[#0E132B] text-slate-400'
            }`}
          >
            Reveal Edits
          </button>
          <button
            type="button"
            onClick={() => onChangeMaskEdge('soft')}
            className={`min-h-[34px] rounded-lg border text-xs font-semibold ${
              maskEdge === 'soft' ? 'border-sky-400 bg-violet-600/30 text-white' : 'border-violet-500/20 bg-[#0E132B] text-slate-400'
            }`}
          >
            Soft Edge
          </button>
          <button
            type="button"
            onClick={() => onChangeMaskEdge('hard')}
            className={`min-h-[34px] rounded-lg border text-xs font-semibold ${
              maskEdge === 'hard' ? 'border-sky-400 bg-violet-600/30 text-white' : 'border-violet-500/20 bg-[#0E132B] text-slate-400'
            }`}
          >
            Hard Edge
          </button>
        </div>

        <div className="space-y-0.5">
          <div className="flex justify-between text-xs text-slate-300">
            <label htmlFor="mask-sz">Mask Brush Size</label>
            <span className="font-mono-tabular text-sky-300">{maskBrushSize}px</span>
          </div>
          <input
            id="mask-sz"
            type="range"
            min={10}
            max={150}
            value={maskBrushSize}
            onChange={(e) => onChangeMaskBrushSize(Number(e.target.value))}
            className="studio-slider"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onInvertMask}
            className="min-h-[38px] rounded-xl border border-violet-500/25 bg-[#121730] text-xs font-semibold text-slate-200 hover:border-sky-400/50"
          >
            Invert Mask
          </button>
          <button
            type="button"
            onClick={onResetMask}
            className="min-h-[38px] rounded-xl border border-violet-500/25 bg-[#121730] text-xs font-semibold text-slate-200 hover:border-sky-400/50"
          >
            Reset Mask
          </button>
        </div>
      </div>
    </div>
  );
};
