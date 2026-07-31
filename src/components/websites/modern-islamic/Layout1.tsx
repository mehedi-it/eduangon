'use client';

import React from 'react';
import {
  BookOpen,
  Sparkles,
  Video,
  MessageCircle,
  HeartHandshake,
  Megaphone,
  Image as ImageIcon,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
} from '../WebsiteShared';

export default function ModernIslamicLayout1({ config, notices }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Al-Hikmah Modern Islamic School & KG Madrasah';
  const instNameBn = config.institution_name_bn || 'আল-হিকমাহ মডার্ন ইসলামিক স্কুল ও কেজি মাদরাসা';

  const navLinks = [
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Notices', href: '#notices' },
    { label: 'Little Huffaz', href: '#gallery' },
    { label: 'Admission', href: '#admission' },
    { label: 'Results', href: '#results' },
  ];

  const pillars = [
    { icon: BookOpen, title: 'Integrated NCTB + Noorani & Tajweed', desc: 'Balanced foundation in Quranic Qaida, Bangla, English & Mathematics.' },
    { icon: HeartHandshake, title: 'Junior Hifz & Daily Masnoon Duas', desc: 'Gentle Nazera & Ampara memorization alongside Adab and Akhlaq.' },
    { icon: Video, title: 'CCTV Safe & Air-Conditioned Campus', desc: 'Secure gated campus with smart digital boards and hygiene care.' },
    { icon: MessageCircle, title: 'Spoken English & Arabic Conversation', desc: 'Trilingual fluency in Bangla, English, and foundational Arabic.' },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#6D28D9] to-[#7C3AED] text-white flex items-center justify-center shadow-md">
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
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              Noorani Admission
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Apply Now" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#F3E8FF]/70 to-white py-16 md:py-24 border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-[#6D28D9] text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-500" /> Moral Early Learning &amp; Noorani Portal
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#150A29] max-w-4xl mx-auto leading-tight">
            Nurturing Bright Minds with Quranic Values, Spoken English &amp; Modern Science
          </h1>
          <p className="font-bn text-base sm:text-xl text-[#6D28D9] font-semibold">
            &ldquo;কুরআনিক মূল্যবোধ, নূরানী তাজবীদ ও আধুনিক সাধারণ শিক্ষার সমন্বিত আদর্শ বিদ্যাপীঠ&rdquo;
          </p>
        </div>
      </section>

      {/* 4 Pillars */}
      <section id="curriculum" className="py-16 bg-[#f4f3f8] border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p) => {
            const IconComp = p.icon;
            return (
              <div key={p.title} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-base text-[#150A29] mb-1.5">{p.title}</h2>
                <p className="text-sm text-slate-600">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Notices & Little Huffaz */}
      <section id="notices" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-xl text-[#150A29] flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#6D28D9]" /> Latest Guardian Notices &amp; Calendar
          </h2>
          <div className="space-y-3">
            {notices.map((n) => (
              <div key={n.id} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-3">
                <p className="font-semibold text-sm text-[#150A29]">{n.title}</p>
                <span className="text-xs text-[#6D28D9] font-semibold shrink-0">{n.date || n.published_date || '2026-07-30'}</span>
              </div>
            ))}
          </div>
        </div>

        <div id="gallery" className="lg:col-span-5 bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-xl text-[#150A29] flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#6D28D9]" /> Little Huffaz &amp; Young Achievers
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              'Noorani Qaida Completion',
              'Junior Hifz Musabaqah',
              'English Debate & Quiz',
              'Annual Seerah Exhibition',
            ].map((item) => (
              <div key={item} className="rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#150A29] text-white p-4 aspect-[4/3] flex items-end">
                <p className="text-xs font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Admission & Result */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} title="Noorani & KG Madrasah Admission" classLabel="Section (Play / Noorani / Junior Hifz)" />
        <ResultLookupWidget tenantId={config.tenant_id} title="Term & Hifz Progress Result" />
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
