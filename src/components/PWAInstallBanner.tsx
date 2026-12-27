import React, { useState } from 'react';
import { usePWA } from '../hooks/usePWA';
import { Smartphone, Download, X, Share } from 'lucide-react';
import { Language } from '../types/astrology';

interface PWAInstallBannerProps {
  lang: Language;
}

export const PWAInstallBanner: React.FC<PWAInstallBannerProps> = ({ lang }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWA();
  const [dismissed, setDismissed] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  if (isInstalled || dismissed) return null;

  return (
    <>
      {/* Mobile Android / Chromium Install Prompt Bar */}
      {isInstallable && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-50 bg-stone-900 text-stone-100 p-4 rounded-2xl shadow-2xl border border-amber-600/40 flex items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-300">
                {lang === 'en' ? 'Install Android / PWA App' : 'ॲप मोबाइलवर इन्स्टॉल करा'}
              </div>
              <div className="text-[11px] text-stone-300">
                {lang === 'en'
                  ? 'Fast, offline Kundali matching on your phone'
                  : 'ऑफलाइन वापरासाठी होम स्क्रीनवर जोडा'}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={install}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-lg transition"
            >
              {lang === 'en' ? 'Install' : 'इन्स्टॉल'}
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="p-1 text-stone-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* iOS Safari Guide Button (if on iOS and not standalone) */}
      {isIOS && !isInstallable && (
        <div className="sm:hidden mb-4 p-3 bg-amber-100/70 border border-amber-300 rounded-xl flex items-center justify-between text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <Share className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              {lang === 'en'
                ? 'Install on iPhone: Tap Share & Add to Home Screen'
                : 'iPhone वर इन्स्टॉल करण्यासाठी Share वर टॅप करा'}
            </span>
          </div>
          <button
            onClick={() => setShowIOSModal(true)}
            className="font-bold underline text-amber-800 ml-2 whitespace-nowrap"
          >
            {lang === 'en' ? 'How?' : 'कसे?'}
          </button>
        </div>
      )}

      {/* iOS Safari Guide Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl border border-stone-200">
            <h3 className="text-base font-bold text-stone-900">
              {lang === 'en' ? 'Install on iPhone / iPad' : 'iPhone वर कसे इन्स्टॉल करावे?'}
            </h3>
            <div className="mt-3 text-xs text-stone-600 space-y-2 font-devanagari">
              <p>
                १. Safari ब्राउझरमध्ये खालील <strong>Share</strong> (शेअर) बटनावर टॅप करा.
              </p>
              <p>
                २. खाली स्क्रोल करून <strong>Add to Home Screen</strong> (होम स्क्रीनवर जोडा) निवडा.
              </p>
              <p>
                ३. <strong>Add</strong> बटनावर टॅप करा. ॲप थेट तुमच्या मोबाइलवर इन्स्टॉल होईल.
              </p>
            </div>
            <button
              onClick={() => setShowIOSModal(false)}
              className="mt-5 w-full rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white hover:bg-stone-800"
            >
              {lang === 'en' ? 'Close' : 'बंद करा'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
