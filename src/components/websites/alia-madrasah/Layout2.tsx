'use client';

import React from 'react';
import {
  BookOpen,
  Trophy,
  Award,
  Sparkles,
  Megaphone,
  Laptop,
  ShieldCheck,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function AliaMadrasahLayout2({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Darunnazat Siddiqia Kamil Madrasah';
  const instNameBn = config.institution_name_bn || 'দারুন্নাজাত সিদ্দিকিয়া কামিল মাদরাসা';

  const navLinks = [
    { label: 'Overview', href: '#' },
    { label: 'Board Toppers', href: '#toppers' },
    { label: 'Circulars', href: '#notices' },
    { label: 'Results', href: '#results' },
    { label: 'Admit Card', href: '#admit-card' },
  ];

  const toppers = [
    { name: 'Abdullah Al Mamun', exam: 'Dakhil Science • GPA 5.00', merit: 'Board Merit 2nd' },
    { name: 'Fatema Tuz Zohra', exam: 'Alim General • GPA 5.00', merit: 'Board Merit 6th' },
    { name: 'Nazmul Hossain', exam: 'Dakhil General • GPA 5.00', merit: 'Golden A+' },
    { name: 'Aisha Siddika', exam: 'Alim Science • GPA 5.00', merit: 'DMC / DU Merit' },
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
              <span className="font-display font-bold text-base sm:text-lg text-[#150A29] block leading-tight">{instName}</span>
              <span className="font-bn text-xs text-[#6D28D9]">{instNameBn}</span>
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
              Dakhil/Alim Result
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Check Result" ctaHref="#results" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> BMEB Top Ranked Institution • EIIN: {config.eiin_code}
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-4xl mx-auto leading-tight">
            Blending Authentic <span className="text-[#FF8C4B]">Islamic Sciences</span> with Modern NCTB &amp; ICT Excellence
          </h1>
          <p className="font-bn text-base sm:text-lg text-purple-200 max-w-2xl mx-auto">
            {instNameBn} — দাখিল ও আলিম বোর্ড পরীক্ষায় ধারাবাহিক সাফল্যের অনন্য দৃষ্টান্ত
          </p>
        </div>
      </section>

      {/* Dakhil & Alim Toppers */}
      <section id="toppers" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold mb-2">
            <Trophy className="w-3.5 h-3.5" /> Board Merit Wall
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
            Dakhil &amp; Alim Board Exam Toppers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {toppers.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl border border-purple-100 p-6 text-center shadow-sm">
              <Award className="w-9 h-9 text-[#6D28D9] mx-auto mb-3" />
              <h3 className="font-bold text-base text-[#150A29]">{t.name}</h3>
              <p className="text-xs text-slate-600 mt-1">{t.exam}</p>
              <span className="inline-block mt-3 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                {t.merit}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Notices & Portals */}
      <section id="notices" className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
            <h2 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2 mb-4">
              <Megaphone className="w-5 h-5 text-[#6D28D9]" /> Notices &amp; Circulars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notices.map((n) => (
                <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-[#150A29]">{n.title}</p>
                    <p className="text-xs text-slate-500 mt-1">{n.date || n.published_date || '2026-07-30'}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#6D28D9] text-white text-xs font-bold shrink-0">{n.tag || 'BMEB'}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ResultLookupWidget tenantId={config.tenant_id} title="Dakhil & Alim Result Portal" />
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
