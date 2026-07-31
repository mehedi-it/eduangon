'use client';

import React from 'react';
import {
  ScanLine,
  Calendar,
  BookOpen,
  Building2,
  Trophy,
  CheckCircle2,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function CoachingLayout2({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Apex Medical & University Admission Coaching';
  const instNameBn = config.institution_name_bn || 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং';

  const navLinks = [
    { label: 'OMR Terminal', href: '#results' },
    { label: 'Model Test Routine', href: '#routine' },
    { label: 'Lecture Sheets', href: '#sheets' },
    { label: 'Branch Seats', href: '#branches' },
    { label: 'Admit Card', href: '#admit-card' },
  ];

  const routines = [
    { test: 'Medical Weekly OMR #15', date: 'Friday, 10:00 AM', syllabus: 'Biology 2nd Paper (Ch 4–6) + GK' },
    { test: 'Engineering Written + MCQ #11', date: 'Saturday, 03:00 PM', syllabus: 'Physics Vector + Calculus' },
    { test: 'DU Ka-Unit Central Model Test', date: 'Monday, 04:00 PM', syllabus: 'Full Subject 100 Marks' },
  ];

  const branches = [
    { name: 'Farmgate Central', seats: '24 Seats Left', status: 'Open' },
    { name: 'Motijheel / Shantinagar', seats: '12 Seats Left', status: 'Filling Fast' },
    { name: 'Uttara Sector-7', seats: '35 Seats Left', status: 'Open' },
    { name: 'Mirpur-10', seats: '18 Seats Left', status: 'Open' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <ScanLine className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-base sm:text-lg text-[#150A29] block leading-tight">{instName}</span>
              <span className="font-bn text-xs text-[#6D28D9]">{instNameBn} — ওএমআর ও মেরিট পোর্টাল</span>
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
              OMR Lookup
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="OMR Lookup" ctaHref="#results" />
          </div>
        </div>
      </nav>

      {/* Hero Terminal Header */}
      <section className="bg-gradient-to-r from-[#150A29] via-[#5300b7] to-[#6D28D9] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <Trophy className="w-4 h-4 text-[#FF8C4B]" /> Negative Marking Engine (-0.25 / -0.50)
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl">
            Live OMR Exam Result &amp; Central Merit Checker
          </h1>
          <p className="font-bn text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            সারাদেশের সকল শাখার সমন্বিত কেন্দ্রীয় মেধাতালিকা, সঠিক/ভুল উত্তর বিশ্লেষণ ও প্রবেশপত্র।
          </p>
        </div>
      </section>

      {/* OMR Result & Admit Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ResultLookupWidget
          tenantId={config.tenant_id}
          title="Result Lookup Terminal"
          titleBn="রোল নম্বর দিয়ে ওএমআর ও মেরিট দেখুন"
        />
        <AdmitCardWidget tenantId={config.tenant_id} />
      </section>

      {/* Routine, Publications, Branch Seat Status */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div id="routine" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#6D28D9]" /> Model Test Routine
          </h2>
          <div className="space-y-3">
            {routines.map((r) => (
              <div key={r.test} className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100">
                <p className="font-bold text-sm text-[#150A29]">{r.test}</p>
                <p className="text-xs text-[#6D28D9] font-semibold mt-0.5">{r.date}</p>
                <p className="text-xs text-slate-600 mt-1">{r.syllabus}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="sheets" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#6D28D9]" /> Publications &amp; Sheets
          </h2>
          <div className="space-y-3 text-sm">
            {[
              'Medical Biology Master Digest 2026',
              'BUET Written Physics & Math Q-Bank',
              'DU Ka-Unit Rapid Revision Sheet #01–12',
              'English & GK Daily Capsule',
            ].map((book) => (
              <div key={book} className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium text-slate-700">{book}</span>
              </div>
            ))}
          </div>
        </div>

        <div id="branches" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#6D28D9]" /> Branch Seat Status
          </h2>
          <div className="space-y-3">
            {branches.map((b) => (
              <div key={b.name} className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-[#150A29]">{b.name}</p>
                  <p className="text-xs text-slate-500">{b.seats}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold">{b.status}</span>
              </div>
            ))}
          </div>
        </div>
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
