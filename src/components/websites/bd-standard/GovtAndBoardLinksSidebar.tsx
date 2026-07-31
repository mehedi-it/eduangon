'use client';

import React from 'react';
import { ExternalLink, PhoneCall, ShieldAlert, Building2, GraduationCap } from 'lucide-react';
import { Lang, GovtLinkItem } from './types';
import { EditableRegion } from '../EditableRegion';

const MINISTRY_LINKS: GovtLinkItem[] = [
  { labelBn: 'শিক্ষা মন্ত্রণালয় (MoE)', labelEn: 'Ministry of Education', url: 'https://moedu.gov.bd', group: 'ministry' },
  { labelBn: 'মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর (মাউশি)', labelEn: 'DSHE Bangladesh', url: 'https://dshe.gov.bd', group: 'ministry' },
  { labelBn: 'মাদ্রাসা শিক্ষা অধিদপ্তর (DME)', labelEn: 'Directorate of Madrasah Education', url: 'https://dme.gov.bd', group: 'ministry' },
  { labelBn: 'ব্যানবেইস (BANBEIS)', labelEn: 'BANBEIS', url: 'https://banbeis.gov.bd', group: 'ministry' },
  { labelBn: 'চট্টগ্রাম সিটি কর্পোরেশন (শিক্ষা বিভাগ)', labelEn: 'Chattogram City Corporation (CCC)', url: 'https://ccc.gov.bd', group: 'ministry' },
  { labelBn: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)', labelEn: 'NCTB', url: 'https://nctb.gov.bd', group: 'ministry' },
];

const BOARD_LINKS: GovtLinkItem[] = [
  { labelBn: 'মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, চট্টগ্রাম', labelEn: 'Chattogram Education Board', url: 'https://bise-ctg.portal.gov.bd', group: 'board' },
  { labelBn: 'বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (BMEB)', labelEn: 'Bangladesh Madrasah Education Board', url: 'https://bmeb.gov.bd', group: 'board' },
  { labelBn: 'বেফাকুল মাদারিসিল আরাবিয়া বাংলাদেশ', labelEn: 'Befaqul Madaris (Qawmi Board)', url: 'https://wifaqbd.org', group: 'board' },
  { labelBn: 'শিক্ষক বাতায়ন (Teachers Portal)', labelEn: 'Teachers Portal', url: 'https://teachers.gov.bd', group: 'board' },
  { labelBn: 'কিশোর বাতায়ন (Konnect)', labelEn: 'Konnect Youth Portal', url: 'https://konnect.edu.bd', group: 'board' },
  { labelBn: 'মুক্তপাঠ ই-লার্নিং', labelEn: 'Muktopaath E-Learning', url: 'https://muktopaath.gov.bd', group: 'board' },
  { labelBn: 'অনলাইন বোর্ড ফলাফল (Education Board Results)', labelEn: 'Education Board Results', url: 'http://www.educationboardresults.gov.bd', group: 'board' },
];

const EMERGENCY_HOTLINES = [
  { code: '৩৩৩', en: '333', labelBn: 'সরকারি তথ্য ও সেবা', labelEn: 'Govt Info Service' },
  { code: '৯৯৯', en: '999', labelBn: 'জাতীয় জরুরি সেবা', labelEn: 'National Emergency' },
  { code: '১০৯', en: '109', labelBn: 'নারী ও শিশু নির্যাতন প্রতিরোধ', labelEn: 'Women & Child Helpline' },
  { code: '১০৬', en: '106', labelBn: 'দুদক হটলাইন', labelEn: 'ACC Hotline' },
  { code: '১০২', en: '102', labelBn: 'ফায়ার সার্ভিস', labelEn: 'Fire Service' },
];

export function GovtAndBoardLinksSidebar({
  lang,
  showGovtLinks = true,
  showEmergency = true,
  customLinks = [],
}: {
  lang: Lang;
  showGovtLinks?: boolean;
  showEmergency?: boolean;
  customLinks?: GovtLinkItem[];
}) {
  const allMinistry = [...MINISTRY_LINKS, ...customLinks.filter((l) => l.group === 'ministry')];
  const allBoard = [...BOARD_LINKS, ...customLinks.filter((l) => l.group === 'board')];

  return (
    <div className="space-y-6">
      {showGovtLinks && (
        <EditableRegion panel="govt-links" fieldId="govtLinks" label="সরকারি ও শিক্ষা বোর্ড লিংক" position="top-right">
          <div className="space-y-6">
            {/* Ministries & Directorates */}
            <div className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm">
              <div className="bg-[#6D28D9] text-white px-4 py-2.5 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#FF8C4B]" />
                <h3 className="font-bn font-bold text-sm">
                  {lang === 'bn' ? 'মন্ত্রণালয় ও অধিদপ্তর' : 'Ministries & Directorates'}
                </h3>
              </div>
              <ul className="divide-y divide-purple-50 p-2">
                {allMinistry.map((link) => (
                  <li key={link.url + link.labelEn}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-bn font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9] transition-colors"
                    >
                      <span>{lang === 'bn' ? link.labelBn : link.labelEn}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#6D28D9]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Education Boards & E-Services */}
            <div className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm">
              <div className="bg-[#5B21B6] text-white px-4 py-2.5 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#FF8C4B]" />
                <h3 className="font-bn font-bold text-sm">
                  {lang === 'bn' ? 'শিক্ষা বোর্ড ও ই-সেবা' : 'Education Boards & e-Services'}
                </h3>
              </div>
              <ul className="divide-y divide-purple-50 p-2">
                {allBoard.map((link) => (
                  <li key={link.url + link.labelEn}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-bn font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9] transition-colors"
                    >
                      <span>{lang === 'bn' ? link.labelBn : link.labelEn}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#6D28D9]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </EditableRegion>
      )}

      {/* Emergency Hotlines Banner (333 / 999 / 109 / 106 / 102) */}
      {showEmergency && (
        <EditableRegion panel="services" fieldId="emergency" label="জরুরি হটলাইন" position="top-right">
          <div className="bg-gradient-to-br from-[#150A29] to-[#4C1D95] text-white rounded-2xl border border-purple-700 p-4 shadow-md space-y-3">
            <div className="flex items-center gap-2 border-b border-white/15 pb-2">
              <ShieldAlert className="w-5 h-5 text-[#FF8C4B]" />
              <h3 className="font-bn font-bold text-sm">
                {lang === 'bn' ? 'জাতীয় জরুরি হটলাইন' : 'National Emergency Hotlines'}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {EMERGENCY_HOTLINES.map((h) => (
                <a
                  key={h.en}
                  href={`tel:${h.en}`}
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <span className="font-bn text-xs text-purple-100">
                    {lang === 'bn' ? h.labelBn : h.labelEn}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FF8C4B] text-white font-bn font-bold text-xs">
                    <PhoneCall className="w-3 h-3" />
                    {lang === 'bn' ? h.code : h.en}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </EditableRegion>
      )}
    </div>
  );
}
