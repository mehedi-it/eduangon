'use client';

import React from 'react';
import {
  BookOpen,
  Award,
  Clock,
  Download,
  ShieldCheck,
  DoorOpen,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function QawmiMadrasahLayout3({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana';
  const instNameBn = config.institution_name_bn || 'জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা';

  const navLinks = [
    { label: 'Highlights', href: '#highlights' },
    { label: 'Hifz Honor Roll', href: '#hifz' },
    { label: 'Kitab List', href: '#kitab' },
    { label: 'Befaq Result', href: '#results' },
    { label: 'Gate Pass', href: '#gatepass' },
  ];

  const hafezList = [
    { name: 'Hafez Muhammad Abdullah', batch: '১৪৪৭ হিজরি', honor: 'মুমতাজ (96%) • ৩০ পারা' },
    { name: 'Hafez Tariqul Islam', batch: '১৪৪৭ হিজরি', honor: 'মুমতাজ (94%) • ৩০ পারা' },
    { name: 'Hafez Abu Bakr Siddique', batch: '১৪৪৭ হিজরি', honor: 'জায়্যিদ জিদ্দান • ৩০ পারা' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bn font-bold text-base sm:text-lg text-[#150A29] leading-tight">{instNameBn}</h1>
              <p className="text-xs text-[#6D28D9]">{config.board_code || 'Befaq Code: 4120'} • Hifz &amp; Kitab Portal</p>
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
            <a href="#results" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              Befaq Result
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Befaq Result" ctaHref="#results" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="highlights" className="bg-gradient-to-r from-[#150A29] via-[#5300b7] to-[#6D28D9] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-300" /> Befaqul Madarisil Arabia Bangladesh
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl">
            Befaq &amp; Hifz Milestone Portal
          </h2>
          <p className="font-bn text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            বেফাক কেন্দ্রীয় পরীক্ষার ফলাফল, নবীন হাফেজ সংবর্ধনা, কিতাব তালিকা ও অভিভাবক সাক্ষাতের সময়সূচি।
          </p>
        </div>
      </section>

      {/* Hifz Honor Roll */}
      <section id="hifz" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-bn font-bold text-2xl text-center text-[#150A29] mb-8">
          Hifz Honor Roll (নবীন হাফেজ সংবর্ধনা)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {hafezList.map((h) => (
            <div key={h.name} className="bg-white rounded-2xl border border-purple-100 p-6 text-center shadow-sm">
              <Award className="w-9 h-9 text-[#6D28D9] mx-auto mb-3" />
              <h3 className="font-bold text-base text-[#150A29]">{h.name}</h3>
              <p className="font-bn text-xs text-slate-500 mt-1">ব্যাচ: {h.batch}</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] font-bn text-xs font-bold">
                {h.honor}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Kitab List & Guardian Visit Hours */}
      <section id="kitab" className="py-12 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#6D28D9]" /> Kitab List &amp; Annual Routine
            </h3>
            <p className="text-sm text-slate-600">
              Download official Befaq syllabus, Marhala Kitab list (Meezan to Dawra-e-Hadith), and daily Dars routine.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" /> Download Kitab Syllabus PDF
            </button>
          </div>

          <div id="gatepass" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-3">
            <h3 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
              <DoorOpen className="w-5 h-5 text-[#6D28D9]" /> Guardian Visit Hours &amp; Gate-Pass
            </h3>
            <p className="text-sm text-slate-600 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#6D28D9] shrink-0" />
              Every Thursday: 2:00 PM – 5:30 PM | Friday: 9:00 AM – 12:30 PM
            </p>
            <p className="font-bn text-xs text-[#6D28D9]">
              আবাসিক শিক্ষার্থীদের সাথে সাক্ষাত ও ছুটির গেট-পাস অফিস থেকে অনুমোদন নিতে হবে।
            </p>
          </div>
        </div>
      </section>

      {/* Befaq Result & Admit Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ResultLookupWidget tenantId={config.tenant_id} title="Befaq & Internal Exam Result" titleBn="বেফাক ও মাদরাসা পরীক্ষার ফলাফল" />
        <AdmitCardWidget tenantId={config.tenant_id} />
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
