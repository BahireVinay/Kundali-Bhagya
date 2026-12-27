import React from 'react';
import { CompatibilityAnalysis, Language } from '../types/astrology';
import { AlertTriangle, XCircle, Award, Star } from 'lucide-react';

interface ScoreBadgeProps {
  analysis: CompatibilityAnalysis;
  lang: Language;
}

export const ScoreBadge: React.FC<ScoreBadgeProps> = ({ analysis, lang }) => {
  const { totalScore, classification } = analysis;

  const getTheme = () => {
    switch (classification) {
      case 'excellent':
        return {
          textColor: 'text-emerald-700',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-300',
          ringColor: 'stroke-emerald-600',
          badgeBg: 'bg-emerald-600 text-white',
          glow: 'shadow-emerald-100',
          Icon: Award,
          summaryMr: 'विवाहासाठी अत्यंत दुर्लभ व आदर्श योग! सर्व अष्टकूट घटकांमध्ये उत्कृष्ट सुसंवाद.',
          summaryEn: 'Divine and exceptionally auspicious match. Remarkable harmony across all dimensions.'
        };
      case 'good':
        return {
          textColor: 'text-teal-700',
          bgColor: 'bg-teal-50',
          borderColor: 'border-teal-300',
          ringColor: 'stroke-teal-600',
          badgeBg: 'bg-teal-600 text-white',
          glow: 'shadow-teal-100',
          Icon: Star,
          summaryMr: 'विवाहासाठी अत्यंत अनुकूल व उत्तम जुळणी. कौटुंबिक सौख्य व प्रगतीस पोषक.',
          summaryEn: 'Highly recommended match. Strong energetic harmony supporting marital happiness.'
        };
      case 'fair':
        return {
          textColor: 'text-amber-800',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-300',
          ringColor: 'stroke-amber-600',
          badgeBg: 'bg-amber-600 text-white',
          glow: 'shadow-amber-100',
          Icon: AlertTriangle,
          summaryMr: 'विवाह जुळण्यासाठी सर्वसाधारण योग्य. समजूतदारपणा व परस्पर आदर आवश्यक.',
          summaryEn: 'Acceptable match. Minor astrological differences can be harmonized with mutual empathy.'
        };
      case 'poor':
      default:
        return {
          textColor: 'text-rose-700',
          bgColor: 'bg-rose-50',
          borderColor: 'border-rose-300',
          ringColor: 'stroke-rose-600',
          badgeBg: 'bg-rose-600 text-white',
          glow: 'shadow-rose-100',
          Icon: XCircle,
          summaryMr: 'गुणसंख्या कमी असून ग्रहस्थितीत अडथळे संभवतात. ज्योतिषी सल्ला घेणे आवश्यक.',
          summaryEn: 'Below recommended threshold. Substantial energetic dissonance requires caution.'
        };
    }
  };

  const theme = getTheme();
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (totalScore / 36) * circumference;

  return (
    <div
      className={`rounded-2xl border ${theme.borderColor} ${theme.bgColor} p-6 shadow-sm ${theme.glow} transition-all`}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Circular Score Gauge */}
        <div className="flex items-center gap-5">
          <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 130 130">
              <circle
                cx="65"
                cy="65"
                r={radius}
                className="stroke-stone-200"
                strokeWidth="10"
                fill="none"
              />
              <circle
                cx="65"
                cy="65"
                r={radius}
                className={`${theme.ringColor} transition-all duration-1000 ease-out`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={progressOffset}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold font-mono tabular-nums text-stone-900 leading-none">
                {totalScore}
              </span>
              <span className="text-[11px] font-medium text-stone-500 mt-1">
                / ३६ गुण
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${theme.badgeBg}`}
              >
                <theme.Icon className="w-3.5 h-3.5" />
                {lang === 'en' ? analysis.classificationTextEn : analysis.classificationTextMr}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel">
              {lang === 'en' ? `${analysis.percentage}% Compatibility` : `${analysis.percentage}% सुसंगतता प्रमाण`}
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 mt-1 max-w-md font-devanagari">
              {lang === 'en' ? theme.summaryEn : theme.summaryMr}
            </p>
          </div>
        </div>

        {/* Right: Quick Benchmark Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full md:w-auto">
          {[
            {
              tier: lang === 'en' ? 'Poor' : 'कमकुवत',
              range: '0–17',
              active: classification === 'poor',
              activeClass: 'bg-rose-100 border-rose-400 text-rose-800'
            },
            {
              tier: lang === 'en' ? 'Fair' : 'मध्यम',
              range: '18–24',
              active: classification === 'fair',
              activeClass: 'bg-amber-100 border-amber-400 text-amber-900'
            },
            {
              tier: lang === 'en' ? 'Good' : 'उत्कृष्ट',
              range: '25–32',
              active: classification === 'good',
              activeClass: 'bg-teal-100 border-teal-400 text-teal-900'
            },
            {
              tier: lang === 'en' ? 'Excellent' : 'अतिउत्कृष्ट',
              range: '33–36',
              active: classification === 'excellent',
              activeClass: 'bg-emerald-100 border-emerald-400 text-emerald-900'
            }
          ].map((item) => (
            <div
              key={item.range}
              className={`p-2.5 rounded-xl border text-center transition ${
                item.active
                  ? `${item.activeClass} font-bold shadow-sm ring-2 ring-stone-900/10`
                  : 'bg-white/60 border-stone-200 text-stone-500'
              }`}
            >
              <span className="text-[11px] block">{item.tier}</span>
              <span className="text-xs font-mono font-semibold">{item.range}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
