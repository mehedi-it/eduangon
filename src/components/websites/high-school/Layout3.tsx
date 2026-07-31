'use client';

import React from 'react';
import {
  GraduationCap,
  Calendar,
  Download,
  CreditCard,
  ShieldCheck,
  UserPlus,
  FileText,
  Megaphone,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
  AdmitCardWidget,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function HighSchoolLayout3({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Agrani Model High School & College';
  const instNameBn = config.institution_name_bn || 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ';

  const navLinks = [
    { label: 'Portals', href: '#portals' },
    { label: 'Admission', href: '#admission' },
    { label: 'Results', href: '#results' },
    { label: 'Admit Card', href: '#admit-card' },
    { label: 'bKash Fee', href: '#payment' },
  ];

  const routines = [
    { cls: 'Class 6 (Morning & Day)', shift: 'NCTB 2026 Routine', file: 'Routine_Class6.pdf' },
    { cls: 'Class 7 & 8 (Science/General)', shift: 'NCTB 2026 Routine', file: 'Routine_Class7_8.pdf' },
    { cls: 'Class 9 & 10 (SSC Candidate)', shift: 'Science / Business / Humanities', file: 'Routine_SSC.pdf' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      {/* Header */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-base sm:text-lg text-[#150A29] leading-tight">
                {instName}
              </h1>
              <p className="font-bn text-xs text-[#6D28D9]">{instNameBn} — স্টুডেন্ট ও গার্ডিয়ান পোর্টাল</p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#payment"
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-semibold items-center gap-1.5"
            >
              <CreditCard className="w-4 h-4" /> Pay Fee
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Pay Fee" ctaHref="#payment" />
          </div>
        </div>
      </nav>

      {/* Self-Service Hub Header */}
      <section id="portals" className="bg-gradient-to-r from-[#5300b7] to-[#7C3AED] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-300" /> EIIN: {config.eiin_code} • Self-Service Hub
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl">
            Essential Student &amp; Guardian Portals
          </h2>
          <p className="font-bn text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            একই পোর্টাল থেকে অনলাইন ভর্তি, ক্লাস রুটিন, পরীক্ষার ফলাফল, প্রবেশপত্র এবং মাসিক বেতন পরিশোধ করুন।
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 max-w-4xl mx-auto">
            {[
              { icon: UserPlus, label: 'Class 6–9 Admission', href: '#admission' },
              { icon: FileText, label: 'Exam Result', href: '#results' },
              { icon: ShieldCheck, label: 'Admit Card', href: '#admit-card' },
              { icon: CreditCard, label: 'bKash Fee Pay', href: '#payment' },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-4 flex flex-col items-center gap-2 transition-colors"
                >
                  <IconComp className="w-6 h-6 text-[#FF8C4B]" />
                  <span className="text-xs font-bold">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* All 4 Interactive Widgets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} title="Class 6–9 Online Admission" />
        <ResultLookupWidget tenantId={config.tenant_id} />
        <AdmitCardWidget tenantId={config.tenant_id} />
        <BkashDonationWidget
          tenantId={config.tenant_id}
          mode="tuition"
          title="bKash Tuition & Exam Fee Portal"
          titleBn="বিকাশে স্কুল বেতন ও পরীক্ষার ফি পরিশোধ"
        />
      </section>

      {/* Class Routine Downloads + Notices */}
      <section className="bg-white border-t border-purple-100 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#6D28D9]" /> Class Routine Downloads
            </h3>
            <div className="space-y-3">
              {routines.map((r) => (
                <div key={r.cls} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-sm text-[#150A29]">{r.cls}</p>
                    <p className="text-xs text-slate-500">{r.shift}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3.5 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> PDF
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-[#6D28D9]" /> Latest School Announcements
            </h3>
            <div className="space-y-3">
              {notices.map((n) => (
                <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
                  <p className="font-semibold text-sm text-[#150A29]">{n.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{n.date || n.published_date || '2026-07-30'}</p>
                </div>
              ))}
            </div>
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
