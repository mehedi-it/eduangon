'use client';

import React from 'react';
import {
  BookOpen,
  Megaphone,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Download,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function QawmiMadrasahLayout1({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana';
  const instNameBn = config.institution_name_bn || 'জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা';

  const navLinks = [
    { label: 'প্রচ্ছদ', href: '#' },
    { label: 'বিভাগসমূহ', href: '#departments' },
    { label: 'নোটিশ বোর্ড', href: '#notices' },
    { label: 'ভর্তি আবেদন', href: '#admission' },
    { label: 'লিল্লাহ ফান্ড', href: '#payment' },
  ];

  const departments = [
    { name: 'নূরানী ও নাযেরা বিভাগ', desc: 'বিশুদ্ধ তাজবীদসহ কুরআন শিক্ষা ও প্রাথমিক দ্বীনিয়াত (৫–৯ বছর)' },
    { name: 'হিফজুল কুরআন বিভাগ', desc: 'সাপ্তাহিক সবক, সবক পাড়া ও আম্মুখতা ট্র্যাকিংসহ পূর্ণাঙ্গ হিফজ' },
    { name: 'কিতাব বিভাগ (দারসে নেযামী)', desc: 'তাইসীর, মীযান, নাহবেমীর থেকে শরহে বেকায়া, জালালাইন ও দাওরায়ে হাদীস' },
    { name: 'ইফতা ও তাফসীর বিভাগ', desc: 'উচ্চতর ফিকহ গবেষণা ও ফতোয়া প্রশিক্ষণ (তাখাসসুস ফিল ফিকহ)' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      {/* Banner */}
      <header className="bg-gradient-to-r from-[#150A29] via-[#5300b7] to-[#6D28D9] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-sm text-[#FF8C4B] font-semibold">جامعة إسلامية دار العلوم</p>
              <h1 className="font-bn font-bold text-xl sm:text-2xl">{instNameBn}</h1>
              <p className="text-xs text-purple-100">{instName} • {config.board_code || 'Befaq Code: 4120'}</p>
            </div>
          </div>
          <div className="text-xs bg-white/15 px-4 py-2 rounded-xl border border-white/20 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#FF8C4B]" />
            <span>হটলাইন: <strong>{config.hotline}</strong></span>
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-40 bg-white border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="px-4 py-2 rounded-xl text-sm font-semibold font-bn text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]">
                {l.label}
              </a>
            ))}
          </div>
          <span className="lg:hidden font-bn font-bold text-sm text-[#6D28D9]">দারসে নেযামী ও বেফাক পোর্টাল</span>
          <div className="flex items-center gap-2">
            <a href="#payment" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold font-bn items-center gap-1.5">
              <HeartHandshake className="w-4 h-4" /> লিল্লাহ ও যাকাত
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="লিল্লাহ ও যাকাত" ctaHref="#payment" />
          </div>
        </div>
      </nav>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-gradient-to-br from-[#6D28D9] to-[#150A29] rounded-2xl p-6 sm:p-10 text-white shadow-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
                <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> শিক্ষাবর্ষ ১৪৪৮ হিজরি / ২০২৬-২৭
              </span>
              <h2 className="font-bn font-bold text-2xl sm:text-3xl leading-snug mb-3">
                আধুনিক সুযোগ-সুবিধা সম্বলিত ঐতিহ্যবাহী দ্বীনি বিদ্যাপীঠ
              </h2>
              <p className="font-bn text-sm text-purple-100 leading-relaxed">
                &ldquo;ইলমে দ্বীনের আলো ছড়িয়ে দিতে আমাদের নিরলস প্রচেষ্টা অব্যাহত রয়েছে।&rdquo; — {config.head_name} ({config.head_title})
              </p>
            </div>

            {/* Departments */}
            <div id="departments" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
              <h3 className="font-bn font-bold text-xl text-[#150A29] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6D28D9]" /> একাডেমিক বিভাগসমূহ (Departments)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {departments.map((d) => (
                  <div key={d.name} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
                    <h4 className="font-bn font-bold text-base text-[#6D28D9] mb-1">{d.name}</h4>
                    <p className="font-bn text-xs text-slate-600 leading-relaxed">{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div id="notices" className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm">
              <h3 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2 pb-3 border-b border-purple-100 mb-4">
                <Megaphone className="w-5 h-5 text-[#6D28D9]" /> নোটিশ বোর্ড (Notice Board)
              </h3>
              <div className="space-y-3">
                {notices.map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100">
                    <p className="text-xs font-semibold text-[#150A29]">{n.title}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[11px] text-slate-500">{n.date || n.published_date || '2026-07-30'}</span>
                      <button type="button" onClick={() => window.print()} className="text-[11px] font-semibold text-[#6D28D9] flex items-center gap-1">
                        <Download className="w-3 h-3" /> PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-700 to-teal-900 text-white rounded-2xl p-5 shadow-md space-y-3">
              <h3 className="font-bn font-bold text-lg flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-emerald-300" /> লিল্লাহ বোর্ডিং ও এতিম ফান্ড
              </h3>
              <p className="font-bn text-xs text-emerald-100 leading-relaxed">
                মাদরাসার এতিম ও অসহায় তালেবুল ইলমদের তিন বেলা খানা ও আবাসিক ব্যয়ের জন্য আপনার যাকাত, ফিতরা ও সদকা দান করুন।
              </p>
              <a href="#payment" className="block w-full py-2.5 rounded-xl bg-white text-emerald-900 text-center text-xs font-bold">
                Donate via bKash / Nagad
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OnlineAdmissionWidget
            tenantId={config.tenant_id}
            title="Talaba Online Admission (Hifz / Kitab)"
            titleBn="তালাবা অনলাইন ভর্তি ফরম (হিফজ ও কিতাব)"
            classLabel="Marhala / Jamat"
          />
          <BkashDonationWidget tenantId={config.tenant_id} mode="lillah" />
        </div>
      </main>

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
