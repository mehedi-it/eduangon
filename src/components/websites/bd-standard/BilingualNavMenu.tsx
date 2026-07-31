'use client';

import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Lang } from './types';
import { EditableRegion } from '../EditableRegion';

interface NavGroup {
  labelBn: string;
  labelEn: string;
  href?: string;
  items?: { labelBn: string; labelEn: string; href: string }[];
}

export function BilingualNavMenu({ lang }: { lang: Lang }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const menu: NavGroup[] = [
    { labelBn: 'প্রচ্ছদ', labelEn: 'Home', href: '#' },
    {
      labelBn: 'আমাদের সম্পর্কে',
      labelEn: 'About Us',
      items: [
        { labelBn: 'প্রতিষ্ঠানের ইতিহাস ও এক নজরে', labelEn: 'History & At a Glance', href: '#stats' },
        { labelBn: 'সভাপতির বাণী', labelEn: "Chairman's Message", href: '#messages' },
        { labelBn: 'প্রধান শিক্ষক / অধ্যক্ষের বাণী', labelEn: "Principal / Head's Message", href: '#messages' },
        { labelBn: 'পরিচালনা পর্ষদ (গভর্নিং বডি)', labelEn: 'Governing Body', href: '#committee' },
        { labelBn: 'বার্ষিক কর্মসম্পাদন চুক্তি (APA) ও সিটিজেন চার্টার', labelEn: 'APA & Citizen Charter', href: '#apa-charter' },
      ],
    },
    {
      labelBn: 'প্রশাসন ও জনবল',
      labelEn: 'Administration',
      items: [
        { labelBn: 'শিক্ষকবৃন্দ / ওস্তাদবৃন্দ', labelEn: 'Teachers & Faculty', href: '#teachers' },
        { labelBn: 'কর্মকর্তা ও কর্মচারীবৃন্দ', labelEn: 'Officers & Staff', href: '#teachers' },
        { labelBn: 'পরিচালনা পর্ষদ তালিকা', labelEn: 'Committee Directory', href: '#committee' },
      ],
    },
    {
      labelBn: 'একাডেমিক তথ্য',
      labelEn: 'Academic',
      items: [
        { labelBn: 'শ্রেণি ও আসন সংখ্যা', labelEn: 'Classes & Seat Capacity', href: '#services' },
        { labelBn: 'পাঠ্যক্রম, সিলেবাস ও রুটিন', labelEn: 'Syllabus & Class Routine', href: '#services' },
        { labelBn: 'পোশাক বিধি ও একাডেমিক ক্যালেন্ডার', labelEn: 'Dress Code & Calendar', href: '#services' },
      ],
    },
    {
      labelBn: 'ভর্তি ও ফলাফল',
      labelEn: 'Admission & Results',
      items: [
        { labelBn: 'অনলাইন ভর্তি আবেদন ২০২৬', labelEn: 'Online Admission 2026', href: '#admission' },
        { labelBn: 'অভ্যন্তরীণ ও বোর্ড ফলাফল', labelEn: 'Exam & Board Results', href: '#results' },
        { labelBn: 'প্রবেশপত্র (Admit Card) ডাউনলোড', labelEn: 'Admit Card Download', href: '#admit-card' },
      ],
    },
    {
      labelBn: 'সহশিক্ষা ও গ্যালারি',
      labelEn: 'Co-Curricular',
      items: [
        { labelBn: 'বিএনসিসি, স্কাউটস ও বিজ্ঞান ক্লাব', labelEn: 'BNCC, Scouts & Clubs', href: '#services' },
        { labelBn: 'ফটো ও ভিডিও গ্যালারি', labelEn: 'Photo & Video Gallery', href: '#gallery' },
      ],
    },
    { labelBn: 'যোগাযোগ ও অভিযোগ', labelEn: 'Contact', href: '#contact' },
  ];

  return (
    <EditableRegion panel="header" fieldId="nav" label="ন্যাভিগেশন মেনু" position="top-right">
      <nav className="sticky top-0 z-40 w-full bg-white border-b border-purple-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Desktop Dropdown Menu */}
        <div className="hidden lg:flex items-center gap-1">
          {menu.map((group) => (
            <div key={group.labelEn} className="relative group">
              {group.href ? (
                <a
                  href={group.href}
                  className="px-3 py-2 rounded-lg text-[14px] font-bn font-semibold text-[#150A29] hover:bg-[#F3E8FF] hover:text-[#6D28D9] transition-colors inline-flex items-center gap-1"
                >
                  {lang === 'bn' ? group.labelBn : group.labelEn}
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    className="px-3 py-2 rounded-lg text-[14px] font-bn font-semibold text-[#150A29] hover:bg-[#F3E8FF] hover:text-[#6D28D9] transition-colors inline-flex items-center gap-1"
                  >
                    {lang === 'bn' ? group.labelBn : group.labelEn}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <div className="hidden group-hover:block absolute left-0 top-full pt-1 w-72 z-50">
                    <div className="bg-white rounded-xl border border-purple-100 shadow-xl py-2">
                      {group.items?.map((item) => (
                        <a
                          key={item.labelEn}
                          href={item.href}
                          className="block px-4 py-2 text-[13px] font-bn text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]"
                        >
                          {lang === 'bn' ? item.labelBn : item.labelEn}
                        </a>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Brand Label */}
        <span className="lg:hidden font-bn font-bold text-sm text-[#6D28D9]">
          {lang === 'bn' ? 'অফিশিয়াল পোর্টাল মেনু' : 'Official Portal Menu'}
        </span>

        <div className="flex items-center gap-2">
          <a
            href="#admission"
            className="hidden sm:inline-flex px-3.5 py-1.5 rounded-lg bg-[#6D28D9] hover:bg-[#7C3AED] text-white text-xs font-bn font-semibold"
          >
            {lang === 'bn' ? 'অনলাইন ভর্তি ২০২৬' : 'Online Admission'}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-purple-200 text-[#6D28D9]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-purple-100 p-4 space-y-1 max-h-[75vh] overflow-y-auto">
          {menu.map((group, idx) => (
            <div key={group.labelEn} className="border-b border-slate-100 last:border-0 pb-1">
              {group.href ? (
                <a
                  href={group.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2 font-bn font-semibold text-sm text-[#150A29]"
                >
                  {lang === 'bn' ? group.labelBn : group.labelEn}
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                    className="w-full flex items-center justify-between px-3 py-2 font-bn font-semibold text-sm text-[#150A29]"
                  >
                    <span>{lang === 'bn' ? group.labelBn : group.labelEn}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${openIdx === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openIdx === idx && (
                    <div className="pl-4 space-y-1 pb-2">
                      {group.items?.map((item) => (
                        <a
                          key={item.labelEn}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-1.5 text-xs font-bn text-slate-600 hover:text-[#6D28D9]"
                        >
                          • {lang === 'bn' ? item.labelBn : item.labelEn}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
      </nav>
    </EditableRegion>
  );
}
