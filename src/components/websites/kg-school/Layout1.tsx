'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  PhoneCall,
  Calendar,
  Flower2,
  UserCheck,
  Sparkles,
  FileText,
  Baby,
  Video,
  Mic,
  Heart,
  ArrowRight,
  Megaphone,
  Download,
  Image as ImageIcon,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
} from '../WebsiteShared';

export default function KgSchoolLayout1({ config, notices }: WebsiteTemplateProps) {
  const [lang, setLang] = useState<'en' | 'bn'>('en');
  const instName = config.institution_name || 'Little Blossom KG School';
  const instNameBn = config.institution_name_bn || 'লিটল ব্লসম কিন্ডারগার্টেন';

  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'About Us', href: '#about' },
    { label: 'Academic', href: '#academic' },
    { label: 'Notices', href: '#notices' },
    { label: 'Admission', href: '#admission' },
    { label: 'Results', href: '#results' },
  ];

  const highlights = [
    {
      icon: Baby,
      title: 'Play, Nursery & KG',
      bn: 'প্লে, নার্সারি ও কিন্ডারগার্টেন',
      desc: 'Age-appropriate cognitive curriculum tailored for early literacy, numeracy, and joyful play-based discovery.',
      cta: 'Learn More',
    },
    {
      icon: Video,
      title: 'CCTV Monitored Safe Campus',
      bn: 'সিসিটিভি নিয়ন্ত্রিত নিরাপদ ক্যাম্পাস',
      desc: '24/7 high-definition security surveillance, gated security checkpoint, and verified guardian pick-up systems.',
      cta: 'Campus Security',
    },
    {
      icon: Mic,
      title: 'Multimedia & Spoken English',
      bn: 'মাল্টিমিডিয়া ও স্পোকেন ইংলিশ',
      desc: 'Interactive smart classes, animated visual lessons, phonics mastery, and everyday spoken English coaching.',
      cta: 'Smart Curriculum',
    },
    {
      icon: Heart,
      title: 'Care & Moral Etiquette',
      bn: 'স্নেহশীল যত্ন ও নৈতিক শিষ্টাচার',
      desc: 'Nurturing moral values, disciplined etiquette, emotional empathy, and dedicated individual teacher care.',
      cta: 'Child Care',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fe] text-[#1a1c1f] overflow-x-hidden">
      {/* Top Announcement Bar */}
      <header className="w-full bg-[#f4f3f8] border-b border-purple-100 text-sm py-2 relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1.5 bg-[#5300b7]/10 text-[#5300b7] px-3 py-1 rounded-full text-xs font-semibold tracking-wide border border-[#5300b7]/20">
              <ShieldCheck className="w-3.5 h-3.5" /> EIIN: {config.eiin_code || '135920'}
            </span>
            <a
              href={`tel:${config.hotline}`}
              className="inline-flex items-center gap-1.5 text-[#4a4455] hover:text-[#5300b7] transition-colors text-xs sm:text-sm font-medium"
            >
              <PhoneCall className="w-4 h-4 text-[#5300b7]" />
              Hotline: <strong className="text-[#1a1c1f] font-semibold">{config.hotline || '+880 1788-326333'}</strong>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#admission"
              className="bg-gradient-to-r from-[#5300b7] to-[#7C3AED] hover:opacity-95 text-white px-3.5 py-1 rounded-full text-xs font-semibold shadow-sm transition-all flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              Online Admission 2026
            </a>
            <div className="inline-flex items-center bg-white border border-purple-100 rounded-full p-0.5">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  lang === 'en' ? 'bg-[#6D28D9] text-white' : 'text-[#4a4455]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2.5 py-0.5 rounded-full text-xs font-medium font-bn ${
                  lang === 'bn' ? 'bg-[#6D28D9] text-white' : 'text-[#4a4455]'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-purple-100/70 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#5300b7] to-[#7C3AED] flex items-center justify-center text-white shadow-md">
              <Flower2 className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-xl text-[#150A29] leading-tight">
                {instName}
              </span>
              <span className="text-xs text-[#6D28D9] font-medium font-bn">{instNameBn}</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-2 rounded-xl text-sm font-medium text-[#4a4455] hover:text-[#6D28D9] hover:bg-[#f4f3f8] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#admission"
              className="hidden sm:inline-flex bg-[#6D28D9] hover:bg-[#7C3AED] text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md transition-all items-center gap-1.5"
            >
              <UserCheck className="w-4 h-4" />
              Apply Now
            </a>
            <MobileMenuDrawer links={navLinks} />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-purple-50/60 via-white to-[#faf9fe] py-16 md:py-24 border-b border-purple-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-purple-100/80 text-[#6D28D9] border border-purple-200 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 text-amber-500" />
                {lang === 'bn' ? '২০২৬ শিক্ষাবর্ষে ভর্তি চলছে' : 'Admissions Open for 2026 Academic Year'}
              </div>
              <div className="space-y-3">
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[#150A29] leading-tight">
                  Safe, Joyful &amp; Moral Early Education for Your Child
                </h1>
                <p className="font-bn text-base sm:text-xl text-[#6D28D9] font-semibold pt-1">
                  &ldquo;আপনার শিশুর নিরাপদ, আনন্দময় ও নৈতিক প্রাক-প্রাথমিক শিক্ষা&rdquo;
                </p>
              </div>
              <p className="text-base text-[#4a4455] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Nurturing young minds through interactive play, cutting-edge early learning facilities, and a secure, caring environment designed specifically for Kindergarten development.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#admission"
                  className="bg-[#6D28D9] hover:bg-[#7C3AED] text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-lg inline-flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Book Campus Visit
                </a>
                <a
                  href="#admission"
                  className="bg-white hover:bg-purple-50 text-[#150A29] border-2 border-purple-200 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base inline-flex items-center gap-2"
                >
                  <FileText className="w-5 h-5 text-[#6D28D9]" />
                  Online Admission Form
                </a>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-purple-100 max-w-xl mx-auto lg:mx-0">
                <div className="p-3 bg-white rounded-xl border border-purple-100">
                  <div className="font-display font-black text-2xl text-[#6D28D9]">100%</div>
                  <div className="text-xs font-medium text-[#4a4455]">CCTV Secured</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-100">
                  <div className="font-display font-black text-2xl text-[#6D28D9]">15:1</div>
                  <div className="text-xs font-medium text-[#4a4455]">Student-Teacher</div>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-100">
                  <div className="font-display font-black text-2xl text-[#6D28D9]">12+</div>
                  <div className="text-xs font-medium text-[#4a4455]">Years of Trust</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-4 rounded-3xl border border-purple-100 shadow-xl">
                <div className="rounded-2xl bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#150A29] aspect-[4/3] p-6 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-center">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">Verified Safe Campus</span>
                    <ShieldCheck className="w-6 h-6 text-emerald-300" />
                  </div>
                  <div>
                    <p className="font-bn text-lg font-bold">{instNameBn}</p>
                    <p className="text-xs text-purple-100 mt-1">Play • Nursery • KG • Class I–V</p>
                  </div>
                </div>
                <div className="mt-4 pt-2 flex items-center justify-between px-1.5">
                  <div>
                    <p className="font-display font-bold text-sm text-[#150A29]">Green &amp; Secured Campus</p>
                    <p className="text-xs text-[#4a4455]">Playground • Smart Classrooms</p>
                  </div>
                  <span className="text-xs font-bold text-[#6D28D9] bg-purple-50 px-3 py-1 rounded-lg border border-purple-100">
                    Play to Class V
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Card Highlight Row */}
      <section id="academic" className="w-full py-16 bg-[#f4f3f8] border-b border-purple-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9] bg-purple-100 px-3.5 py-1 rounded-full">
              Why Choose {instName}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#150A29]">
              Designed for Complete Child Development
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((h) => {
              const IconComp = h.icon;
              return (
                <div
                  key={h.title}
                  className="bg-white p-6 rounded-2xl border border-purple-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#6D28D9] flex items-center justify-center mb-4">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#150A29] mb-1">{h.title}</h3>
                    <p className="text-xs text-[#6D28D9] font-semibold font-bn mb-2">{h.bn}</p>
                    <p className="text-sm text-[#4a4455] leading-relaxed">{h.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-purple-50 flex items-center text-xs font-semibold text-[#6D28D9]">
                    {h.cta} <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notices & Gallery */}
      <section id="notices" className="w-full py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-xl text-[#150A29]">Latest Guardian Notices</h2>
                    <p className="text-xs text-[#4a4455]">Important school circulars &amp; academic events</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                {notices.map((n) => (
                  <div
                    key={n.id}
                    className="p-4 rounded-2xl bg-[#f4f3f8] border border-purple-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-[#6D28D9] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                          {n.tag || n.category || 'Notice'}
                        </span>
                        <span className="text-xs text-[#4a4455]">{n.date || n.published_date || '2026-07-30'}</span>
                      </div>
                      <h4 className="font-semibold text-[#150A29] text-sm sm:text-base">{n.title}</h4>
                      {n.title_bn && <p className="font-bn text-xs text-[#6D28D9] mt-0.5">{n.title_bn}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 bg-[#6D28D9] text-white px-4 py-2 rounded-xl text-xs font-semibold shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" /> PDF
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-purple-100">
                <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-[#150A29]">Happy Parents &amp; Achievers</h2>
                  <p className="text-xs text-[#4a4455]">Cherished memories &amp; milestones</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { tag: 'Play Group', title: 'Art & Creative Hour', color: 'from-purple-600 to-indigo-700' },
                  { tag: 'Campus Ground', title: 'Annual Sports Day', color: 'from-emerald-600 to-teal-700' },
                  { tag: 'Partnership', title: 'Guardian-Teacher Meet', color: 'from-violet-600 to-purple-800' },
                  { tag: 'KG Achievers', title: 'Graduation Convocation', color: 'from-amber-500 to-orange-600' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl aspect-[4/3] bg-gradient-to-br ${item.color} p-4 flex flex-col justify-end text-white shadow-sm`}
                  >
                    <span className="bg-white/20 text-[10px] font-bold px-2 py-0.5 rounded-full w-max mb-1">
                      {item.tag}
                    </span>
                    <p className="text-xs font-semibold">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Admission & Result Section */}
      <section className="w-full py-16 bg-[#F8F7FC] border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <OnlineAdmissionWidget tenantId={config.tenant_id} classLabel="Target Class (Play–V)" />
          <ResultLookupWidget tenantId={config.tenant_id} />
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
