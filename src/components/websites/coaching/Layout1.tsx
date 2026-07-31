'use client';

import React from 'react';
import {
  ScanLine,
  Trophy,
  Award,
  Megaphone,
  ArrowRight,
  Sparkles,
  BookOpen,
  Users,
  CheckCircle2,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
} from '../WebsiteShared';

export default function CoachingLayout1({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Apex Medical & University Admission Coaching';
  const instNameBn = config.institution_name_bn || 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং';

  const navLinks = [
    { label: 'Courses', href: '#courses' },
    { label: 'Hall of Fame', href: '#fame' },
    { label: 'Notices', href: '#notices' },
    { label: 'OMR Result', href: '#results' },
    { label: 'Enroll Now', href: '#admission' },
  ];

  const courses = [
    {
      title: 'Medical Intensive Batch 2026',
      bn: 'মেডিকেল ও ডেন্টাল ভর্তি প্রস্তুতি',
      fee: '৳ 18,500',
      badge: 'Biology & GK Special',
      features: ['Weekly 100-MCQ OMR Exam (-0.25 Neg)', 'DMC Mentor Q&A Desk', '16 Printed Lecture Sheets'],
    },
    {
      title: 'Engineering + Varsity Math/Physics',
      bn: 'বুয়েট, কুয়েট, রুয়েট ও চুয়েট ব্যাচ',
      fee: '৳ 22,000',
      badge: 'Written + MCQ',
      features: ['BUETian Written Evaluation', 'Concept Book + Question Bank', 'Central Multi-Branch Merit'],
    },
    {
      title: 'HSC 2027 Academic Foundation',
      bn: 'এইচএসসি একাডেমিক ও ভার্সিটি ফাউন্ডেশন',
      fee: '৳ 12,000',
      badge: 'CQ + MCQ',
      features: ['Board Exam + Admission Sync', 'Monthly Guardian SMS', 'Doubt Solving Care'],
    },
  ];

  const rankers = [
    { name: 'Farhan Sadik', merit: 'DMC Merit 14th', score: '91.5 / 100' },
    { name: 'Nafisa Chowdhury', merit: 'BUET CSE 22nd', score: '94.0 / 100' },
    { name: 'Tasnimul Karim', merit: 'DU Ka-Unit 8th', score: '88.75 / 100' },
    { name: 'Sadia Afrin', merit: 'DMC Merit 31st', score: '89.25 / 100' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#6D28D9] to-[#7C3AED] text-white flex items-center justify-center shadow-md">
              <ScanLine className="w-6 h-6" />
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
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold">
              Enroll Now
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Enroll Now" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-[#FF8C4B]" /> Academic Year 2025–26 • Center: {config.eiin_code}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl leading-tight">
              Your Trusted Pathway to <span className="text-[#FF8C4B]">DMC, BUET</span> &amp; Dhaka University
            </h1>
            <p className="font-bn text-base sm:text-lg text-purple-200">
              {instNameBn} — ওএমআর নেগেটিভ মার্কিং, কেন্দ্রীয় মেধাতালিকা ও লেকচার শিট সাপোর্ট
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#courses" className="px-6 py-3 rounded-xl bg-[#FF8C4B] hover:bg-orange-500 text-white font-semibold text-sm inline-flex items-center gap-2">
                Explore Batches <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#results" className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20">
                Check OMR Merit
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-4">
            <h2 className="font-bold text-lg text-white">2025 Admission Success Snapshot</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/10">
                <p className="text-2xl font-black text-[#FF8C4B]">412+</p>
                <p className="text-xs text-purple-100">Govt Medical Seats</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10">
                <p className="text-2xl font-black text-emerald-300">280+</p>
                <p className="text-xs text-purple-100">BUET / Engg. Seats</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10">
                <p className="text-2xl font-black text-white">650+</p>
                <p className="text-xs text-purple-100">Dhaka University</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10">
                <p className="text-2xl font-black text-purple-200">-0.25</p>
                <p className="text-xs text-purple-100">Live OMR Engine</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Running Courses */}
      <section id="courses" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
            Running Admission &amp; Academic Courses
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold mb-3">
                  {c.badge}
                </span>
                <h3 className="font-bold text-lg text-[#150A29]">{c.title}</h3>
                <p className="font-bn text-xs text-[#6D28D9] mt-0.5 mb-4">{c.bn}</p>
                <p className="text-2xl font-black text-[#6D28D9] mb-4">{c.fee}</p>
                <ul className="space-y-2 text-sm text-slate-600 mb-6">
                  {c.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href="#admission"
                className="w-full py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-semibold text-sm text-center"
              >
                Enroll in Batch
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Hall of Fame */}
      <section id="fame" className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#6D28D9] text-xs font-bold mb-2">
              <Trophy className="w-3.5 h-3.5" /> Central Merit Achievers
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
              Hall of Fame — Top Merit Rankers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rankers.map((r) => (
              <div key={r.name} className="bg-white rounded-2xl border border-purple-100 p-6 text-center shadow-sm">
                <Award className="w-9 h-9 text-[#6D28D9] mx-auto mb-3" />
                <h3 className="font-bold text-base text-[#150A29]">{r.name}</h3>
                <p className="text-xs font-bold text-emerald-700 mt-1">{r.merit}</p>
                <p className="text-xs text-slate-500 mt-1">OMR Score: {r.score}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notices & Interactive Widgets */}
      <section id="notices" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
          <h2 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2 mb-4">
            <Megaphone className="w-5 h-5 text-[#6D28D9]" /> Latest Model Test Notices &amp; Announcements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notices.map((n) => (
              <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-sm text-[#150A29]">{n.title}</p>
                  <p className="text-xs text-slate-500 mt-1">{n.date || n.published_date || '2026-07-30'}</p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#6D28D9] text-white text-xs font-bold shrink-0">{n.tag || 'OMR'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OnlineAdmissionWidget tenantId={config.tenant_id} title="Batch Enrollment Form" classLabel="Target Program (Medical/Engg/Varsity)" />
          <ResultLookupWidget tenantId={config.tenant_id} title="Live OMR & Central Merit Lookup" titleBn="লাইভ ওএমআর ফলাফল ও মেরিট চেক" />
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
