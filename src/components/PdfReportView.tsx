import React from 'react';
import { PersonDetails, CompatibilityAnalysis, Language } from '../types/astrology';
import { translations } from '../translations';

interface PdfReportViewProps {
  groom: PersonDetails;
  bride: PersonDetails;
  analysis: CompatibilityAnalysis;
  lang: Language;
}

export const PdfReportView: React.FC<PdfReportViewProps> = ({
  groom,
  bride,
  analysis,
  lang
}) => {
  const t = translations[lang];
  const g = analysis.groomProfile;
  const b = analysis.brideProfile;

  const todayDate = new Date().toLocaleDateString(
    lang === 'en' ? 'en-US' : 'mr-IN',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }
  );

  const spiritualRemedies = lang === 'en' ? analysis.spiritualRemediesEn : analysis.spiritualRemediesMr;
  const medicalAdvice = lang === 'en' ? analysis.medicalAdviceEn : analysis.medicalAdviceMr;

  return (
    <div
      id="pdf-report-root"
      className="p-8 bg-white text-stone-900 font-sans max-w-[800px] mx-auto border-4 border-amber-900/30 rounded-none devanagari-crisp"
      style={{ minHeight: '1120px' }}
    >
      <div className="border-2 border-amber-700/60 p-6 relative">
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-amber-800" />
        <div className="absolute -top-2 -right-2 w-4 h-4 bg-amber-800" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-amber-800" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-amber-800" />

        {/* 1. Header Banner */}
        <div className="text-center pb-5 border-b-2 border-amber-800/40">
          <div className="inline-block px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-900 bg-amber-100/70 border border-amber-300 rounded mb-2">
            ॐ श्री गणेशाय नमः | शुभ विवाह
          </div>
          <h1 className="text-2xl font-extrabold text-stone-900 font-cinzel tracking-wide">
            {t.pdfReportTitle}
          </h1>
          <p className="text-xs text-amber-950 font-devanagari mt-1 font-medium">
            {t.pdfSubtitle}
          </p>
          <div className="text-[11px] text-stone-500 mt-2 font-mono">
            {t.pdfDateGenerated}: {todayDate}
          </div>
        </div>

        {/* 2. Bride & Groom Profile Table */}
        <div className="my-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900 font-cinzel mb-2 border-b border-amber-200 pb-1">
            {lang === 'en' ? 'Couple Horoscope Profiles' : 'वर व वधू जन्म पत्रिका विवरण'}
          </h2>
          <table className="w-full text-xs border border-stone-300 border-collapse">
            <thead>
              <tr className="bg-amber-950 text-amber-50">
                <th className="p-2 border border-stone-300 text-left w-1/3">
                  {lang === 'en' ? 'Attribute' : 'घटक / तपशील'}
                </th>
                <th className="p-2 border border-stone-300 text-left w-1/3">
                  {t.pdfGroomProfile}
                </th>
                <th className="p-2 border border-stone-300 text-left w-1/3">
                  {t.pdfBrideProfile}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.fullNameLabel}</td>
                <td className="p-1.5 font-bold text-stone-900 border border-stone-300">{groom.name || t.pdfGroomProfile}</td>
                <td className="p-1.5 font-bold text-stone-900 border border-stone-300">{bride.name || t.pdfBrideProfile}</td>
              </tr>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.dobLabel}</td>
                <td className="p-1.5 border border-stone-300">{groom.dob || '—'}</td>
                <td className="p-1.5 border border-stone-300">{bride.dob || '—'}</td>
              </tr>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.tobLabel}</td>
                <td className="p-1.5 border border-stone-300">{groom.tob || '—'}</td>
                <td className="p-1.5 border border-stone-300">{bride.tob || '—'}</td>
              </tr>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.pobLabel}</td>
                <td className="p-1.5 border border-stone-300">{groom.pob || '—'}</td>
                <td className="p-1.5 border border-stone-300">{bride.pob || '—'}</td>
              </tr>
              <tr className="bg-amber-50/40">
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.rashiLabel}</td>
                <td className="p-1.5 font-medium border border-stone-300">{lang === 'en' ? g.rashiEn : g.rashiMr}</td>
                <td className="p-1.5 font-medium border border-stone-300">{lang === 'en' ? b.rashiEn : b.rashiMr}</td>
              </tr>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.rashiLordLabel}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? g.rashiLordEn : g.rashiLordMr}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? b.rashiLordEn : b.rashiLordMr}</td>
              </tr>
              <tr className="bg-amber-50/40">
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.nakshatraLabel} & {t.padaLabel}</td>
                <td className="p-1.5 font-medium border border-stone-300">
                  {lang === 'en' ? `${g.nakshatraEn} (Pada ${g.pada})` : `${g.nakshatraMr} (चरण ${g.pada})`}
                </td>
                <td className="p-1.5 font-medium border border-stone-300">
                  {lang === 'en' ? `${b.nakshatraEn} (Pada ${b.pada})` : `${b.nakshatraMr} (चरण ${b.pada})`}
                </td>
              </tr>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.nadiLabel}</td>
                <td className="p-1.5 font-bold text-amber-900 border border-stone-300">
                  {lang === 'en' ? `${g.nadiEn} (${g.nadiGroup})` : `${g.nadiMr} (${g.nadiGroup})`}
                </td>
                <td className="p-1.5 font-bold text-amber-900 border border-stone-300">
                  {lang === 'en' ? `${b.nadiEn} (${b.nadiGroup})` : `${b.nadiMr} (${b.nadiGroup})`}
                </td>
              </tr>
              <tr className="bg-amber-50/40">
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.ganaLabel}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? g.ganaEn : g.ganaMr}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? b.ganaEn : b.ganaMr}</td>
              </tr>
              <tr>
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.yoniLabel}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? g.yoniEn : g.yoniMr}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? b.yoniEn : b.yoniMr}</td>
              </tr>
              <tr className="bg-amber-50/40">
                <td className="p-1.5 font-semibold bg-stone-50 border border-stone-300">{t.varnaLabel}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? g.varnaEn : g.varnaMr}</td>
                <td className="p-1.5 border border-stone-300">{lang === 'en' ? b.varnaEn : b.varnaMr}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 3. Total Compatibility Score Banner */}
        <div className="p-4 my-4 bg-amber-50 border-2 border-amber-300 text-center rounded">
          <div className="text-xs font-semibold text-stone-600 uppercase tracking-widest">
            {t.pdfScoreSummary}
          </div>
          <div className="text-3xl font-extrabold text-amber-950 font-mono my-1">
            {analysis.totalScore} / 36 {lang === 'en' ? 'Gunas' : 'गुण'} ({analysis.percentage}%)
          </div>
          <div className="text-sm font-bold text-amber-900 font-cinzel">
            {lang === 'en' ? analysis.classificationTextEn : analysis.classificationTextMr}
          </div>
        </div>

        {/* 4. 36 Guna Milan Table */}
        <div className="my-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900 font-cinzel mb-2 border-b border-amber-200 pb-1">
            {t.breakdownTableTitle}
          </h2>
          <table className="w-full text-xs border border-stone-300 border-collapse">
            <thead>
              <tr className="bg-stone-800 text-stone-100">
                <th className="p-2 border border-stone-300 text-left">{t.colKoota}</th>
                <th className="p-2 border border-stone-300 text-center w-20">{t.colMax}</th>
                <th className="p-2 border border-stone-300 text-center w-20">{t.colObtained}</th>
                <th className="p-2 border border-stone-300 text-left w-36">{t.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {[
                analysis.kootas.varna,
                analysis.kootas.vashya,
                analysis.kootas.tara,
                analysis.kootas.yoni,
                analysis.kootas.grahaMaitri,
                analysis.kootas.gana,
                analysis.kootas.bhakoot,
                analysis.kootas.nadi
              ].map((k) => (
                <tr key={k.key} className="even:bg-stone-50">
                  <td className="p-1.5 font-medium border border-stone-300">
                    {lang === 'en' ? k.nameEn : k.nameMr}
                  </td>
                  <td className="p-1.5 text-center font-mono border border-stone-300">{k.maxPoints}</td>
                  <td className="p-1.5 text-center font-bold font-mono border border-stone-300 text-stone-900">{k.obtainedPoints}</td>
                  <td className="p-1.5 border border-stone-300 font-semibold text-stone-700">
                    {lang === 'en' ? k.statusEn : k.statusMr}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-amber-100/80 font-bold border-t-2 border-amber-700">
                <td className="p-2 border border-stone-300">
                  {lang === 'en' ? 'TOTAL SCORE' : 'एकूण अष्टकूट गुणमेलन'}
                </td>
                <td className="p-2 text-center font-mono border border-stone-300">36</td>
                <td className="p-2 text-center font-mono text-amber-900 text-sm border border-stone-300">
                  {analysis.totalScore}
                </td>
                <td className="p-2 text-amber-900 border border-stone-300">
                  {lang === 'en' ? analysis.classificationTextEn : analysis.classificationTextMr}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* 5. Astrological Reasoning & Dosha Section */}
        <div className="my-5 p-3.5 bg-stone-50 border border-stone-200 rounded text-xs space-y-2">
          <h3 className="font-bold text-amber-900 font-cinzel text-xs uppercase tracking-wider">
            {t.doshaSectionTitle}
          </h3>

          <div className="border-t border-stone-200 pt-1.5">
            <span className="font-bold text-stone-900">• {t.bhakootDoshaTitle}: </span>
            <span className="text-stone-700 font-devanagari">
              {analysis.bhakootDoshaCancelled
                ? (lang === 'en' ? analysis.bhakootCancellationReasonEn : analysis.bhakootCancellationReasonMr)
                : (lang === 'en' ? analysis.kootas.bhakoot.descriptionEn : analysis.kootas.bhakoot.descriptionMr)}
            </span>
          </div>

          <div className="border-t border-stone-200 pt-1.5">
            <span className="font-bold text-stone-900">• {t.nadiDoshaTitle}: </span>
            <span className="text-stone-700 font-devanagari">
              {analysis.nadiDoshaCancelled
                ? (lang === 'en' ? analysis.nadiCancellationReasonEn : analysis.nadiCancellationReasonMr)
                : (lang === 'en' ? analysis.kootas.nadi.descriptionEn : analysis.kootas.nadi.descriptionMr)}
            </span>
          </div>

          <div className="border-t border-stone-200 pt-1.5">
            <span className="font-bold text-stone-900">{lang === 'en' ? 'Verdict: ' : 'अंतिम निष्कर्ष: '}</span>
            <span className="text-stone-700 font-devanagari">
              {lang === 'en' ? analysis.overallVerdictEn : analysis.overallVerdictMr}
            </span>
          </div>
        </div>

        {/* 6. Remedies & Recommendations */}
        <div className="my-4 p-3 bg-amber-50/50 border border-amber-200 rounded text-xs space-y-2 font-devanagari">
          <div className="font-bold text-amber-900 font-cinzel text-[11px] uppercase tracking-wider">
            {t.remediesTitle}
          </div>
          {spiritualRemedies.length > 0 && (
            <div className="text-stone-700">
              <strong>{t.spiritualRemediesHeading}:</strong> {spiritualRemedies.join(' ')}
            </div>
          )}
          {medicalAdvice.length > 0 && (
            <div className="text-stone-700">
              <strong>{t.medicalAdviceHeading}:</strong> {medicalAdvice.join(' ')}
            </div>
          )}
        </div>

        {/* Footer Blessing */}
        <div className="mt-6 pt-3 border-t border-stone-200 text-center text-xs text-stone-600 font-devanagari italic">
          {t.pdfFinalBlessing}
        </div>
      </div>
    </div>
  );
};
