import React, { useEffect, useState } from 'react';
import { Copy, Download, Link2, Link2Off, X } from 'lucide-react';

interface ExportModalProps {
  open: boolean;
  defaultFileName: string;
  sourceWidth: number;
  sourceHeight: number;
  renderExportCanvas: (opts: { width: number; height: number; transparent: boolean }) => HTMLCanvasElement;
  onClose: () => void;
  onToast: (msg: string) => void;
}

type ExportFormat = 'image/jpeg' | 'image/png' | 'image/webp';

const FORMAT_OPTIONS: Array<{ mime: ExportFormat; ext: string; label: string; desc: string }> = [
  { mime: 'image/jpeg', ext: 'jpg', label: 'JPG', desc: 'Best for photography' },
  { mime: 'image/png', ext: 'png', label: 'PNG', desc: 'Lossless & transparent' },
  { mime: 'image/webp', ext: 'webp', label: 'WebP', desc: 'Compact & transparent' },
];

export const ExportModal: React.FC<ExportModalProps> = ({
  open,
  defaultFileName,
  sourceWidth,
  sourceHeight,
  renderExportCanvas,
  onClose,
  onToast,
}) => {
  const [format, setFormat] = useState<ExportFormat>('image/jpeg');
  const [quality, setQuality] = useState(92);
  const [width, setWidth] = useState(sourceWidth || 1600);
  const [height, setHeight] = useState(sourceHeight || 1000);
  const [lockRatio, setLockRatio] = useState(true);
  const [transparentBg, setTransparentBg] = useState(false);
  const [fileName, setFileName] = useState('your-edits-photo');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [sizeEstimate, setSizeEstimate] = useState<string>('Calculating...');
  const [progress, setProgress] = useState<number | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setWidth(sourceWidth || 1600);
    setHeight(sourceHeight || 1000);
    const base = (defaultFileName || 'your-edits-photo').replace(/\.[^/.]+$/, '');
    setFileName(base || 'your-edits-photo');
    setExportError(null);
    setProgress(null);
  }, [open, sourceWidth, sourceHeight, defaultFileName]);

  useEffect(() => {
    if (!open || sourceWidth <= 0 || sourceHeight <= 0) return;
    const timer = window.setTimeout(() => {
      try {
        const clampedW = Math.max(32, Math.min(8000, Math.round(width) || sourceWidth));
        const clampedH = Math.max(32, Math.min(8000, Math.round(height) || sourceHeight));
        const supportsAlpha = format === 'image/png' || format === 'image/webp';
        const outCanvas = renderExportCanvas({
          width: clampedW,
          height: clampedH,
          transparent: supportsAlpha && transparentBg,
        });

        // Preview thumbnail
        const thumb = document.createElement('canvas');
        const tScale = Math.min(1, 520 / Math.max(clampedW, clampedH));
        thumb.width = Math.max(32, Math.round(clampedW * tScale));
        thumb.height = Math.max(32, Math.round(clampedH * tScale));
        thumb.getContext('2d')!.drawImage(outCanvas, 0, 0, thumb.width, thumb.height);
        setPreviewUrl(thumb.toDataURL(format, Math.min(0.9, quality / 100)));

        outCanvas.toBlob(
          (blob) => {
            if (!blob) {
              setSizeEstimate('Unavailable');
              return;
            }
            const kb = blob.size / 1024;
            setSizeEstimate(kb >= 1024 ? `~${(kb / 1024).toFixed(2)} MB` : `~${Math.round(kb)} KB`);
          },
          format,
          quality / 100
        );
      } catch (err) {
        setExportError('Unable to generate preview at these dimensions. Try reducing width or height.');
        setSizeEstimate('Error');
      }
    }, 140);

    return () => window.clearTimeout(timer);
  }, [open, format, quality, width, height, transparentBg, sourceWidth, sourceHeight, renderExportCanvas]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeOpt = FORMAT_OPTIONS.find((f) => f.mime === format) || FORMAT_OPTIONS[0];
  const supportsAlpha = format === 'image/png' || format === 'image/webp';

  const handleWidthChange = (nextW: number) => {
    setWidth(nextW);
    if (lockRatio && sourceWidth > 0 && sourceHeight > 0 && nextW > 0) {
      setHeight(Math.max(1, Math.round(nextW * (sourceHeight / sourceWidth))));
    }
  };

  const handleHeightChange = (nextH: number) => {
    setHeight(nextH);
    if (lockRatio && sourceWidth > 0 && sourceHeight > 0 && nextH > 0) {
      setWidth(Math.max(1, Math.round(nextH * (sourceWidth / sourceHeight))));
    }
  };

  const handleDownload = () => {
    setExportError(null);
    setProgress(25);
    window.setTimeout(() => {
      try {
        const clampedW = Math.max(32, Math.min(8000, Math.round(width) || sourceWidth));
        const clampedH = Math.max(32, Math.min(8000, Math.round(height) || sourceHeight));
        const outCanvas = renderExportCanvas({
          width: clampedW,
          height: clampedH,
          transparent: supportsAlpha && transparentBg,
        });
        setProgress(72);

        outCanvas.toBlob(
          (blob) => {
            if (!blob) {
              setProgress(null);
              setExportError('Export failed while encoding image. Try lowering the resolution or switching format.');
              return;
            }
            const url = URL.createObjectURL(blob);
            const cleanName = (fileName.trim() || 'your-edits-photo').replace(/[^a-zA-Z0-9_-]/g, '_');
            const a = document.createElement('a');
            a.download = `${cleanName}.${activeOpt.ext}`;
            a.href = url;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 4000);
            setProgress(100);
            onToast(`Exported ${cleanName}.${activeOpt.ext} (${clampedW}×${clampedH})`);
            window.setTimeout(() => {
              setProgress(null);
              onClose();
            }, 260);
          },
          format,
          quality / 100
        );
      } catch {
        setProgress(null);
        setExportError('Failed to export image due to memory limits at this size.');
      }
    }, 40);
  };

  const handleCopyClipboard = async () => {
    try {
      const clampedW = Math.max(32, Math.min(8000, Math.round(width) || sourceWidth));
      const clampedH = Math.max(32, Math.min(8000, Math.round(height) || sourceHeight));
      const outCanvas = renderExportCanvas({
        width: clampedW,
        height: clampedH,
        transparent: transparentBg,
      });
      outCanvas.toBlob(async (blob) => {
        if (!blob) {
          onToast('Unable to encode image for clipboard.');
          return;
        }
        if (navigator.clipboard && 'ClipboardItem' in window) {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          onToast('Full-resolution photo copied to clipboard.');
        } else {
          onToast('Image clipboard copy is not supported in this browser.');
        }
      }, 'image/png');
    } catch {
      onToast('Clipboard write permission was denied.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exportStudioTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#040610]/80 p-3 backdrop-blur-md"
    >
      <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-violet-500/35 bg-[#0F1429] shadow-2xl shadow-violet-950/70 portal-enter">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-violet-500/20 bg-[#121732] px-5 py-4">
          <div>
            <h2 id="exportStudioTitle" className="text-base font-bold text-white">
              Advanced Export Studio
            </h2>
            <p className="text-xs text-slate-400">
              Full-resolution composite export · JPG, PNG, or WebP
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-violet-500/20 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="studio-scroll max-h-[75vh] space-y-4 overflow-y-auto p-5">
          {/* Format Selector */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-300">File Format</span>
            <div className="grid grid-cols-3 gap-2">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.mime}
                  type="button"
                  onClick={() => setFormat(opt.mime)}
                  className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border px-2 py-2 transition ${
                    format === opt.mime
                      ? 'border-sky-400 bg-violet-600/30 text-white'
                      : 'border-violet-500/20 bg-[#0A0E21] text-slate-300 hover:border-violet-400/50'
                  }`}
                >
                  <strong className="text-sm font-bold">{opt.label}</strong>
                  <span className="text-[10px] text-slate-400">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Live Preview */}
          <div className="canvas-bg-checker flex max-h-44 items-center justify-center overflow-hidden rounded-xl border border-violet-500/25 p-2">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Export preview"
                className="max-h-40 max-w-full rounded object-contain"
              />
            ) : (
              <span className="py-8 text-xs text-slate-400">Generating preview...</span>
            )}
          </div>

          {/* Dimensions */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Output Dimensions (px)</span>
              <button
                type="button"
                onClick={() => {
                  setWidth(sourceWidth);
                  setHeight(sourceHeight);
                }}
                className="font-semibold text-sky-300 hover:text-sky-200"
              >
                Original ({sourceWidth}×{sourceHeight})
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex flex-1 items-center gap-2 rounded-xl border border-violet-500/25 bg-[#0A0E21] px-3 py-2 text-xs">
                <span className="font-bold text-slate-400">W</span>
                <input
                  type="number"
                  min={32}
                  max={8000}
                  value={width}
                  onChange={(e) => handleWidthChange(Number(e.target.value))}
                  aria-label="Export width in pixels"
                  className="w-full bg-transparent font-mono-tabular text-white outline-none"
                />
              </label>

              <button
                type="button"
                onClick={() => setLockRatio((v) => !v)}
                aria-label={lockRatio ? 'Unlock aspect ratio' : 'Lock aspect ratio'}
                title={lockRatio ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${
                  lockRatio
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-violet-500/25 bg-[#0A0E21] text-slate-400'
                }`}
              >
                {lockRatio ? <Link2 className="h-4 w-4" /> : <Link2Off className="h-4 w-4" />}
              </button>

              <label className="flex flex-1 items-center gap-2 rounded-xl border border-violet-500/25 bg-[#0A0E21] px-3 py-2 text-xs">
                <span className="font-bold text-slate-400">H</span>
                <input
                  type="number"
                  min={32}
                  max={8000}
                  value={height}
                  onChange={(e) => handleHeightChange(Number(e.target.value))}
                  aria-label="Export height in pixels"
                  className="w-full bg-transparent font-mono-tabular text-white outline-none"
                />
              </label>
            </div>
          </div>

          {/* Quality Slider */}
          {format !== 'image/png' && (
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <label htmlFor="exp-quality">Export Quality</label>
                <span className="font-mono-tabular font-semibold text-sky-300">{quality}%</span>
              </div>
              <input
                id="exp-quality"
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="studio-slider"
              />
            </div>
          )}

          {/* Transparent BG Toggle */}
          {supportsAlpha && (
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-200">
              <input
                type="checkbox"
                checked={transparentBg}
                onChange={(e) => setTransparentBg(e.target.checked)}
                className="h-4 w-4 accent-sky-400"
              />
              <span>Preserve transparent background (for cutout or masked exports)</span>
            </label>
          )}

          {/* Summary Row */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-violet-500/20 bg-[#0A0E21] p-3 text-center">
            <div>
              <div className="text-[11px] text-slate-400">Output Resolution</div>
              <div className="font-mono-tabular text-sm font-bold text-white">
                {Math.round(width)} × {Math.round(height)} px
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Estimated File Size</div>
              <div className="font-mono-tabular text-sm font-bold text-sky-300">{sizeEstimate}</div>
            </div>
          </div>

          {/* Filename */}
          <div className="space-y-1">
            <label htmlFor="exp-name" className="block text-xs font-semibold text-slate-300">
              File Name
            </label>
            <div className="relative flex items-center">
              <input
                id="exp-name"
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="min-h-[42px] w-full rounded-xl border border-violet-500/25 bg-[#0A0E21] pl-3 pr-14 text-sm text-white"
              />
              <span className="pointer-events-none absolute right-3 font-mono-tabular text-xs text-slate-400">
                .{activeOpt.ext}
              </span>
            </div>
          </div>

          {progress !== null && (
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-sky-300">
                <span>Rendering full-resolution export...</span>
                <span className="font-mono-tabular">{progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-violet-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {exportError && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              {exportError}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-violet-500/20 bg-[#121732] px-5 py-3.5">
          <button
            type="button"
            onClick={handleCopyClipboard}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-violet-400/30 bg-[#191F3D] px-4 text-xs font-semibold text-slate-100 hover:border-sky-400/60"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>Copy Image</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 text-xs font-semibold text-white shadow-md shadow-violet-900/40 hover:brightness-110"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download {activeOpt.label}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
