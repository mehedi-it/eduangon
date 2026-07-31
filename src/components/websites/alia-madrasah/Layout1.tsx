'use client';

import React from 'react';
import {
  BookOpen,
  ShieldCheck,
  PhoneCall,
  Grid,
  Megaphone,
  Zap,
  Link2,
  Download,
  Award,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
} from '../WebsiteShared';

export default function AliaMadrasahLayout1({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Darunnazat Siddiqia Kamil Madrasah';
  const instNameBn = config.institution_name_bn || 'দারুন্নাজাত সিদ্দিকিয়া কামিল মাদরাসা';

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Messages', href: '#messages' },
    { label: 'BMEB Services', href: '#services' },
    { label: 'Notices', href: '#notices' },
    { label: 'Results', href: '#results' },
  ];

  const serviceBoxes = [
    { title: 'Academic Departments', items: ['Ebtedayi (Class I–V)', 'Dakhil (Science & General)', 'Alim (HSC Equivalent)', 'Fazil & Kamil (IAU)'] },
    { title: 'BMEB & Board Info', items: ['EIIN Verification', 'Dakhil Registration', 'Alim Form Fill-Up', 'Scholarship Circulars'] },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      {/* Top Banner */}
      <header className="bg-gradient-to-r from-[#150A29] via-[#5300b7] to-[#6D28D9] text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-bn font-bold text-xl sm:text-2xl">{instNameBn}</h1>
              <p className="text-xs sm:text-sm text-purple-100">{instName}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-1.5 text-xs">
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full">EIIN: {config.eiin_code || '108421'}</span>
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full">BMEB Code: {config.board_code || '4120'}</span>
              </div>
            </div>
          </div>
          <div className="text-xs bg-white/15 px-4 py-2 rounded-xl border border-white/20 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#FF8C4B]" />
            <span>{config.hotline}</span>
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-40 bg-white border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]">
                {l.label}
              </a>
            ))}
          </div>
          <span className="lg:hidden font-bold text-sm text-[#6D28D9]">Official BMEB Portal</span>
          <div className="flex items-center gap-2">
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              Online Admission
            </a>
            <MobileMenuDrawer links={navLinks} />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-gradient-to-br from-[#6D28D9] to-[#150A29] rounded-2xl p-6 sm:p-10 text-white shadow-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> Bangladesh Madrasah Education Board (BMEB)
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-snug mb-3">
                Excellence in Islamic &amp; Modern Education
              </h2>
              <p className="text-sm text-purple-100 leading-relaxed">
                Harmonizing Quran, Hadith, and Fiqh with Science, ICT, and English under BMEB &amp; Islamic Arabic University (IAU) standards.
              </p>
            </div>

            <div id="messages" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <h3 className="font-bold text-lg text-[#6D28D9] border-b border-purple-100 pb-2 mb-3">
                  Principal&apos;s Message
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{config.head_message}</p>
                <p className="font-bold text-sm text-[#150A29]">{config.head_name}</p>
                <p className="text-xs text-slate-500">{config.head_title}</p>
              </div>
              <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <h3 className="font-bold text-lg text-[#6D28D9] border-b border-purple-100 pb-2 mb-3">
                  Chairman&apos;s Message
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Committed to fostering moral character (Akhlaq), Arabic fluency, and top national merit positions in Dakhil &amp; Alim exams.
                </p>
                <p className="font-bold text-sm text-[#150A29]">Maulana Md. Siddiqur Rahman</p>
                <p className="text-xs text-slate-500">Chairman, Governing Body</p>
              </div>
            </div>

            <div id="services" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-xl text-[#150A29] flex items-center gap-2">
                <Grid className="w-5 h-5 text-[#6D28D9]" /> Information &amp; Services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {serviceBoxes.map((b) => (
                  <div key={b.title} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
                    <h4 className="font-bold text-sm text-[#6D28D9] mb-2">{b.title}</h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {b.items.map((i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6D28D9]" /> {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div id="notices" className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm">
              <h3 className="font-bold text-lg text-[#150A29] flex items-center gap-2 pb-3 border-b border-purple-100 mb-4">
                <Megaphone className="w-5 h-5 text-[#6D28D9]" /> Notice Board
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

            <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm space-y-3">
              <h3 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#6D28D9]" /> Internal e-Services
              </h3>
              <a href="#admission" className="block p-3 rounded-xl bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold">
                Ebtedayi / Dakhil / Alim Admission
              </a>
              <a href="#results" className="block p-3 rounded-xl bg-[#F8F7FC] text-slate-700 text-xs font-bold">
                Dakhil &amp; Alim GPA Result
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm space-y-2">
              <h3 className="font-bold text-lg text-[#150A29] flex items-center gap-2">
                <Link2 className="w-5 h-5 text-[#6D28D9]" /> Govt &amp; Board Links
              </h3>
              <p className="text-xs text-slate-600">• Bangladesh Madrasah Education Board (bmeb.gov.bd)</p>
              <p className="text-xs text-slate-600">• Islamic Arabic University (iau.edu.bd)</p>
              <p className="text-xs text-slate-600">• Directorate of Madrasah Education (dme.gov.bd)</p>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OnlineAdmissionWidget tenantId={config.tenant_id} title="Ebtedayi, Dakhil & Alim Admission" classLabel="Class (Ebtedayi / Dakhil / Alim)" />
          <ResultLookupWidget tenantId={config.tenant_id} title="BMEB Board & Term Result Lookup" />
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
