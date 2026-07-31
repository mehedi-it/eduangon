'use client';

import React, { useState } from 'react';
import {
  Flower2,
  CheckCircle2,
  Smartphone,
  Bell,
  BookOpen,
  CreditCard,
  Award,
  HelpCircle,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  AdmitCardWidget,
} from '../WebsiteShared';

export default function KgSchoolLayout3({ config }: WebsiteTemplateProps) {
  const [childAge, setChildAge] = useState(4);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const instName = config.institution_name || 'Little Blossom KG School';
  const instNameBn = config.institution_name_bn || 'লিটল ব্লসম কিন্ডারগার্টেন';

  const getEligibility = (age: number) => {
    if (age <= 3) return 'Play Group (প্লে গ্রুপ • ৩+ বছর)';
    if (age === 4) return 'Nursery (নার্সারি • ৪+ বছর)';
    if (age === 5) return 'Kindergarten / KG (কেজি • ৫+ বছর)';
    return `Class ${age - 5} (প্রাথমিক শ্রেণি)`;
  };

  const navLinks = [
    { label: 'Eligibility', href: '#eligibility' },
    { label: 'Admission Steps', href: '#steps' },
    { label: 'Parent Portal', href: '#portal' },
    { label: 'Apply Now', href: '#admission' },
    { label: 'Admit Card', href: '#admit-card' },
  ];

  const faqs = [
    {
      q: 'What is the minimum age criterion for Play Group & Nursery?',
      a: 'Children aged 3+ years are eligible for Play Group and 4+ years for Nursery as of January 2026.',
    },
    {
      q: 'How is the interview/viva conducted for young toddlers?',
      a: 'We conduct a friendly, play-based interaction session with parents present so the child feels completely comfortable.',
    },
    {
      q: 'Are books, activity kits, and uniforms provided by the school?',
      a: 'Yes, complete Montessori activity kits, phonics workbooks, and seasonal uniforms are available from the campus store.',
    },
    {
      q: 'What safety and CCTV precautions are active on campus?',
      a: 'All classrooms, corridors, and play areas have 24/7 HD CCTV monitoring and biometric guardian gate verification.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#1a1c1f] overflow-x-hidden">
      {/* Header */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#6D28D9] to-[#7C3AED] text-white flex items-center justify-center">
              <Flower2 className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-base sm:text-lg text-[#150A29] block leading-tight">
                {instName}
              </span>
              <span className="text-xs text-[#6D28D9] font-bn">{instNameBn} • Parent Portal</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:text-[#6D28D9] hover:bg-[#F3E8FF]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#admission"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-sm font-semibold"
            >
              Apply Online
            </a>
            <MobileMenuDrawer links={navLinks} />
          </div>
        </div>
      </nav>

      {/* Hero + Age Eligibility Checker */}
      <section id="eligibility" className="py-16 md:py-20 bg-gradient-to-b from-[#F3E8FF]/60 to-white border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-[#6D28D9] text-xs font-bold">
              <Sparkles className="w-4 h-4" /> Interactive Admission &amp; Parent Portal
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#150A29] leading-tight">
              Nurturing Curious Minds, Strong Values &amp; Lifelong Confidence
            </h1>
            <p className="text-base text-[#4a4455] leading-relaxed">
              Check your child&apos;s grade eligibility instantly, submit the online admission form, and download your digital admit card in minutes.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-purple-200 p-6 sm:p-8 shadow-lg">
            <h2 className="font-display font-bold text-lg text-[#150A29] mb-1">
              Check Your Child&apos;s Grade Eligibility
            </h2>
            <p className="font-bn text-xs text-[#6D28D9] mb-4">সন্তানের বয়স অনুযায়ী উপযুক্ত শ্রেণি যাচাই করুন</p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Child&apos;s Age: <strong className="text-[#6D28D9] text-base">{childAge} Years</strong>
                </label>
                <input
                  type="range"
                  min={3}
                  max={10}
                  value={childAge}
                  onChange={(e) => setChildAge(Number(e.target.value))}
                  className="w-full accent-[#6D28D9]"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>3 Yrs</span><span>6 Yrs</span><span>10 Yrs</span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#F3E8FF] border border-purple-200 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#6D28D9] shrink-0" />
                <div>
                  <p className="text-xs text-[#4a4455]">Eligible Grade:</p>
                  <p className="font-bn font-bold text-sm text-[#150A29]">{getEligibility(childAge)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Steps */}
      <section id="steps" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
            How Online Admission Works <span className="font-bn text-[#6D28D9]">(মাত্র ৩টি সহজ ধাপে ভর্তি)</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: '01', title: '1. Fill Online Form (অনলাইন আবেদন)', desc: 'Enter student & guardian details and submit directly to school D1 registry.' },
            { step: '02', title: '2. Pay ৳ 200 Form Fee via MFS', desc: 'Complete instant bKash or Nagad payment and receive automated SMS receipt.' },
            { step: '03', title: '3. Collect Digital Admit Card', desc: 'Download your printable viva/interaction pass immediately from the portal.' },
          ].map((s) => (
            <div key={s.step} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#6D28D9] text-white font-mono text-xs font-bold mb-3">
                STEP {s.step}
              </span>
              <h3 className="font-bold text-base text-[#150A29] mb-2">{s.title}</h3>
              <p className="text-sm text-[#4a4455]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Parent Portal Features */}
      <section id="portal" className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
              Interactive Parent Portal &amp; Mobile App
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Bell, title: 'Live Attendance & SMS Alert', desc: 'Instant arrival/departure notifications to guardian mobile.' },
              { icon: BookOpen, title: 'Digital Diary & Homework', desc: 'Daily classwork, rhymes, and reading notes online.' },
              { icon: CreditCard, title: 'bKash Monthly Fee Gateway', desc: 'Pay tuition fees in 2 taps with instant PDF voucher.' },
              { icon: Award, title: 'Term Report & Feedback', desc: 'Track behavioral growth and monthly assessment cards.' },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#150A29] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#4a4455]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Forms */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} />
        <AdmitCardWidget tenantId={config.tenant_id} />
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white border-t border-purple-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 mb-8">
            <HelpCircle className="w-6 h-6 text-[#6D28D9]" />
            <h2 className="font-display font-bold text-2xl text-[#150A29]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="border border-purple-100 rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-4 text-left font-semibold text-sm text-[#150A29] flex items-center justify-between bg-[#F8F7FC]"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#6D28D9] transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && <div className="p-4 text-sm text-[#4a4455] bg-white">{f.a}</div>}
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
