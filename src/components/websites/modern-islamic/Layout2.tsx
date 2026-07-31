'use client';

import React from 'react';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  Calendar,
  ShieldCheck,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function ModernIslamicLayout2({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Al-Hikmah Modern Islamic School & KG Madrasah';
  const instNameBn = config.institution_name_bn || 'আল-হিকমাহ মডার্ন ইসলামিক স্কুল ও কেজি মাদরাসা';

  const navLinks = [
    { label: 'Deeniyat & Modern', href: '#excellence' },
    { label: 'Daily Hifz Feed', href: '#hifz-feed' },
    { label: 'Results', href: '#results' },
    { label: 'bKash Fee', href: '#payment' },
  ];

  const hifzFeed = [
    { student: 'Zayd Ibn Tariq (Junior Hifz)', sabaq: 'Surah Al-Mulk (Ayah 1–15)', ammokhta: 'Para 30 Complete', status: 'Excellent (মুন্তাজ)' },
    { student: 'Maryam Akter (Noorani KG)', sabaq: 'Makhraj & Tashdeed Lesson 8', ammokhta: 'Surah Fil to Nas', status: 'Verified by Ustad' },
    { student: 'Ibrahim Khalil (Nazera)', sabaq: 'Para 4, Page 12–14', ammokhta: 'Para 1–3 Revision', status: 'On Track' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bn font-bold text-base sm:text-lg text-[#150A29] leading-tight">{instNameBn}</h1>
              <p className="text-xs text-[#6D28D9]">{instName}</p>
            </div>
          </a>
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]">
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a href="#payment" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              Pay Tuition
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Pay Tuition" ctaHref="#payment" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="excellence" className="bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> Guardian Portal &amp; Daily Hifz Tracker
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl">
            Excellence in Modern Education &amp; Deeniyat
          </h2>
          <p className="font-bn text-sm sm:text-base text-purple-200 max-w-2xl mx-auto">
            অভিভাবকগণ প্রতিদিন ঘরে বসেই সন্তানের সবক, আম্মুখতা, নামাজ ও স্কুল উপস্থিতির লাইভ আপডেট দেখতে পারবেন।
          </p>
        </div>
      </section>

      {/* Daily Hifz & Deeniyat Sample Tracker */}
      <section id="hifz-feed" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#6D28D9]" /> Live Daily Hifz &amp; Sabaq Progress Feed
          </h3>
          <span className="text-xs font-semibold text-[#6D28D9] bg-[#F3E8FF] px-3 py-1 rounded-full">Synced with ERP</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hifzFeed.map((item) => (
            <div key={item.student} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-2">
              <p className="font-bold text-sm text-[#150A29]">{item.student}</p>
              <p className="text-xs text-slate-600"><strong>Today&apos;s Sabaq:</strong> {item.sabaq}</p>
              <p className="text-xs text-slate-600"><strong>Ammokhta:</strong> {item.ammokhta}</p>
              <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" /> {item.status}
              </div>
            </div>
          ))}
        </div>

        {/* Notices */}
        <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
          <h3 className="font-bold text-lg text-[#150A29] flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#6D28D9]" /> Recent Guardian Circulars
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notices.map((n) => (
              <div key={n.id} className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex justify-between items-center gap-3">
                <span className="text-sm font-semibold text-[#150A29]">{n.title}</span>
                <span className="text-xs text-[#6D28D9] shrink-0">{n.date || n.published_date || '2026-07-30'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Result & bKash */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ResultLookupWidget tenantId={config.tenant_id} title="Deeniyat & Term Result Lookup" />
        <BkashDonationWidget
          tenantId={config.tenant_id}
          mode="tuition"
          title="bKash Tuition & Hifz Fee Portal"
          titleBn="বিকাশে মাসিক বেতন ও ফি পরিশোধ"
        />
      </section>

      <EduAngonFooter
        institutionName={instName}
        institutionNameBn={instNameBn}
        address={config.address}
        hotline={config.hotline}
        email={config.email}
      />
    </div>
  );
}
