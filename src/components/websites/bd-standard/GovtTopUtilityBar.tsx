'use client';

import React from 'react';
import { Calendar, ShieldCheck, PhoneCall, Languages } from 'lucide-react';
import { Lang, WebsiteIdentity } from './types';

export function GovtTopUtilityBar({
  identity,
  lang,
  onToggleLang,
}: {
  identity: WebsiteIdentity;
  lang: Lang;
  onToggleLang: (next: Lang) => void;
}) {
  return (
    <div className="w-full bg-[#150A29] text-slate-100 border-b border-purple-800/60 text-xs py-2 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-2">
        {/* Left: Bangla / Hijri / Gregorian Date */}
        <div className="flex items-center gap-2 text-center lg:text-left font-bn text-[13px] text-purple-100">
          <Calendar className="w-3.5 h-3.5 text-[#FF8C4B] shrink-0" />
          <span>
            {lang === 'bn'
              ? 'সোমবার, ৩০ নভেম্বর ২০২৬ | ১৫ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ | ১৯ জমাদিউস সানি ১৪৪৮ হিজরি'
              : 'Monday, 30 Nov 2026 | 15 Agrahayan 1433 BS | 19 Jumada al-Thani 1448 AH'}
          </span>
        </div>

        {/* Right: EIIN, Hotline & Language Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-1 bg-white/10 border border-white/15 px-2.5 py-1 rounded-full font-bn">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            {lang === 'bn' ? `ইআইআইএন (EIIN): ${identity.eiin}` : `EIIN: ${identity.eiin}`}
          </span>
          <a
            href={`tel:${identity.hotline.replace(/[^0-9+]/g, '')}`}
            className="inline-flex items-center gap-1 text-purple-100 hover:text-white font-bn"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#FF8C4B]" />
            <span>{lang === 'bn' ? `হটলাইন: ${identity.hotline}` : `Hotline: ${identity.hotline}`}</span>
          </a>

          {/* Bangla / English Instant Translator Toggle */}
          <div className="inline-flex items-center bg-purple-950 border border-purple-700 rounded-full p-0.5">
            <Languages className="w-3.5 h-3.5 text-purple-300 ml-1.5 mr-1" />
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-0.5 rounded-full text-xs font-bn font-bold transition-colors ${
                lang === 'bn' ? 'bg-[#6D28D9] text-white' : 'text-purple-200 hover:text-white'
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold transition-colors ${
                lang === 'en' ? 'bg-[#6D28D9] text-white' : 'text-purple-200 hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
