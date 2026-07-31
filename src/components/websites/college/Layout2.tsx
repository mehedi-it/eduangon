'use client';

import React from 'react';
import {
  Landmark,
  Cpu,
  Library,
  Microscope,
  Users,
  Trophy,
  Award,
  Calendar,
  Sparkles,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  ResultLookupWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function CollegeLayout2({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Govt. Model Degree & HSC College';
  const instNameBn = config.institution_name_bn || 'সরকারি কলেজ ও ডিগ্রি বিশ্ববিদ্যালয়';

  const navLinks = [
    { label: 'Facilities', href: '#facilities' },
    { label: 'HSC & NU Achievers', href: '#achievers' },
    { label: 'Seminars', href: '#events' },
    { label: 'Results', href: '#results' },
    { label: 'Admit Card', href: '#admit-card' },
  ];

  const facilities = [
    { icon: Cpu, title: 'Digital ICT & Robotics Lab', desc: 'High-performance coding workstations & IoT prototyping kits.' },
    { icon: Library, title: 'Rich Central Library', desc: '25,000+ textbooks, NU journals, and quiet study zones.' },
    { icon: Microscope, title: 'Science Research Labs', desc: 'Dedicated Physics, Chemistry, Botany & Zoology laboratories.' },
    { icon: Users, title: 'Clubs & Societies', desc: 'Debate Club, Science Olympiad, BNCC & Rover Scout units.' },
  ];

  const achievers = [
    { name: 'Sumaiya Akter', info: 'HSC Science • GPA 5.00', merit: 'Board Merit 5th' },
    { name: 'Tanvir Ahmed', info: 'HSC Science • GPA 5.00', merit: 'BUET / DMC Merit' },
    { name: 'Nusrat Jahan', info: 'BBA Honours • CGPA 3.94', merit: 'NU Top 1%' },
    { name: 'Rakibul Hasan', info: 'HSC Business • GPA 5.00', merit: 'DU C-Unit 12th' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <Landmark className="w-6 h-6" />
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
              Check Results
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Check Results" ctaHref="#results" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> Modern Campus &amp; Honours Showcase
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl max-w-4xl mx-auto leading-tight">
            Empowering Higher Education with Research, ICT &amp; Discipline
          </h1>
          <p className="font-bn text-base sm:text-lg text-purple-200 max-w-2xl mx-auto">
            {instNameBn} — এইচএসসি ও জাতীয় বিশ্ববিদ্যালয়ের আধুনিক ডিজিটাল ক্যাম্পাস
          </p>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-center text-[#150A29] mb-10">
          World-Class Campus Facilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((f) => {
            const IconComp = f.icon;
            return (
              <div key={f.title} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-[#150A29] mb-1.5">{f.title}</h3>
                <p className="text-sm text-slate-600">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievers */}
      <section id="achievers" className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#6D28D9] text-xs font-bold mb-2">
              <Trophy className="w-3.5 h-3.5" /> Board &amp; University Toppers
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
              HSC &amp; Honours Board Merit Achievers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievers.map((a) => (
              <div key={a.name} className="bg-white rounded-2xl border border-purple-100 p-6 text-center shadow-sm">
                <Award className="w-9 h-9 text-[#6D28D9] mx-auto mb-3" />
                <h3 className="font-bold text-base text-[#150A29]">{a.name}</h3>
                <p className="text-xs text-slate-600 mt-1">{a.info}</p>
                <span className="inline-block mt-3 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                  {a.merit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events + Interactive Widgets */}
      <section id="events" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
          <h2 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#6D28D9]" /> Latest Campus Events &amp; Seminars
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {notices.map((n) => (
              <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
                <span className="text-[11px] font-bold text-[#6D28D9] uppercase">{n.tag || 'Event'}</span>
                <p className="font-semibold text-sm text-[#150A29] mt-1">{n.title}</p>
                <p className="text-xs text-slate-500 mt-2">{n.date || n.published_date || '2026-07-30'}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ResultLookupWidget tenantId={config.tenant_id} title="HSC & Honours Result Lookup" />
          <AdmitCardWidget tenantId={config.tenant_id} />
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
