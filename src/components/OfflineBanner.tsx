import React from 'react';
import { usePWA } from '../hooks/usePWA';
import { WifiOff } from 'lucide-react';
import { Language } from '../types/astrology';

interface OfflineBannerProps {
  lang: Language;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({ lang }) => {
  const { isOnline } = usePWA();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-lg">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {lang === 'en'
          ? 'Offline Mode — Kundali matching works locally with built-in engine.'
          : 'ऑफलाइन मोड — इन-बिल्ट इंजिनद्वारे कुंडली जुळवणी अखंड सुरू आहे.'}
      </span>
    </div>
  );
};
