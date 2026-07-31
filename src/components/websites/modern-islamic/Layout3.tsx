'use client';

import React from 'react';
import {
  BookOpen,
  Users,
  CheckCircle2,
  Sparkles,
  Award,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function ModernIslamicLayout3({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Al-Hikmah Modern Islamic School & KG Madrasah';
  const instNameBn = config.institution_name_bn || 'আল-হিকমাহ মডার্ন ইসলামিক স্কুল ও কেজি মাদরাসা';

  const navLinks = [
    { label: 'How to Enroll', href: '#enroll' },
    { label: 'Ustad & Teachers', href: '#faculty' },
    { label: 'Online Form', href: '#admission' },
    { label: 'Admit Card', href: '#admit-card' },
  ];

  const faculty = [
    { name: 'Maolana Abdul Jabbar', role: 'Head of Noorani & Deeniyat', qual: 'Kamil (Hadith) • 14 Yrs Exp' },
    { name: 'Umme Salma Siddiqua', role: 'KG & Early Childhood Lead', qual: 'M.A (English) • Montessori Trained' },
    { name: 'Qari Hafiz Mahmudul Hasan', role: 'Senior Hifz & Tajweed Ustad', qual: 'International Qiraat Awardee' },
    { name: 'Nazmul Hossain, B.Sc', role: 'Math & Science Coordinator', qual: 'B.Sc (Hons) • NCTB Specialist' },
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
              <h1 className="font-display font-bold text-base sm:text-lg text-[#150A29] leading-tight">{instName}</h1>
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
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              Enroll Child
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Enroll Child" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#5300b7] to-[#7C3AED] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> 2026 Session Tracker &amp; Interactive Admission
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl">
            Track Attendance, Fees &amp; Results Online
          </h2>
          <p className="font-bn text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            আধুনিক ইসলামিক স্কুল ও কেজি মাদরাসায় সহজ ৩ ধাপে অনলাইন ভর্তি এবং তাৎক্ষণিক অ্যাডমিট কার্ড সংগ্রহ।
          </p>
        </div>
      </section>

      {/* How to Enroll */}
      <section id="enroll" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-2xl text-center text-[#150A29] mb-8">
          How to Enroll Your Child
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Submit Online Form', desc: 'Fill child name, parent WhatsApp, and desired Noorani / KG / Hifz level.' },
            { title: 'Pay ৳ 300 Form Fee', desc: 'Complete form verification via bKash/Nagad and get instant tracking ID.' },
            { title: 'Friendly Interaction', desc: 'Attend a warm campus interaction with our Principal & Noorani Ustad.' },
          ].map((s, idx) => (
            <div key={s.title} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold mb-3">
                Step 0{idx + 1}
              </span>
              <h3 className="font-bold text-base text-[#150A29] mb-1.5">{s.title}</h3>
              <p className="text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Caring Ustad & Teachers */}
      <section id="faculty" className="py-14 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-center text-[#150A29] mb-8">
            Meet Our Caring Ustad &amp; Teachers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((f) => (
              <div key={f.name} className="bg-white rounded-2xl border border-purple-100 p-5 text-center shadow-sm">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center mb-3">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-sm text-[#150A29]">{f.name}</h3>
                <p className="text-xs text-[#6D28D9] font-semibold mt-1">{f.role}</p>
                <p className="text-xs text-slate-500 mt-1">{f.qual}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission & Admit Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} title="2026 Session Admission Form" classLabel="Class (Play / Noorani / Junior Hifz)" />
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
