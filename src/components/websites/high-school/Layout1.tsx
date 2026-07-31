'use client';

import React from 'react';
import {
  GraduationCap,
  Megaphone,
  ShieldCheck,
  PhoneCall,
  Grid,
  Zap,
  Users,
  BookOpen,
  FileText,
  Download,
  Award,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  OnlineAdmissionWidget,
} from '../WebsiteShared';

export default function HighSchoolLayout1({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Agrani Model High School & College';
  const instNameBn = config.institution_name_bn || 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ';

  const navLinks = [
    { label: 'প্রচ্ছদ (Home)', href: '#' },
    { label: 'আমাদের সম্পর্কে', href: '#messages' },
    { label: 'নোটিশ বোর্ড', href: '#notices' },
    { label: 'ফলাফল', href: '#results' },
    { label: 'ভর্তি আবেদন', href: '#admission' },
  ];

  const infoBoxes = [
    { title: 'আমাদের সম্পর্কে', items: ['প্রতিষ্ঠানের ইতিহাস', 'লক্ষ্য ও উদ্দেশ্য', 'পরিচালনা পর্ষদ', 'মাস্টার রোল'] },
    { title: 'একাডেমিক তথ্য', items: ['ক্লাস রুটিন (৬ষ্ঠ–১০ম)', 'সিলেবাস ও বুকলিস্ট', 'পরীক্ষার সময়সূচি', 'একাডেমিক ক্যালেন্ডার'] },
    { title: 'শিক্ষার্থীর তথ্য', items: ['ভর্তি বিজ্ঞপ্তি ২০২৬', 'মেধা তালিকা ও ফলাফল', 'ইউনিফর্ম ও আচরণবিধি', 'উপবৃত্তি তথ্য'] },
    { title: 'ফলাফল ও সনদ', items: ['এসএসসি বোর্ড ফলাফল', 'অভ্যন্তরীণ ফলাফল', 'প্রশংসাপত্র (TC)', 'ডিজিটাল মার্কশিট'] },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      {/* Govt / Board Style Top Banner */}
      <header className="bg-gradient-to-r from-[#5300b7] via-[#6D28D9] to-[#7C3AED] text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-bn font-bold text-xl sm:text-2xl leading-tight">{instNameBn}</h1>
              <p className="text-xs sm:text-sm text-purple-100">{instName}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-1.5 text-xs">
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full font-semibold">EIIN: {config.eiin_code || '108421'}</span>
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full font-semibold">{config.board_code || 'Dhaka Board'}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs bg-white/15 px-4 py-2 rounded-xl border border-white/20">
            <PhoneCall className="w-4 h-4 text-[#FF8C4B]" />
            <span>হটলাইন: <strong>{config.hotline}</strong></span>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-2 rounded-xl text-sm font-semibold font-bn text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]"
              >
                {l.label}
              </a>
            ))}
          </div>
          <span className="lg:hidden font-bn font-bold text-sm text-[#6D28D9]">এনসিটিবি অফিশিয়াল পোর্টাল</span>
          <div className="flex items-center gap-2">
            <a
              href="#admission"
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold font-bn"
            >
              অনলাইন ভর্তি ২০২৬
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="অনলাইন ভর্তি" />
          </div>
        </div>
      </nav>

      {/* Scrolling Notice Ticker */}
      <div className="bg-[#150A29] text-white py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-3 overflow-hidden">
          <span className="bg-[#FF8C4B] text-white text-[11px] font-bold px-2.5 py-0.5 rounded shrink-0 uppercase">
            Latest
          </span>
          <p className="text-xs sm:text-sm font-bn truncate text-purple-100">
            {notices[0]?.title || 'SSC 2026 Model Test Routine & Online Admission Circular Published'}
          </p>
        </div>
      </div>

      {/* Main Content + Sidebar Grid (Govt Portal Standard) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-8">
            {/* Hero Welcome */}
            <div className="bg-gradient-to-br from-[#6D28D9] to-[#150A29] rounded-2xl p-6 sm:p-10 text-white shadow-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> NCTB &amp; BANBEIS Verified Portal
              </span>
              <h2 className="font-bn font-bold text-2xl sm:text-3xl leading-snug mb-3">
                ভবিষ্যতের নেতৃত্ব গড়ার বিশ্বমানের শিক্ষা প্রতিষ্ঠান
              </h2>
              <p className="text-sm text-purple-100 max-w-2xl leading-relaxed">
                Providing structured secondary education from Class VI to Class X (Science, Humanities &amp; Business Studies) under the National Curriculum and Textbook Board (NCTB).
              </p>
            </div>

            {/* Principal & Chairman Messages */}
            <div id="messages" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <h3 className="font-bn font-bold text-lg text-[#6D28D9] border-b border-purple-100 pb-2 mb-3">
                  প্রধান শিক্ষকের বাণী
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{config.head_message}</p>
                <p className="font-bold text-sm text-[#150A29]">{config.head_name}</p>
                <p className="text-xs text-slate-500">{config.head_title}</p>
              </div>
              <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <h3 className="font-bn font-bold text-lg text-[#6D28D9] border-b border-purple-100 pb-2 mb-3">
                  সভাপতির বাণী
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Our Governing Body is dedicated to digital transparency, multimedia classrooms, and 100% SSC board excellence.
                </p>
                <p className="font-bold text-sm text-[#150A29]">Alhaj Md. Anwar Hossain</p>
                <p className="text-xs text-slate-500">Chairman, Governing Body</p>
              </div>
            </div>

            {/* 4-Box Directory Grid */}
            <div className="space-y-4">
              <h3 className="font-bn font-bold text-xl text-[#150A29] flex items-center gap-2">
                <Grid className="w-5 h-5 text-[#6D28D9]" /> তথ্য ও সেবাসমূহ
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {infoBoxes.map((box) => (
                  <div key={box.title} className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm">
                    <h4 className="font-bn font-bold text-base text-[#6D28D9] mb-3 flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> {box.title}
                    </h4>
                    <ul className="space-y-2 text-sm font-bn text-slate-700">
                      {box.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 hover:text-[#6D28D9]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Notice Board + E-Services + Hotline */}
          <aside className="lg:col-span-4 space-y-6">
            <div id="notices" className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm">
              <h3 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2 pb-3 border-b border-purple-100 mb-4">
                <Megaphone className="w-5 h-5 text-[#6D28D9]" /> নোটিশ বোর্ড
              </h3>
              <div className="space-y-3">
                {notices.map((n) => (
                  <div key={n.id} className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100">
                    <p className="text-xs font-semibold text-[#150A29]">{n.title}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[11px] text-slate-500">{n.date || n.published_date || '2026-07-30'}</span>
                      <button type="button" onClick={() => window.print()} className="text-[11px] font-semibold text-[#6D28D9] flex items-center gap-1">
                        <Download className="w-3 h-3" /> PDF
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm">
              <h3 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2 pb-3 border-b border-purple-100 mb-4">
                <Zap className="w-5 h-5 text-[#6D28D9]" /> ই-সেবাসমূহ
              </h3>
              <div className="space-y-2.5 text-sm font-bn">
                <a href="#admission" className="flex items-center justify-between p-3 rounded-xl bg-[#F3E8FF] text-[#6D28D9] font-semibold">
                  <span>অনলাইন ভর্তি আবেদন</span>
                  <Users className="w-4 h-4" />
                </a>
                <a href="#results" className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7FC] text-slate-700 hover:bg-[#F3E8FF] font-semibold">
                  <span>ফলাফল ও মার্কশিট</span>
                  <Award className="w-4 h-4" />
                </a>
                <a href="#admit-card" className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7FC] text-slate-700 hover:bg-[#F3E8FF] font-semibold">
                  <span>প্রবেশপত্র ডাউনলোড</span>
                  <FileText className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#6D28D9] to-[#5300b7] text-white rounded-2xl p-5 shadow-md">
              <h3 className="font-bn font-bold text-lg flex items-center gap-2 mb-2">
                <PhoneCall className="w-5 h-5 text-[#FF8C4B]" /> জরুরি হটলাইন
              </h3>
              <p className="text-xs text-purple-100 mb-3">Admission, TC &amp; BANBEIS Support Desk</p>
              <p className="font-mono font-bold text-lg">{config.hotline}</p>
            </div>
          </aside>
        </div>

        {/* Interactive D1 Portals */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OnlineAdmissionWidget tenantId={config.tenant_id} classLabel="Target Class (VI–X)" />
          <ResultLookupWidget tenantId={config.tenant_id} title="NCTB Exam & GPA 5.00 Result" />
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
