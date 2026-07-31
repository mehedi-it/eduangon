'use client';

import React from 'react';
import {
  Landmark,
  ShieldCheck,
  PhoneCall,
  BookOpen,
  Megaphone,
  Award,
  Users,
  FileText,
  Download,
  Building2,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
} from '../WebsiteShared';

export default function CollegeLayout1({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Govt. Model Degree & HSC College';
  const instNameBn = config.institution_name_bn || 'সরকারি কলেজ ও ডিগ্রি বিশ্ববিদ্যালয়';

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Faculties', href: '#faculties' },
    { label: 'Notices', href: '#notices' },
    { label: 'XI / NU Admission', href: '#admission' },
    { label: 'Results', href: '#results' },
  ];

  const departments = [
    { title: 'Higher Secondary (XI–XII)', items: ['Science (Physics, Chem, Bio, Math)', 'Humanities & Social Science', 'Business Studies & Accounting'] },
    { title: 'Honours & Degree (NU)', items: ['B.Sc (Honours) in Physics & Math', 'B.B.A (Honours) in Accounting', 'B.A / B.S.S (Pass & Honours)'] },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      {/* Official Header */}
      <header className="bg-gradient-to-r from-[#150A29] via-[#5300b7] to-[#6D28D9] text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
              <Landmark className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="font-bn font-bold text-xl sm:text-2xl">{instNameBn}</h1>
              <p className="text-xs sm:text-sm text-purple-100">{instName}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-1.5 text-xs">
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full">EIIN: {config.eiin_code || '108421'}</span>
                <span className="bg-white/20 px-2.5 py-0.5 rounded-full">NU Code: 6402</span>
              </div>
            </div>
          </div>
          <div className="text-xs bg-white/15 px-4 py-2 rounded-xl border border-white/20 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#FF8C4B]" />
            <span>{config.hotline}</span>
          </div>
        </div>
      </header>

      {/* Nav */}
      <nav className="sticky top-0 z-40 bg-white border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]">
                {l.label}
              </a>
            ))}
          </div>
          <span className="lg:hidden font-bold text-sm text-[#6D28D9]">Official HSC &amp; NU Portal</span>
          <div className="flex items-center gap-2">
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              XI / NU Admission
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="XI / NU Admission" />
          </div>
        </div>
      </nav>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-gradient-to-br from-[#6D28D9] to-[#150A29] rounded-2xl p-6 sm:p-10 text-white shadow-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-300" /> HSC Board &amp; National University Affiliated
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-snug mb-3">
                Empowering Future Generations Through Quality Higher Education
              </h2>
              <p className="text-sm text-purple-100 leading-relaxed">
                Dedicated to academic rigor across HSC Science, Humanities, Business Studies, and National University Honours &amp; Degree programs.
              </p>
            </div>

            {/* Principal & Vice Principal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                  Vice Principal&apos;s Message
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Our faculty ensures structured attendance monitoring, monthly in-course exams, and full digital student support.
                </p>
                <p className="font-bold text-sm text-[#150A29]">Prof. Dr. Nazmul Huda</p>
                <p className="text-xs text-slate-500">Vice Principal</p>
              </div>
            </div>

            {/* Academic Faculties & Departments */}
            <div id="faculties" className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-xl text-[#150A29] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#6D28D9]" /> Academic Faculties &amp; Departments
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {departments.map((dept) => (
                  <div key={dept.title} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
                    <h4 className="font-bold text-sm text-[#6D28D9] mb-2">{dept.title}</h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {dept.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" /> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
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

            <div className="bg-white rounded-2xl border border-purple-100 p-5 shadow-sm">
              <h3 className="font-bold text-lg text-[#150A29] pb-3 border-b border-purple-100 mb-4">At a Glance</h3>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-[#F3E8FF]">
                  <p className="text-xl font-black text-[#6D28D9]">3,800+</p>
                  <p className="text-[11px] text-slate-600">Students</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3E8FF]">
                  <p className="text-xl font-black text-[#6D28D9]">14</p>
                  <p className="text-[11px] text-slate-600">Departments</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3E8FF]">
                  <p className="text-xl font-black text-[#6D28D9]">98.6%</p>
                  <p className="text-[11px] text-slate-600">HSC Pass Rate</p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3E8FF]">
                  <p className="text-xl font-black text-[#6D28D9]">85</p>
                  <p className="text-[11px] text-slate-600">BCS / Faculty</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OnlineAdmissionWidget tenantId={config.tenant_id} title="XI Class & NU Online Admission" classLabel="Program (HSC / Honours)" />
          <ResultLookupWidget tenantId={config.tenant_id} title="HSC / Honours Result Lookup" />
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
