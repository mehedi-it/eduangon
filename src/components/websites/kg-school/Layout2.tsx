'use client';

import React from 'react';
import {
  Flower2,
  PhoneCall,
  MapPin,
  Sparkles,
  BookOpen,
  Award,
  Megaphone,
  ArrowRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function KgSchoolLayout2({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Little Blossom KG School';
  const instNameBn = config.institution_name_bn || 'লিটল ব্লসম কিন্ডারগার্টেন';

  const navLinks = [
    { label: 'হোম (Home)', href: '#' },
    { label: 'ক্যাম্পাস', href: '#spotlight' },
    { label: 'নোটিশ বোর্ড', href: '#notices' },
    { label: 'অনলাইন ভর্তি', href: '#admission' },
    { label: 'ফি পেমেন্ট', href: '#payment' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center shadow-md">
              <Flower2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bn font-bold text-base sm:text-lg text-[#150A29] leading-tight">
                {instNameBn}
              </h1>
              <p className="text-xs text-[#6D28D9] font-medium">{instName} • EIIN: {config.eiin_code}</p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-3.5 py-2 rounded-xl text-sm font-medium font-bn text-slate-700 hover:text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#admission"
              className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#7C3AED] text-white text-sm font-semibold font-bn"
            >
              ভর্তি আবেদন
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="ভর্তি আবেদন" />
          </div>
        </div>
      </nav>

      {/* Hero Campus Spotlight */}
      <section id="spotlight" className="relative bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-[#FF8C4B]" />
              Campus Spotlight • Play to Class V
            </span>
            <h2 className="font-bn font-bold text-2xl sm:text-4xl lg:text-5xl leading-snug">
              শিশুবান্ধব আধুনিক ক্যাম্পাস ও আনন্দময় পাঠদান
            </h2>
            <p className="text-purple-100 text-sm sm:text-base max-w-2xl leading-relaxed">
              Modern multimedia classrooms, dedicated sensory play zones, spoken English lab, and 24/7 CCTV-monitored safety for every little learner.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#admission"
                className="px-6 py-3 rounded-xl bg-[#FF8C4B] hover:bg-orange-500 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-lg"
              >
                Apply Online 2026 <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#notices"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20"
              >
                View Notice Board
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { icon: ShieldCheck, title: '১০০% নিরাপদ', sub: 'CCTV & Guard Gate' },
              { icon: BookOpen, title: 'স্মার্ট ক্লাসরুম', sub: 'Audio-Visual Phonics' },
              { icon: Award, title: 'অভিজ্ঞ শিক্ষিকা', sub: '15:1 Care Ratio' },
              { icon: Clock, title: 'মর্নিং ও ডে শিফট', sub: 'Flexible Timing' },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5">
                  <IconComp className="w-7 h-7 text-[#FF8C4B] mb-3" />
                  <h3 className="font-bn font-bold text-base">{item.title}</h3>
                  <p className="text-xs text-purple-200 mt-1">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Headmaster Message + Notice Board */}
      <section id="notices" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] bg-[#F3E8FF] px-3 py-1 rounded-full">
              {config.head_title || 'Principal'}&apos;s Message
            </span>
            <h3 className="font-bn text-xl font-bold text-[#150A29] mt-3 mb-3">প্রধান শিক্ষকের বাণী</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              {config.head_message}
            </p>
            <div className="pt-4 border-t border-purple-100">
              <p className="font-bold text-[#150A29]">{config.head_name}</p>
              <p className="text-xs text-[#6D28D9]">{config.head_title}, {instName}</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <Megaphone className="w-5 h-5 text-[#6D28D9]" />
                <h3 className="font-bn text-xl font-bold text-[#150A29]">নোটিশ বোর্ড (Notice Board)</h3>
              </div>
              <span className="text-xs font-semibold text-[#6D28D9] bg-[#F3E8FF] px-3 py-1 rounded-full">Live D1</span>
            </div>
            <div className="space-y-3">
              {notices.map((n) => (
                <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-sm text-[#150A29]">{n.title}</p>
                    {n.title_bn && <p className="font-bn text-xs text-[#6D28D9] mt-0.5">{n.title_bn}</p>}
                  </div>
                  <span className="text-xs font-mono text-slate-500 shrink-0">{n.date || n.published_date || '2026-07-30'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Admission & bKash Tuition */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} />
        <BkashDonationWidget
          tenantId={config.tenant_id}
          mode="tuition"
          title="bKash Monthly Tuition & Admission Fee"
          titleBn="বিকাশে মাসিক বেতন ও ভর্তি ফি পরিশোধ"
        />
      </section>

      {/* Contact Info Bar */}
      <section className="bg-white border-t border-purple-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="font-bn text-xl font-bold text-[#150A29] mb-2">যোগাযোগ ও লোকেশন</h3>
            <p className="text-sm text-slate-600 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#6D28D9] shrink-0" /> {config.address}
            </p>
          </div>
          <div className="md:text-right">
            <p className="text-sm font-semibold text-[#6D28D9] flex items-center md:justify-end gap-2">
              <PhoneCall className="w-4 h-4" /> Hotline: {config.hotline}
            </p>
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
