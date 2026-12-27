import React from 'react';
import { PersonDetails, Language } from '../types/astrology';
import { translations } from '../translations';
import { User, Calendar, Clock, MapPin } from 'lucide-react';

interface PersonCardProps {
  type: 'groom' | 'bride';
  details: PersonDetails;
  onChange: (updated: PersonDetails) => void;
  lang: Language;
}

export const PersonCard: React.FC<PersonCardProps> = ({
  type,
  details,
  onChange,
  lang
}) => {
  const t = translations[lang];
  const isGroom = type === 'groom';

  const handleFieldChange = (field: keyof PersonDetails, value: string) => {
    onChange({
      ...details,
      [field]: value
    });
  };

  const headerBg = isGroom
    ? 'bg-gradient-to-r from-amber-900 via-amber-800 to-stone-900 text-amber-100'
    : 'bg-gradient-to-r from-rose-950 via-rose-900 to-stone-900 text-rose-100';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-200/80 overflow-hidden flex flex-col transition-all hover:shadow-md">
      <div className={`px-5 py-4 ${headerBg} flex items-center gap-3`}>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shadow-inner ${
            isGroom
              ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
              : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
          }`}
        >
          {isGroom ? 'वर' : 'वधू'}
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight">
            {isGroom ? t.groomCardTitle : t.brideCardTitle}
          </h2>
          <p className="text-xs opacity-80 font-devanagari">
            {isGroom ? t.groomCardSubtitle : t.brideCardSubtitle}
          </p>
        </div>
      </div>

      <div className="p-5 space-y-4 flex-1">
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-stone-500" />
            {t.fullNameLabel}
          </label>
          <input
            type="text"
            value={details.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder={t.fullNamePlaceholder}
            className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-stone-500" />
              {t.dobLabel}
            </label>
            <input
              type="date"
              value={details.dob}
              onChange={(e) => handleFieldChange('dob', e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-stone-500" />
              {t.tobLabel}
            </label>
            <input
              type="time"
              value={details.tob}
              onChange={(e) => handleFieldChange('tob', e.target.value)}
              className="w-full px-3.5 py-2 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-700" />
            {t.pobLabel}
          </label>
          <input
            type="text"
            value={details.pob}
            onChange={(e) => handleFieldChange('pob', e.target.value)}
            placeholder={t.pobPlaceholder}
            className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
          />
        </div>
      </div>
    </div>
  );
};
