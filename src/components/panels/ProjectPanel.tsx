import React, { useState } from 'react';
import { HardDrive, RotateCcw, Save, Trash2, UploadCloud } from 'lucide-react';
import type { CanvasBgMode } from '../../types/editor';

interface ProjectPanelProps {
  fileName: string;
  saveStatus: string;
  lastSavedAt: number | null;
  hasSavedSession: boolean;
  canvasBg: CanvasBgMode;
  onChangeFileName: (name: string) => void;
  onSaveProject: () => void;
  onRestoreSession: () => void;
  onResetAllEdits: () => void;
  onClearProjectConfirmed: () => void;
  onChangeCanvasBg: (bg: CanvasBgMode) => void;
}

export const ProjectPanel: React.FC<ProjectPanelProps> = ({
  fileName,
  saveStatus,
  lastSavedAt,
  hasSavedSession,
  canvasBg,
  onChangeFileName,
  onSaveProject,
  onRestoreSession,
  onResetAllEdits,
  onClearProjectConfirmed,
  onChangeCanvasBg,
}) => {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  return (
    <div className="space-y-5">
      {/* Project Info & Storage */}
      <div className="space-y-3 border-b border-violet-500/15 pb-4">
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-300">
          <HardDrive className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <span>Local Project Storage</span>
        </div>

        <div className="space-y-1">
          <label htmlFor="proj-name" className="block text-xs text-slate-400">
            Project Name
          </label>
          <input
            id="proj-name"
            type="text"
            value={fileName}
            onChange={(e) => onChangeFileName(e.target.value)}
            className="min-h-[40px] w-full rounded-xl border border-violet-500/25 bg-[#0E132B] px-3 text-xs font-medium text-white"
          />
        </div>

        <div className="rounded-xl border border-violet-500/20 bg-[#0C1126] p-3 text-xs text-slate-300">
          <div className="flex justify-between">
            <span className="text-slate-400">Autosave Status</span>
            <span className="font-mono-tabular font-semibold text-sky-300">{saveStatus}</span>
          </div>
          {lastSavedAt && (
            <div className="mt-1 flex justify-between">
              <span className="text-slate-400">Last Saved</span>
              <span className="font-mono-tabular text-slate-200">
                {new Date(lastSavedAt).toLocaleTimeString()}
              </span>
            </div>
          )}
          <p className="mt-2 text-[11px] text-slate-400">
            Stored locally in IndexedDB with localStorage fallback. Your photos never leave this browser.
          </p>
        </div>

        <button
          type="button"
          onClick={onSaveProject}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-4 text-xs font-semibold text-white shadow hover:brightness-110"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>Save Project Now</span>
        </button>

        {hasSavedSession && (
          <button
            type="button"
            onClick={onRestoreSession}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-4 text-xs font-semibold text-sky-200 hover:bg-sky-500/20"
          >
            <UploadCloud className="h-4 w-4" aria-hidden="true" />
            <span>Restore Last Saved Session</span>
          </button>
        )}
      </div>

      {/* Canvas Stage Background */}
      <div className="space-y-2.5 border-b border-violet-500/15 pb-4">
        <div className="text-xs font-semibold tracking-wide text-slate-300">Canvas Stage Backdrop</div>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { id: 'checker', label: 'Transparency Grid' },
              { id: 'dark', label: 'Deep Navy' },
              { id: 'obsidian', label: 'Obsidian Black' },
              { id: 'light', label: 'Neutral Light' },
            ] as const
          ).map((bg) => (
            <button
              key={bg.id}
              type="button"
              onClick={() => onChangeCanvasBg(bg.id)}
              className={`min-h-[38px] rounded-xl border px-2.5 text-xs font-semibold ${
                canvasBg === bg.id
                  ? 'border-sky-400 bg-violet-600/25 text-white'
                  : 'border-violet-500/20 bg-[#0E132B] text-slate-300'
              }`}
            >
              {bg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Destructive Actions with Safe Confirmation */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={onResetAllEdits}
          className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-violet-500/25 bg-[#121730] px-4 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
        >
          <RotateCcw className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <span>Reset All Edits to Original</span>
        </button>

        {!confirmClearOpen ? (
          <button
            type="button"
            onClick={() => setConfirmClearOpen(true)}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Clear Saved Project</span>
          </button>
        ) : (
          <div className="space-y-2 rounded-xl border border-rose-500/45 bg-rose-950/35 p-3">
            <p className="text-xs text-rose-100">
              Permanently clear the current canvas and remove the locally saved session?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmClearOpen(false);
                  onClearProjectConfirmed();
                }}
                className="min-h-[36px] rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white hover:bg-rose-500"
              >
                Confirm Clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="min-h-[36px] rounded-lg border border-slate-600 bg-[#121730] px-3 text-xs font-semibold text-slate-200"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
