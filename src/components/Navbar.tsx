import React from 'react';
import { Language } from '../types/astrology';
import { translations } from '../translations';
import { Sparkles, RefreshCw, Globe, Download, Smartphone } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  onReset: () => void;
  onLoadPreset: () => void;
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
  canDownloadPdf: boolean;
  canInstallPwa?: boolean;
  onInstallPwa?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  onReset,
  onLoadPreset,
  onDownloadPdf,
  isGeneratingPdf,
  canDownloadPdf,
  canInstallPwa,
  onInstallPwa
}) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 bg-stone-900/95 text-amber-50 backdrop-blur-md border-b border-amber-900/40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-inner p-1.5 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-stone-900">
                <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M50 15 L50 85 M15 50 L85 50 M25 25 L75 75 M25 75 L75 25" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="50" cy="50" r="10" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold font-cinzel tracking-wide text-amber-200 leading-tight">
                {t.appTitle}
              </h1>
              <p className="text-[11px] text-amber-400/80 font-devanagari hidden sm:block">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onLoadPreset}
              title={t.quickPresetMatch}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-200/90 hover:text-amber-100 hover:bg-amber-950/60 rounded-lg border border-amber-800/40 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.quickPresetMatch}</span>
            </button>

            <button
              onClick={onReset}
              title={t.resetBtn}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-medium text-stone-300 hover:text-white hover:bg-stone-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5 text-stone-400" />
              <span className="hidden sm:inline">{t.resetBtn}</span>
            </button>

            <button
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 rounded-lg border border-amber-500/30 transition-all shadow-sm active:scale-95"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span className="tracking-wide">{lang === 'en' ? 'मराठी' : 'English'}</span>
            </button>

            {canInstallPwa && onInstallPwa && (
              <button
                onClick={onInstallPwa}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg border border-stone-700"
              >
                <Smartphone className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.installApp}</span>
              </button>
            )}

            <button
              onClick={onDownloadPdf}
              disabled={isGeneratingPdf || !canDownloadPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-semibold bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg shadow-sm shadow-amber-900/40 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isGeneratingPdf ? t.generatingPdf : t.downloadPdfBtn}
              </span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
