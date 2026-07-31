'use client';

import React from 'react';
import {
  ScanLine,
  BookOpen,
  Award,
  MessageSquare,
  HelpCircle,
  MapPin,
  Sparkles,
  PhoneCall,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function CoachingLayout3({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Apex Medical & University Admission Coaching';
  const instNameBn = config.institution_name_bn || 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং';

  const navLinks = [
    { label: 'Orientation', href: '#admission' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Branches', href: '#branches' },
    { label: 'bKash Payment', href: '#payment' },
  ];

  const reasons = [
    { icon: Award, title: 'Expert BUET/DMC/DU Faculty', desc: 'Taught directly by top rankers & subject specialists.' },
    { icon: BookOpen, title: 'Printed Exclusive Lecture Sheets', desc: 'Color-coded concept books & past 20-year Q-banks.' },
    { icon: MessageSquare, title: 'Instant Guardian SMS After OMR', desc: 'Auto SMS sent to parents with merit position & marks.' },
    { icon: HelpCircle, title: 'Dedicated Doubt-Solving Desk', desc: '1-on-1 problem solving counters open 9 AM to 8 PM.' },
  ];

  const branches = [
    { name: 'Farmgate Branch', addr: '32 Green Road, Farmgate, Dhaka', phone: '01788-326333' },
    { name: 'GEC Circle Branch', addr: 'CDA Avenue, GEC Circle, Chattogram', phone: '01788-326334' },
    { name: 'New Market Branch', addr: 'Shaheb Bazar, Rajshahi', phone: '01788-326335' },
    { name: 'Zindabazar Branch', addr: 'East Zindabazar, Sylhet', phone: '01788-326336' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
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
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              Free Demo Class
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Free Demo Class" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#F3E8FF]/70 to-white py-16 border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-100 text-[#6D28D9] text-xs font-bold">
            <Sparkles className="w-4 h-4" /> Free Orientation &amp; Course Catalog 2026
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#150A29] max-w-4xl mx-auto leading-tight">
            Master Every Subject with <span className="text-[#6D28D9]">Structured Lecture Sheets</span> &amp; Weekly OMR Assessments
          </h1>
          <p className="font-bn text-base text-[#4a4455] max-w-2xl mx-auto">
            ফ্রি ওরিয়েন্টেশন ক্লাসে অংশ নিন এবং আপনার পছন্দের ব্যাচে ভর্তি নিশ্চিত করুন।
          </p>
        </div>
      </section>

      {/* Orientation Registration + Course Payment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget
          tenantId={config.tenant_id}
          title="Book a Free Orientation / Demo Class"
          titleBn="ফ্রি ওরিয়েন্টেশন ও ডেমো ক্লাস রেজিস্ট্রেশন"
          classLabel="Preferred Batch / Program"
        />
        <BkashDonationWidget
          tenantId={config.tenant_id}
          mode="tuition"
          title="Course Installment & Sheet Fee (bKash)"
          titleBn="কোর্স ফি ও লেকচার শিট পেমেন্ট"
        />
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-center text-[#150A29] mb-10">
            Why Students &amp; Guardians Choose Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r) => {
              const IconComp = r.icon;
              return (
                <div key={r.title} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                  <div className="w-11 h-11 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#150A29] mb-1.5">{r.title}</h3>
                  <p className="text-sm text-slate-600">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Branches Directory */}
      <section id="branches" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-center text-[#150A29] mb-10">
          All Branches Directory
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {branches.map((b) => (
            <div key={b.name} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-2">
              <h3 className="font-bold text-base text-[#6D28D9]">{b.name}</h3>
              <p className="text-xs text-slate-600 flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-[#6D28D9] shrink-0" /> {b.addr}
              </p>
              <p className="text-xs font-semibold text-[#150A29] flex items-center gap-1.5">
                <PhoneCall className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> {b.phone}
              </p>
            </div>
          ))}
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
