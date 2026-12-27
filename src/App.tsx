/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { PersonDetails, Language, CompatibilityAnalysis } from './types/astrology';
import { translations } from './translations';
import { Navbar } from './components/Navbar';
import { PersonCard } from './components/PersonCard';
import { ScoreBadge } from './components/ScoreBadge';
import { AshtaKootaTable } from './components/AshtaKootaTable';
import { DoshaAnalysisCard } from './components/DoshaAnalysisCard';
import { PdfReportView } from './components/PdfReportView';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { OfflineBanner } from './components/OfflineBanner';
import { usePWA } from './hooks/usePWA';
import { generateKundaliMatch } from './utils/kundaliEngine';
import {
  Sparkles,
  Download,
  Heart,
  Eye,
  Play,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_KEY_GROOM = 'vedic_vivaha_groom_v4';
const STORAGE_KEY_BRIDE = 'vedic_vivaha_bride_v4';
const STORAGE_KEY_LANG = 'vedic_vivaha_lang_v4';
const STORAGE_KEY_RESULT = 'vedic_vivaha_result_v4';

const EMPTY_PERSON: PersonDetails = {
  name: '',
  dob: '',
  tob: '',
  pob: ''
};

const SAMPLE_GROOM: PersonDetails = {
  name: 'Aditya Deshmukh',
  dob: '1996-05-14',
  tob: '07:30',
  pob: 'Pune, Maharashtra'
};

const SAMPLE_BRIDE: PersonDetails = {
  name: 'Pooja Kulkarni',
  dob: '1998-11-20',
  tob: '10:15',
  pob: 'Nashik, Maharashtra'
};

interface SavedResult {
  groom: PersonDetails;
  bride: PersonDetails;
  analysis: CompatibilityAnalysis;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LANG);
    return saved === 'mr' || saved === 'en' ? (saved as Language) : 'mr';
  });

  const [groom, setGroom] = useState<PersonDetails>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_GROOM);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore invalid saved state
    }
    return EMPTY_PERSON;
  });

  const [bride, setBride] = useState<PersonDetails>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BRIDE);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore invalid saved state
    }
    return EMPTY_PERSON;
  });

  const [savedResult, setSavedResult] = useState<SavedResult | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_RESULT);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore invalid saved state
    }
    return null;
  });

  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isInputDirty, setIsInputDirty] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'match' | 'dosha' | 'pdf'>('match');

  const analysisSectionRef = useRef<HTMLDivElement>(null);
  const { isInstallable, install } = usePWA();
  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_GROOM, JSON.stringify(groom));
    } catch {
      // ignore storage quota errors
    }
  }, [groom]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BRIDE, JSON.stringify(bride));
    } catch {
      // ignore storage quota errors
    }
  }, [bride]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      if (savedResult) {
        localStorage.setItem(STORAGE_KEY_RESULT, JSON.stringify(savedResult));
      } else {
        localStorage.removeItem(STORAGE_KEY_RESULT);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [savedResult]);

  const handleGroomChange = (updated: PersonDetails) => {
    setGroom(updated);
    setErrorMessage(null);
    if (savedResult) setIsInputDirty(true);
  };

  const handleBrideChange = (updated: PersonDetails) => {
    setBride(updated);
    setErrorMessage(null);
    if (savedResult) setIsInputDirty(true);
  };

  const handleGenerateKundali = () => {
    setErrorMessage(null);

    if (!groom.dob || !groom.tob || !groom.pob.trim() || !bride.dob || !bride.tob || !bride.pob.trim()) {
      setErrorMessage(t.validationMissing);
      return;
    }

    try {
      const analysisData = generateKundaliMatch(groom, bride);
      const nextResult: SavedResult = {
        groom: { ...groom },
        bride: { ...bride },
        analysis: analysisData
      };
      setSavedResult(nextResult);
      setIsInputDirty(false);
      setActiveTab('match');

      if (nextResult.analysis.totalScore >= 28) {
        try {
          confetti({
            particleCount: 65,
            spread: 70,
            origin: { y: 0.75 },
            colors: ['#f59e0b', '#dc2626', '#10b981', '#fbbf24']
          });
        } catch {
          // ignore confetti errors
        }
      }

      setTimeout(() => {
        analysisSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : lang === 'en'
            ? 'Please check the entered birth date and time.'
            : 'कृपया प्रविष्ट केलेली जन्मतारीख आणि वेळ तपासा.';
      setErrorMessage(msg);
    }
  };

  const handleReset = () => {
    setGroom(EMPTY_PERSON);
    setBride(EMPTY_PERSON);
    setSavedResult(null);
    setIsInputDirty(false);
    setErrorMessage(null);
    localStorage.removeItem(STORAGE_KEY_GROOM);
    localStorage.removeItem(STORAGE_KEY_BRIDE);
    localStorage.removeItem(STORAGE_KEY_RESULT);
  };

  const handleLoadSample = () => {
    setGroom(SAMPLE_GROOM);
    setBride(SAMPLE_BRIDE);
    setErrorMessage(null);
    if (savedResult) setIsInputDirty(true);
  };

  const handleDownloadPdf = async () => {
    if (!savedResult) return;
    setIsGeneratingPdf(true);
    setErrorMessage(null);
    try {
      const reportElement = document.getElementById('pdf-report-root');
      if (!reportElement) {
        throw new Error('PDF template element not found');
      }

      const opt = {
        margin: [6, 6, 6, 6],
        filename: `Vedic_Kundali_Report_${savedResult.groom.name ? savedResult.groom.name.replace(/\s+/g, '_') : 'Groom'}_${savedResult.bride.name ? savedResult.bride.name.replace(/\s+/g, '_') : 'Bride'}_${lang}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          logging: false,
          scrollY: 0
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      const html2pdfLib =
        (window as unknown as { html2pdf?: () => unknown }).html2pdf ||
        (await import('html2pdf.js')).default;

      await (html2pdfLib as () => { set: (o: unknown) => { from: (el: HTMLElement) => { save: () => Promise<void> } } })()
        .set(opt)
        .from(reportElement)
        .save();

      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } catch {
        // ignore confetti errors
      }
    } catch (error) {
      console.error('Error generating PDF:', error);
      setErrorMessage(
        lang === 'en'
          ? 'Could not generate PDF. Please try again.'
          : 'पीडीएफ तयार करताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.'
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const analysis = savedResult?.analysis ?? null;

  return (
    <div className="min-h-screen flex flex-col bg-stone-100/60 text-stone-900 selection:bg-amber-200 selection:text-amber-950 font-sans">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang(lang === 'en' ? 'mr' : 'en')}
        onReset={handleReset}
        onLoadPreset={handleLoadSample}
        onDownloadPdf={handleDownloadPdf}
        isGeneratingPdf={isGeneratingPdf}
        canDownloadPdf={Boolean(savedResult)}
        canInstallPwa={isInstallable}
        onInstallPwa={install}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-7">
        <PWAInstallBanner lang={lang} />

        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-600/30 text-amber-800 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span className="font-devanagari">
              {lang === 'en'
                ? '36 Guna Milan & Ashta Koota Kundali Analysis'
                : '३६ गुणमेलन व अष्टकूट कुंडली विश्लेषण'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-cinzel tracking-tight">
            {lang === 'en'
              ? 'Sacred Matrimonial Kundali Compatibility'
              : 'वैदिक विवाह जुळवणी व अष्टकूट गुणमेलन'}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-devanagari">
            {t.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PersonCard
            type="groom"
            details={groom}
            onChange={handleGroomChange}
            lang={lang}
          />
          <PersonCard
            type="bride"
            details={bride}
            onChange={handleBrideChange}
            lang={lang}
          />
        </div>

        <div className="flex flex-col items-center justify-center pt-2 pb-2 gap-3">
          {errorMessage && (
            <div
              role="alert"
              className="max-w-xl w-full inline-flex items-start gap-2 px-4 py-3 bg-rose-50 border border-rose-300 rounded-xl text-xs sm:text-sm text-rose-800 font-medium"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {isInputDirty && !errorMessage && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-100/90 border border-amber-300 rounded-xl text-xs text-amber-900 font-medium">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>
                {lang === 'en'
                  ? 'Details updated. Click "Generate Kundali Match" to refresh results.'
                  : 'माहिती बदलली आहे. नवीन गुणमेलनासाठी "कुंडली जुळवणी करा" बटण दाबा.'}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGenerateKundali}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 hover:from-amber-500 hover:to-amber-700 text-white font-bold text-base sm:text-lg rounded-2xl shadow-xl shadow-amber-950/20 active:scale-95 transition-all tracking-wide"
          >
            <Play className="w-5 h-5 fill-current text-amber-200 group-hover:scale-110 transition" />
            <span>{t.generateKundaliBtn}</span>
          </button>
        </div>

        <div ref={analysisSectionRef}>
          {savedResult && analysis ? (
            <section className="space-y-6 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel flex items-center gap-2">
                      <Heart className="w-5 h-5 text-amber-700 fill-amber-700" />
                      {t.analysisTitle}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {t.kundaliReadyBadge}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 font-devanagari mt-0.5">
                    {t.analysisSubtitle}
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-stone-200/80 rounded-xl self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setActiveTab('match')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                      activeTab === 'match'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {lang === 'en' ? '36 Gunas' : '३६ गुणमेलन'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('dosha')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                      activeTab === 'dosha'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {lang === 'en' ? 'Dosha Analysis' : 'दोष व परिहार'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pdf')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${
                      activeTab === 'pdf'
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {lang === 'en' ? 'PDF Preview' : 'पत्रिका अहवाल'}
                  </button>
                </div>
              </div>

              <ScoreBadge analysis={analysis} lang={lang} />

              <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-900 via-stone-900 to-stone-900 text-amber-50 rounded-2xl border border-amber-800/40 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider font-cinzel">
                    {lang === 'en' ? 'Astrological Synthesis & Verdict' : 'अंतिम ज्योतिषीय निष्कर्ष व फल'}
                  </span>
                  <p className="text-xs sm:text-sm text-stone-200 font-devanagari leading-relaxed">
                    {lang === 'en' ? analysis.overallVerdictEn : analysis.overallVerdictMr}
                  </p>
                </div>

                <button
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl shadow transition whitespace-nowrap active:scale-95 shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{isGeneratingPdf ? t.generatingPdf : t.downloadPdfBtn}</span>
                </button>
              </div>

              {activeTab === 'match' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-3 bg-stone-50 border-b border-stone-200">
                      <h3 className="text-sm sm:text-base font-bold text-stone-900 font-cinzel">
                        {lang === 'en' ? 'Deduced Horoscope Factors' : 'कुंडली प्रमुख घटक'}
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs sm:text-sm border-collapse text-left">
                        <thead>
                          <tr className="bg-stone-100/70 border-b border-stone-200 text-stone-700 font-semibold">
                            <th className="py-2.5 px-4">{lang === 'en' ? 'Factor' : 'घटक'}</th>
                            <th className="py-2.5 px-4">{savedResult.groom.name || t.pdfGroomProfile}</th>
                            <th className="py-2.5 px-4">{savedResult.bride.name || t.pdfBrideProfile}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100 font-devanagari">
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.rashiLabel}</td>
                            <td className="py-2 px-4 font-semibold text-stone-900">{lang === 'en' ? analysis.groomProfile.rashiEn : analysis.groomProfile.rashiMr}</td>
                            <td className="py-2 px-4 font-semibold text-stone-900">{lang === 'en' ? analysis.brideProfile.rashiEn : analysis.brideProfile.rashiMr}</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.rashiLordLabel}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.groomProfile.rashiLordEn : analysis.groomProfile.rashiLordMr}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.brideProfile.rashiLordEn : analysis.brideProfile.rashiLordMr}</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.nakshatraLabel} / {t.padaLabel}</td>
                            <td className="py-2 px-4 text-stone-800">
                              {lang === 'en'
                                ? `${analysis.groomProfile.nakshatraEn} (Pada ${analysis.groomProfile.pada})`
                                : `${analysis.groomProfile.nakshatraMr} (चरण ${analysis.groomProfile.pada})`}
                            </td>
                            <td className="py-2 px-4 text-stone-800">
                              {lang === 'en'
                                ? `${analysis.brideProfile.nakshatraEn} (Pada ${analysis.brideProfile.pada})`
                                : `${analysis.brideProfile.nakshatraMr} (चरण ${analysis.brideProfile.pada})`}
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.nadiLabel}</td>
                            <td className="py-2 px-4 font-semibold text-amber-900">{lang === 'en' ? `${analysis.groomProfile.nadiEn} (${analysis.groomProfile.nadiGroup})` : `${analysis.groomProfile.nadiMr} (${analysis.groomProfile.nadiGroup})`}</td>
                            <td className="py-2 px-4 font-semibold text-amber-900">{lang === 'en' ? `${analysis.brideProfile.nadiEn} (${analysis.brideProfile.nadiGroup})` : `${analysis.brideProfile.nadiMr} (${analysis.brideProfile.nadiGroup})`}</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.ganaLabel}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.groomProfile.ganaEn : analysis.groomProfile.ganaMr}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.brideProfile.ganaEn : analysis.brideProfile.ganaMr}</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.yoniLabel}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.groomProfile.yoniEn : analysis.groomProfile.yoniMr}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.brideProfile.yoniEn : analysis.brideProfile.yoniMr}</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-4 font-medium text-stone-600">{t.varnaLabel}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.groomProfile.varnaEn : analysis.groomProfile.varnaMr}</td>
                            <td className="py-2 px-4 text-stone-800">{lang === 'en' ? analysis.brideProfile.varnaEn : analysis.brideProfile.varnaMr}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <AshtaKootaTable analysis={analysis} lang={lang} />
                </div>
              )}

              {activeTab === 'dosha' && (
                <DoshaAnalysisCard analysis={analysis} lang={lang} />
              )}

              {activeTab === 'pdf' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-stone-200">
                    <div className="flex items-center gap-2 text-stone-800 font-semibold text-xs sm:text-sm">
                      <Eye className="w-4 h-4 text-amber-600" />
                      <span>
                        {lang === 'en'
                          ? 'Live Print Preview of Generated PDF Report'
                          : 'डाउनलोड होणाऱ्या सविस्तर कुंडली अहवालाचे थेट पूर्वावलोकन'}
                      </span>
                    </div>
                    <button
                      onClick={handleDownloadPdf}
                      disabled={isGeneratingPdf}
                      className="px-3.5 py-1.5 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700 transition"
                    >
                      {isGeneratingPdf ? t.generatingPdf : t.downloadPdfBtn}
                    </button>
                  </div>

                  <div className="overflow-x-auto p-4 bg-stone-200 rounded-2xl shadow-inner">
                    <PdfReportView
                      groom={savedResult.groom}
                      bride={savedResult.bride}
                      analysis={analysis}
                      lang={lang}
                    />
                  </div>
                </div>
              )}
            </section>
          ) : (
            <div className="p-8 bg-white border border-stone-200 rounded-2xl text-center space-y-3 shadow-sm">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-stone-900 font-cinzel">
                {lang === 'en' ? 'Ready to Generate Kundali Match' : 'कुंडली जुळवणीसाठी सज्ज'}
              </h3>
              <p className="text-xs text-stone-600 max-w-md mx-auto font-devanagari">
                {t.clickToGenerate}
              </p>
            </div>
          )}
        </div>

        {/* Off-screen PDF anchor when not viewing the PDF tab */}
        {savedResult && analysis && activeTab !== 'pdf' && (
          <div
            style={{
              position: 'absolute',
              left: '-9999px',
              top: '-9999px',
              width: '800px',
              opacity: 0,
              pointerEvents: 'none'
            }}
            aria-hidden="true"
          >
            <PdfReportView
              groom={savedResult.groom}
              bride={savedResult.bride}
              analysis={analysis}
              lang={lang}
            />
          </div>
        )}
      </main>

      <OfflineBanner lang={lang} />

      {savedResult && analysis && (
        <div className="sm:hidden sticky bottom-0 z-30 bg-stone-900/95 backdrop-blur-md border-t border-amber-900/40 p-3 flex items-center justify-between gap-2 shadow-2xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center border border-amber-500/40 font-mono">
              {analysis.totalScore}
            </div>
            <div className="text-[11px] text-stone-300 leading-tight">
              <span className="block font-bold text-amber-200">
                {lang === 'en'
                  ? analysis.classificationTextEn.split(' ')[0]
                  : analysis.classificationTextMr.split(' ')[0]}
              </span>
              <span className="text-[10px] text-stone-400">/ ३६ गुणमेलन</span>
            </div>
          </div>

          <button
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="flex-1 py-2.5 px-3 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 active:scale-95 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isGeneratingPdf ? t.generatingPdf : t.downloadPdfBtn}</span>
          </button>
        </div>
      )}

      <footer className="bg-stone-900 text-stone-400 text-xs py-6 border-t border-amber-950 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2 font-devanagari">
          <p className="text-amber-200/80 font-medium">
            {lang === 'en'
              ? 'Vedic Vivaha Milan · Based on Parashara Hora Shastra & Muhurta Chintamani'
              : 'वैदिक विवाह मिलन · पराशर होरा शास्त्र व मुहूर्त चिंतामणी प्रमाण'}
          </p>
          <p className="text-stone-500 text-[11px]">
            {lang === 'en'
              ? 'Astrological analysis provided for guidance. Pre-marital medical tests and family consultation are advised.'
              : 'सदर पत्रिका मिलन मार्गदर्शनासाठी आहे. वैवाहिक निर्णयापूर्वी वैद्यकीय चाचण्या व कौटुंबिक चर्चा श्रेयस्कर.'}
          </p>
        </div>
      </footer>
    </div>
  );
}
