'use client';

import React from 'react';
import {
  GraduationCap,
  Award,
  Trophy,
  Sparkles,
  Calendar,
  ArrowRight,
  Microscope,
  Laptop,
  BookOpen,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function HighSchoolLayout2({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Agrani Model High School & College';
  const instNameBn = config.institution_name_bn || 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ';

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'SSC Toppers', href: '#toppers' },
    { label: 'Campus Labs', href: '#labs' },
    { label: 'Results', href: '#results' },
    { label: 'Admit Card', href: '#admit-card' },
  ];

  const toppers = [
    { name: 'Tasnim Tabassum', stream: 'Science', gpa: 'GPA 5.00', marks: '1245/1300', rank: '1st' },
    { name: 'Rakibul Hasan', stream: 'Science', gpa: 'GPA 5.00', marks: '1238/1300', rank: '2nd' },
    { name: 'Sumaiya Akter', stream: 'Business', gpa: 'GPA 5.00', marks: '1210/1300', rank: '3rd' },
    { name: 'Tanvir Ahmed', stream: 'Humanities', gpa: 'GPA 5.00', marks: '1198/1300', rank: '4th' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#150A29] overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#6D28D9] to-[#7C3AED] text-white flex items-center justify-center shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-base sm:text-lg text-[#150A29] block leading-tight">
                {instName}
              </span>
              <span className="text-xs text-[#6D28D9] font-bn">{instNameBn} • EIIN: {config.eiin_code}</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-[#6D28D9] hover:bg-[#F3E8FF]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#results"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold"
            >
              Check SSC Result
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Check Result" ctaHref="#results" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> 99.4% SSC Pass Rate • 184 GPA 5.00
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Building Future Leaders Through Quality NCTB Education
            </h1>
            <p className="font-bn text-lg text-purple-200">{instNameBn} — আধুনিক বিজ্ঞান ল্যাব ও ডিজিটাল ক্যাম্পাস</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#toppers" className="px-6 py-3 rounded-xl bg-[#FF8C4B] hover:bg-orange-500 text-white font-semibold text-sm inline-flex items-center gap-2">
                View SSC Merit Wall <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#results" className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20">
                Live Result Lookup
              </a>
            </div>
          </div>

          <div id="labs" className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {[
              { icon: Microscope, title: 'Physics, Chemistry & Bio Labs', sub: 'Board-standard practical equipment' },
              { icon: Laptop, title: 'Sheikh Russel Digital ICT Lab', sub: '45 Workstations • High-Speed Fiber' },
              { icon: BookOpen, title: 'Central Academic Library', sub: '12,500+ NCTB & Reference Books' },
            ].map((lab) => {
              const IconComp = lab.icon;
              return (
                <div key={lab.title} className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#FF8C4B]/20 text-[#FF8C4B] flex items-center justify-center shrink-0">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm">{lab.title}</h3>
                    <p className="text-xs text-purple-200">{lab.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SSC Board Exam Toppers */}
      <section id="toppers" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold mb-2">
            <Trophy className="w-3.5 h-3.5" /> Hall of Excellence
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
            SSC Board Exam Toppers &amp; Merit Wall
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {toppers.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm text-center hover:shadow-md transition-all">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center mb-4">
                <Award className="w-7 h-7" />
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-2">
                {t.gpa} • {t.rank}
              </span>
              <h3 className="font-bold text-base text-[#150A29]">{t.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{t.stream} • Marks: {t.marks}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Notices + Interactive Portal */}
      <section className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
            <h2 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-[#6D28D9]" /> Upcoming Exam Notices
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notices.map((n) => (
                <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-[#150A29]">{n.title}</p>
                    <p className="text-xs text-slate-500 mt-1">{n.date || n.published_date || '2026-07-30'}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#6D28D9] text-white text-xs font-bold shrink-0">
                    {n.tag || 'Notice'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResultLookupWidget tenantId={config.tenant_id} />
            <AdmitCardWidget tenantId={config.tenant_id} />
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
