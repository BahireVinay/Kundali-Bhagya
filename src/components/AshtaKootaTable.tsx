import React, { useState } from 'react';
import { CompatibilityAnalysis, Language, KootaResult } from '../types/astrology';
import { translations } from '../translations';
import { ChevronDown, ChevronUp, Check, AlertCircle, Info } from 'lucide-react';

interface AshtaKootaTableProps {
  analysis: CompatibilityAnalysis;
  lang: Language;
}

export const AshtaKootaTable: React.FC<AshtaKootaTableProps> = ({
  analysis,
  lang
}) => {
  const t = translations[lang];
  const [expandedKoota, setExpandedKoota] = useState<string | null>(null);

  const kootaList: KootaResult[] = [
    analysis.kootas.varna,
    analysis.kootas.vashya,
    analysis.kootas.tara,
    analysis.kootas.yoni,
    analysis.kootas.grahaMaitri,
    analysis.kootas.gana,
    analysis.kootas.bhakoot,
    analysis.kootas.nadi
  ];

  const toggleExpand = (key: string) => {
    setExpandedKoota(expandedKoota === key ? null : key);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      {/* Table Header Section */}
      <div className="px-5 py-4 bg-stone-50 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-stone-900 font-cinzel">
            {t.breakdownTableTitle}
          </h3>
          <p className="text-xs text-stone-500 font-devanagari">
            {lang === 'en'
              ? 'Click any row to reveal complete classical reasoning and planetary dynamics.'
              : 'प्रत्येक घटकावर क्लिक करून सविस्तर शास्त्रीय विश्लेषण व फलादेश पहा.'}
          </p>
        </div>
        <div className="text-xs font-semibold px-3 py-1 bg-amber-100 text-amber-900 rounded-lg border border-amber-200/80 self-start sm:self-auto">
          {lang === 'en'
            ? `Total: ${analysis.totalScore} / 36 Gunas`
            : `एकूण गुण: ३६ पैकी ${analysis.totalScore}`}
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-100/70 text-stone-700 font-semibold">
              <th className="py-3 px-4">{t.colKoota}</th>
              <th className="py-3 px-3 text-center">{t.colMax}</th>
              <th className="py-3 px-3 text-center">{t.colObtained}</th>
              <th className="py-3 px-4">{t.colStatus}</th>
              <th className="py-3 px-4 hidden md:table-cell">{t.colDetails}</th>
              <th className="py-3 px-3 text-center w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {kootaList.map((koota) => {
              const isExpanded = expandedKoota === koota.key;
              const isFullScore = koota.obtainedPoints === koota.maxPoints;
              const isZero = koota.obtainedPoints === 0;

              return (
                <React.Fragment key={koota.key}>
                  <tr
                    onClick={() => toggleExpand(koota.key)}
                    className="hover:bg-amber-50/40 cursor-pointer transition-colors"
                  >
                    {/* Koota Name */}
                    <td className="py-3.5 px-4 font-medium text-stone-900">
                      <div className="font-semibold">
                        {lang === 'en' ? koota.nameEn : koota.nameMr}
                      </div>
                      <div className="text-[11px] text-stone-500 font-normal md:hidden mt-0.5">
                        {lang === 'en' ? koota.detailEn : koota.detailMr}
                      </div>
                    </td>

                    {/* Max Points */}
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums text-stone-500 font-medium">
                      {koota.maxPoints}
                    </td>

                    {/* Obtained Points */}
                    <td className="py-3.5 px-3 text-center font-mono tabular-nums font-bold">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-md ${
                          isFullScore
                            ? 'bg-emerald-100 text-emerald-800'
                            : isZero
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {koota.obtainedPoints}
                      </span>
                    </td>

                    {/* Status Evaluation */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isFullScore
                            ? 'text-emerald-700'
                            : isZero
                            ? 'text-rose-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {isFullScore ? (
                          <Check className="w-3.5 h-3.5 shrink-0" />
                        ) : isZero ? (
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Info className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{lang === 'en' ? koota.statusEn : koota.statusMr}</span>
                      </span>
                    </td>

                    {/* Summary / Astrological Significance */}
                    <td className="py-3.5 px-4 hidden md:table-cell text-xs text-stone-600 font-devanagari max-w-xs truncate">
                      {lang === 'en' ? koota.descriptionEn : koota.descriptionMr}
                    </td>

                    {/* Expand/Collapse Toggle */}
                    <td className="py-3.5 px-3 text-center text-stone-400">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 mx-auto text-amber-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 mx-auto" />
                      )}
                    </td>
                  </tr>

                  {/* Expandable Details Row */}
                  {isExpanded && (
                    <tr className="bg-amber-50/30">
                      <td colSpan={6} className="p-4 sm:px-6 border-b border-amber-100">
                        <div className="bg-white p-4 rounded-xl border border-amber-200/80 shadow-inner space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-2">
                            <span className="text-xs font-bold text-stone-800">
                              {lang === 'en' ? koota.nameEn : koota.nameMr}
                            </span>
                            <span className="text-xs font-mono font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              {koota.obtainedPoints} / {koota.maxPoints}{' '}
                              {lang === 'en' ? 'Points' : 'गुण'}
                            </span>
                          </div>

                          <div className="text-xs text-stone-700 font-devanagari leading-relaxed">
                            {lang === 'en' ? koota.descriptionEn : koota.descriptionMr}
                          </div>

                          <div className="pt-1 text-[11px] text-stone-500 font-mono">
                            {lang === 'en' ? koota.detailEn : koota.detailMr}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-stone-50 border-t-2 border-stone-300 font-bold text-stone-900">
              <td className="py-4 px-4 text-sm font-cinzel">
                {lang === 'en' ? 'TOTAL ASHTA KOOTA SCORE' : 'एकूण अष्टकूट गुणमेलन'}
              </td>
              <td className="py-4 px-3 text-center font-mono text-base">36</td>
              <td className="py-4 px-3 text-center font-mono text-base text-amber-700">
                {analysis.totalScore}
              </td>
              <td colSpan={3} className="py-4 px-4 text-xs font-semibold text-stone-700">
                {lang === 'en' ? analysis.classificationTextEn : analysis.classificationTextMr}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
