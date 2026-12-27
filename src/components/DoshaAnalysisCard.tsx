import React from 'react';
import { CompatibilityAnalysis, Language } from '../types/astrology';
import { translations } from '../translations';
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Sparkles
} from 'lucide-react';

interface DoshaAnalysisCardProps {
  analysis: CompatibilityAnalysis;
  lang: Language;
}

export const DoshaAnalysisCard: React.FC<DoshaAnalysisCardProps> = ({
  analysis,
  lang
}) => {
  const t = translations[lang];
  const spiritualRemedies = lang === 'en' ? analysis.spiritualRemediesEn : analysis.spiritualRemediesMr;
  const medicalAdvice = lang === 'en' ? analysis.medicalAdviceEn : analysis.medicalAdviceMr;

  return (
    <div className="space-y-6">
      <div className="border-b border-stone-200 pb-3">
        <h3 className="text-lg sm:text-xl font-bold text-stone-900 font-cinzel flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-700" />
          {t.doshaSectionTitle}
        </h3>
        <p className="text-xs text-stone-500 font-devanagari mt-0.5">
          {t.doshaSectionSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className={`p-5 rounded-2xl border transition-all ${
            !analysis.bhakootDoshaPresent
              ? 'bg-emerald-50/50 border-emerald-200'
              : analysis.bhakootDoshaCancelled
              ? 'bg-amber-50/60 border-amber-300 ring-1 ring-amber-300'
              : 'bg-rose-50/60 border-rose-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3 gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600 font-cinzel">
              {t.bhakootDoshaTitle}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                !analysis.bhakootDoshaPresent
                  ? 'bg-emerald-100 text-emerald-800'
                  : analysis.bhakootDoshaCancelled
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {!analysis.bhakootDoshaPresent ? (
                <>
                  <ShieldCheck className="w-3 h-3" />
                  {t.doshaAbsentText}
                </>
              ) : analysis.bhakootDoshaCancelled ? (
                <>
                  <CheckCircle2 className="w-3 h-3" />
                  {t.doshaCancelledText}
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3 h-3" />
                  {t.doshaPresentText}
                </>
              )}
            </span>
          </div>

          <p className="text-xs text-stone-700 font-devanagari leading-relaxed">
            {analysis.bhakootDoshaCancelled
              ? (lang === 'en'
                  ? analysis.bhakootCancellationReasonEn || analysis.kootas.bhakoot.descriptionEn
                  : analysis.bhakootCancellationReasonMr || analysis.kootas.bhakoot.descriptionMr)
              : (lang === 'en'
                  ? analysis.kootas.bhakoot.descriptionEn
                  : analysis.kootas.bhakoot.descriptionMr)}
          </p>

          <div className="mt-3 pt-3 border-t border-stone-200/60 text-[11px] text-stone-500 font-mono">
            {lang === 'en' ? analysis.kootas.bhakoot.detailEn : analysis.kootas.bhakoot.detailMr}
          </div>
        </div>

        <div
          className={`p-5 rounded-2xl border transition-all ${
            !analysis.nadiDoshaPresent
              ? 'bg-emerald-50/50 border-emerald-200'
              : analysis.nadiDoshaCancelled
              ? 'bg-amber-50/60 border-amber-300 ring-1 ring-amber-300'
              : 'bg-rose-50/60 border-rose-300'
          }`}
        >
          <div className="flex items-center justify-between mb-3 gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-600 font-cinzel">
              {t.nadiDoshaTitle}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                !analysis.nadiDoshaPresent
                  ? 'bg-emerald-100 text-emerald-800'
                  : analysis.nadiDoshaCancelled
                  ? 'bg-amber-100 text-amber-900'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {!analysis.nadiDoshaPresent ? (
                <>
                  <ShieldCheck className="w-3 h-3" />
                  {t.doshaAbsentText}
                </>
              ) : analysis.nadiDoshaCancelled ? (
                <>
                  <CheckCircle2 className="w-3 h-3" />
                  {t.doshaCancelledText}
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3 h-3" />
                  {t.doshaPresentText}
                </>
              )}
            </span>
          </div>

          <p className="text-xs text-stone-700 font-devanagari leading-relaxed">
            {analysis.nadiDoshaCancelled
              ? (lang === 'en'
                  ? analysis.nadiCancellationReasonEn || analysis.kootas.nadi.descriptionEn
                  : analysis.nadiCancellationReasonMr || analysis.kootas.nadi.descriptionMr)
              : (lang === 'en'
                  ? analysis.kootas.nadi.descriptionEn
                  : analysis.kootas.nadi.descriptionMr)}
          </p>

          <div className="mt-3 pt-3 border-t border-stone-200/60 text-[11px] text-stone-500 font-mono">
            {lang === 'en' ? analysis.kootas.nadi.detailEn : analysis.kootas.nadi.detailMr}
          </div>
        </div>
      </div>

      {(spiritualRemedies.length > 0 || medicalAdvice.length > 0) && (
        <div className="p-5 bg-stone-900 text-amber-50 rounded-2xl border border-amber-900/50 shadow-md">
          <h4 className="text-sm sm:text-base font-bold text-amber-200 font-cinzel mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            {t.remediesTitle}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-stone-800/80 rounded-xl border border-amber-900/30 space-y-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {t.spiritualRemediesHeading}
              </span>
              <ul className="text-xs text-stone-300 space-y-2 font-devanagari">
                {spiritualRemedies.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-stone-800/80 rounded-xl border border-amber-900/30 space-y-2">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5 text-emerald-400" />
                {t.medicalAdviceHeading}
              </span>
              <ul className="text-xs text-stone-300 space-y-2 font-devanagari">
                {medicalAdvice.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
