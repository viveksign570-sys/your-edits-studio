import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Crop,
  Download,
  Eraser,
  Grid,
  Layers,
  Mail,
  Menu,
  Paintbrush,
  Sliders,
  Sparkles,
  Type,
  Wand2,
  X,
} from 'lucide-react';
import { paintComparisonShowcase } from '../engine/samplePhotos';

interface HomePageProps {
  onOpenEditor: (initialTab?: string) => void;
}

const FEATURES = [
  {
    icon: Sliders,
    title: 'Advanced Photo Editing',
    desc: 'Fine-tune exposure, brightness, contrast, saturation, temperature, tint, highlights, shadows, sharpness, grain, vignette, blur, RGB histogram, and interactive tone curves.',
    tab: 'adjust',
  },
  {
    icon: Sparkles,
    title: 'Professional Filters',
    desc: 'Apply 14 calibrated look presets with real-time intensity control, duotone gradient overlays, blend modes, kaleidoscope symmetry, and gallery frames.',
    tab: 'filters',
  },
  {
    icon: Eraser,
    title: 'Background Removal',
    desc: 'Isolate subjects locally inside your browser using edge flood-fill or picked-color keying, soft feathering, refine brush, and live transparent preview.',
    tab: 'bg',
  },
  {
    icon: Type,
    title: 'Text and Stickers',
    desc: 'Choose from 17 handwriting and editorial fonts, paste emojis from your clipboard, stamp watermarks, create memes, and place resizable vector shapes or custom stickers.',
    tab: 'text',
  },
  {
    icon: Grid,
    title: 'Collage Maker',
    desc: 'Arrange 2 to 6 photos across flexible split and grid templates with per-slot pan and zoom, adjustable spacing, rounded corners, and custom background color.',
    tab: 'collage',
  },
  {
    icon: Download,
    title: 'Advanced Export',
    desc: 'Export full-resolution JPG, PNG (with transparency), or WebP files with custom dimensions, aspect-ratio lock, quality slider, and live file size estimation.',
    tab: 'adjust',
  },
];

const TOOL_CATEGORIES = [
  {
    icon: Sliders,
    name: 'Adjustments & Curves',
    desc: '12 non-destructive sliders, live RGB histogram, and 4-channel tone curves.',
    tab: 'adjust',
  },
  {
    icon: Sparkles,
    name: 'Filters & Creative FX',
    desc: '14 filter presets, intensity slider, gradient overlays, symmetry, and frames.',
    tab: 'filters',
  },
  {
    icon: Crop,
    name: 'Crop & 1×1–6×6 Grids',
    desc: 'Dedicated Crop Mode and Move Mode, custom aspect ratios, rotate, flip, and alignment grids.',
    tab: 'crop',
  },
  {
    icon: Paintbrush,
    name: 'Draw & Privacy Blur',
    desc: 'Standard, neon, marker, eraser, shapes, blur brush, and mosaic pixelate.',
    tab: 'draw',
  },
  {
    icon: Type,
    name: 'Text, Emoji & Meme Studio',
    desc: 'Full typography controls, clipboard emoji pasting, meme templates, and watermarks.',
    tab: 'text',
  },
  {
    icon: Wand2,
    name: 'Background & Retouch',
    desc: 'Local background remover, spot healing, soften, sharpen, dodge/burn, and split toning.',
    tab: 'bg',
  },
  {
    icon: Layers,
    name: 'Layers & Smart Guides',
    desc: 'Reorder, group, lock, rename, blend modes, layer masking, and magnetic snap guides.',
    tab: 'layers',
  },
  {
    icon: Grid,
    name: 'Collage & Full-Res Export',
    desc: 'Multi-photo collage builder, IndexedDB project autosave, and full-res JPG/PNG/WebP export.',
    tab: 'collage',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onOpenEditor }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [comparePercent, setComparePercent] = useState(50);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isDraggingCompare, setIsDraggingCompare] = useState(false);

  const beforeCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const afterCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroPreviewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const compareContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (beforeCanvasRef.current) paintComparisonShowcase(beforeCanvasRef.current, false);
    if (afterCanvasRef.current) paintComparisonShowcase(afterCanvasRef.current, true);
    if (heroPreviewCanvasRef.current) paintComparisonShowcase(heroPreviewCanvasRef.current, true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const updateCompareFromClientX = (clientX: number) => {
    const el = compareContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setComparePercent(Math.round(pct));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('viveksign570@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B18] text-slate-100 portal-enter">
      {/* Sticky Top Navigation (3-Zone Contract) */}
      <header className="sticky top-0 z-50 border-b border-violet-500/20 bg-[#080B18]/88 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6"
        >
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-extrabold tracking-tight text-white"
          >
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-sky-400 via-violet-500 to-purple-600 text-xs font-extrabold text-white shadow-lg shadow-violet-500/25"
            >
              YE
            </span>
            <span>YOUR EDITS</span>
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <div className="hidden items-center gap-6 md:flex">
            <a href="#home" className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-sky-300">
              Home
            </a>
            <a href="#features" className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-sky-300">
              Features
            </a>
            <a href="#tools" className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-sky-300">
              Tools
            </a>
            <a href="#about" className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-sky-300">
              About
            </a>
            <a href="#contact" className="whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-sky-300">
              Contact
            </a>
          </div>

          {/* Zone 3: Primary Action + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenEditor()}
              className="hidden min-h-[40px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-600/30 transition hover:brightness-110 active:scale-[0.98] sm:inline-flex"
            >
              <span>Open Editor</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobileNavDrawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/25 bg-[#121730] text-slate-100 transition hover:border-sky-400/60 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobileNavDrawer"
            className="border-t border-violet-500/20 bg-[#0D1229]/98 px-4 pb-5 pt-3 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { href: '#home', label: 'Home' },
                { href: '#features', label: 'Features' },
                { href: '#tools', label: 'Tools' },
                { href: '#about', label: 'About' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-slate-200 transition hover:bg-violet-500/15 hover:text-sky-300"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditor();
                }}
                className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 text-base font-semibold text-white shadow-lg shadow-violet-600/30"
              >
                <span>Open Editor</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section id="home" className="studio-hero-bg relative overflow-hidden border-b border-violet-500/15 py-16 sm:py-24">
          {/* Subtle Liquid Morph Ambient Orb */}
          <div
            aria-hidden="true"
            className="liquid-morph-orb pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[520px] -translate-x-1/2 bg-gradient-to-tr from-violet-600/20 via-sky-500/15 to-purple-500/15 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="mb-3 text-sm font-medium text-sky-300">
                Browser-native photo studio · Local processing · Full-resolution export
              </p>
              <h1
                className="mb-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                Create. Edit. Inspire.
              </h1>
              <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Transform your photos with powerful creative tools. Your imagination, your editing studio.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onOpenEditor()}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-violet-600/35 transition hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Start Editing</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#features"
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-xl border border-violet-400/30 bg-[#121730]/80 px-6 py-3 text-base font-semibold text-slate-100 transition hover:border-sky-400/60 hover:bg-[#191F3D]"
                >
                  Explore Features
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
                <span>100% Local Browser Processing</span>
                <span aria-hidden="true">·</span>
                <span>IndexedDB Autosave</span>
                <span aria-hidden="true">·</span>
                <span>JPG, PNG &amp; WebP Export</span>
              </div>
            </div>

            {/* Interactive Visual Editor Preview Frame */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-violet-500/30 bg-[#0D1229]/95 shadow-2xl shadow-violet-950/60">
                {/* Preview Window Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-violet-500/20 bg-[#121730] px-3.5 py-2.5">
                  <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-300">
                    <span className="truncate font-semibold text-white">YOUR EDITS Studio</span>
                    <span className="hidden text-slate-500 sm:inline">/</span>
                    <span className="font-mono-tabular hidden truncate text-slate-400 sm:inline">Alpine-Twilight.jpg</span>
                  </div>
                  <span className="font-mono-tabular shrink-0 whitespace-nowrap text-xs text-sky-300">1600 × 1000 px</span>
                </div>

                {/* Workspace Mini Layout */}
                <div className="grid grid-cols-12">
                  {/* Left Mini Tool Rail */}
                  <div className="col-span-2 hidden flex-col items-center gap-3 border-r border-violet-500/15 bg-[#0E132B] py-4 text-slate-400 sm:flex">
                    <Sliders className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <Crop className="h-4 w-4" aria-hidden="true" />
                    <Paintbrush className="h-4 w-4" aria-hidden="true" />
                    <Type className="h-4 w-4" aria-hidden="true" />
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </div>

                  {/* Center Live Canvas Preview */}
                  <div className="col-span-12 bg-[#070A16] p-3 sm:col-span-7">
                    <div className="relative overflow-hidden rounded-lg border border-violet-500/25">
                      <canvas
                        ref={heroPreviewCanvasRef}
                        aria-label="Preview of the YOUR EDITS photo studio workspace"
                        className="block aspect-[16/10] w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Mini Inspector */}
                  <div className="col-span-12 flex flex-col justify-between gap-3 border-t border-violet-500/15 bg-[#10152E] p-3.5 sm:col-span-3 sm:border-l sm:border-t-0">
                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-slate-200">Tone Controls</div>
                      {[
                        { label: 'Exposure', val: '+12', pct: '64%' },
                        { label: 'Contrast', val: '118%', pct: '72%' },
                        { label: 'Temp', val: '+16', pct: '68%' },
                      ].map((row) => (
                        <div key={row.label} className="space-y-1">
                          <div className="flex justify-between text-[11px] text-slate-400">
                            <span>{row.label}</span>
                            <span className="font-mono-tabular text-sky-300">{row.val}</span>
                          </div>
                          <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-violet-500"
                              style={{ width: row.pct }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenEditor()}
                      className="mt-1 inline-flex min-h-[38px] w-full items-center justify-center rounded-lg bg-violet-600/90 px-3 text-xs font-semibold text-white transition hover:bg-violet-500"
                    >
                      Launch Studio
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before & After Comparison Section */}
        <section aria-labelledby="compareHeading" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="compareHeading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  See the difference in real time
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                  Drag the comparison handle left or right to inspect a raw landscape against color grading, warmth, and contrast adjustments.
                </p>
              </div>
              <div className="font-mono-tabular text-xs text-slate-400">
                Split position: {comparePercent}%
              </div>
            </div>

            <div
              ref={compareContainerRef}
              onPointerDown={(e) => {
                setIsDraggingCompare(true);
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                updateCompareFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDraggingCompare) return;
                updateCompareFromClientX(e.clientX);
              }}
              onPointerUp={() => setIsDraggingCompare(false)}
              onPointerCancel={() => setIsDraggingCompare(false)}
              className="relative aspect-[16/9] max-h-[490px] w-full select-none overflow-hidden rounded-2xl border border-violet-500/30 bg-[#0D1229] shadow-2xl shadow-violet-950/50 touch-pan-y"
            >
              <canvas
                ref={afterCanvasRef}
                aria-label="Edited landscape photograph"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <canvas
                ref={beforeCanvasRef}
                aria-hidden="true"
                style={{ clipPath: `inset(0 ${100 - comparePercent}% 0 0)` }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Subtle Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-lg bg-[#080B18]/80 px-3 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur-md">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-lg bg-[#080B18]/80 px-3 py-1.5 text-xs font-semibold text-sky-300 backdrop-blur-md">
                After
              </span>

              {/* Divider & Draggable Handle */}
              <div
                aria-hidden="true"
                style={{ left: `${comparePercent}%` }}
                className="pointer-events-none absolute bottom-0 top-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(56,189,248,0.85)]"
              >
                <div className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-sky-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-violet-900/60">
                  ↔
                </div>
              </div>

              {/* Accessible Range Input Overlay */}
              <input
                type="range"
                min={0}
                max={100}
                value={comparePercent}
                onChange={(e) => setComparePercent(Number(e.target.value))}
                aria-label="Before and after comparison slider"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" aria-labelledby="featuresHeading" className="border-t border-violet-500/15 bg-[#0A0E21] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 max-w-2xl">
              <h2 id="featuresHeading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Built for complete creative control
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Every core workflow runs directly inside the workspace with non-destructive precision and instant visual feedback.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={feat.title}
                    className="group flex flex-col justify-between rounded-2xl border border-violet-500/20 bg-[#10152E]/85 p-6 transition hover:-translate-y-1 hover:border-sky-400/45"
                  >
                    <div>
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-sky-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-white">{feat.title}</h3>
                      <p className="text-sm leading-relaxed text-slate-300">{feat.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenEditor(feat.tab)}
                      className="mt-5 inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm font-semibold text-sky-300 transition hover:text-sky-200"
                    >
                      <span>Try in Editor</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tools Section */}
        <section id="tools" aria-labelledby="toolsHeading" className="border-t border-violet-500/15 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 id="toolsHeading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Studio tool categories
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                  Jump directly into any editing category from desktop or mobile.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenEditor()}
                className="inline-flex min-h-[44px] items-center gap-2 self-start whitespace-nowrap rounded-xl border border-violet-400/35 bg-[#121730] px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-400/60"
              >
                <span>Open Full Studio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TOOL_CATEGORIES.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => onOpenEditor(tool.tab)}
                    className="flex flex-col items-start rounded-2xl border border-violet-500/20 bg-[#0F142B] p-5 text-left transition hover:border-violet-400/50 hover:bg-[#151C3B]"
                  >
                    <Icon className="mb-3 h-5 w-5 text-violet-300" aria-hidden="true" />
                    <h3 className="text-base font-bold text-white">{tool.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{tool.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" aria-labelledby="aboutHeading" className="border-t border-violet-500/15 bg-[#0A0E21] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#121734] via-[#0E1329] to-[#171236] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 id="aboutHeading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  About YOUR EDITS
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  YOUR EDITS is a modern browser-based photo editing studio built for fast, private, and reliable image creation. Every adjustment, filter, crop, layer mask, collage layout, and background removal runs locally on your device—your photos are never uploaded to external servers.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Projects automatically save to your browser via IndexedDB so you can pick up right where you left off, and exports render directly at full resolution in JPG, PNG, or WebP.
                </p>
              </div>
              <div className="flex flex-col gap-3 border-t border-violet-500/20 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <div className="text-sm font-semibold text-white">Local-First Privacy</div>
                  <p className="text-xs text-slate-400">Zero external uploads for standard photo editing.</p>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Non-Destructive Engine</div>
                  <p className="text-xs text-slate-400">Full Undo/Redo stack, layers, and original preservation.</p>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Desktop &amp; Mobile Ready</div>
                  <p className="text-xs text-slate-400">Pinch-to-zoom, touch targets, and keyboard shortcuts.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" aria-labelledby="contactHeading" className="border-t border-violet-500/15 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-violet-500/20 bg-[#10152E] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 id="contactHeading" className="text-2xl font-bold tracking-tight text-white">
                  Contact YOUR EDITS
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Have feedback, feature ideas, or spotted an issue? Reach out directly by email.
                </p>
                <p className="mt-2 font-mono-tabular text-sm text-sky-300">viveksign570@gmail.com</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:viveksign570@gmail.com?subject=YOUR%20EDITS%20Feedback"
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-600/30 transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email YOUR EDITS</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-xl border border-violet-400/30 bg-[#171E3E] px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-violet-500/20 bg-[#060813] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-base font-extrabold text-white">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-sky-400 to-violet-600 text-[11px] font-extrabold text-white">
                YE
              </span>
              <span>YOUR EDITS</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              © 2026 YOUR EDITS. All rights reserved. · Contact: viveksign570@gmail.com
            </p>
            <p className="mt-1 text-xs font-semibold text-violet-300">Made by Vivek</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
            <a href="#home" className="transition hover:text-sky-300">Home</a>
            <a href="#features" className="transition hover:text-sky-300">Features</a>
            <a href="#tools" className="transition hover:text-sky-300">Tools</a>
            <a href="#about" className="transition hover:text-sky-300">About</a>
            <a href="#contact" className="transition hover:text-sky-300">Contact</a>
            <button
              type="button"
              onClick={() => onOpenEditor()}
              className="font-semibold text-sky-300 transition hover:text-sky-200"
            >
              Open Editor
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
