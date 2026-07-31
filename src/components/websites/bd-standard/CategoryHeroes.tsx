'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Trophy,
  Award,
  CheckCircle2,
  BookOpen,
  HeartHandshake,
  ScanLine,
  Users,
  MapPin,
  Calendar,
  Cpu,
  Library,
  Clock,
  FileText,
  DoorOpen,
} from 'lucide-react';
import { Lang, RichWebsiteData } from './types';
import {
  ResultLookupWidget,
  AdmitCardWidget,
  OnlineAdmissionWidget,
  BkashDonationWidget,
} from '../WebsiteShared';
import { EditableRegion } from '../EditableRegion';

type Category =
  | 'kg-school'
  | 'high-school'
  | 'college'
  | 'coaching'
  | 'alia-madrasah'
  | 'qawmi-madrasah'
  | 'modern-islamic';

export function CategoryHeroAndFeature({
  category,
  layoutNumber,
  data,
  lang,
  tenantId,
}: {
  category: Category;
  layoutNumber: 1 | 2 | 3;
  data: RichWebsiteData;
  lang: Lang;
  tenantId: string;
}) {
  const [childAge, setChildAge] = useState(4);
  const [activeDeskTab, setActiveDeskTab] = useState<'result' | 'admit' | 'tc'>('result');
  const [activeTrack, setActiveTrack] = useState<'noorani' | 'hifz'>('noorani');
  const [selectedBranch, setSelectedBranch] = useState('চকবাজার শাখা (Chawkbazar)');

  const getEligibility = (age: number) => {
    if (age <= 3) return lang === 'bn' ? 'প্লে গ্রুপ (৩+ বছর)' : 'Play Group (3+ Years)';
    if (age === 4) return lang === 'bn' ? 'নার্সারি (৪+ বছর)' : 'Nursery (4+ Years)';
    if (age === 5) return lang === 'bn' ? 'কেজি / প্রাক-প্রাথমিক (৫+ বছর)' : 'Kindergarten / KG (5+ Years)';
    return lang === 'bn' ? `প্রাথমিক শ্রেণি (${age - 5}ম শ্রেণি)` : `Primary Grade (Class ${age - 5})`;
  };

  const renderContent = () => {
    // ==================== 1. KG SCHOOL ====================
  if (category === 'kg-school') {
    if (layoutNumber === 1) {
      return (
        <section className="rounded-3xl bg-gradient-to-br from-[#F3E8FF] via-white to-purple-50 border-2 border-purple-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6D28D9] text-white text-xs font-bn font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              {lang === 'bn' ? '১০০% সিসিটিভি নিরাপদ শিশুবান্ধব ক্যাম্পাস' : '100% CCTV Secured Child-Friendly Campus'}
            </span>
            <h2 className="font-bn font-extrabold text-2xl sm:text-3xl text-[#150A29] leading-snug">
              {lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}
            </h2>
            <p className="font-bn text-sm text-slate-700">
              {lang === 'bn'
                ? 'প্লে, নার্সারি ও কেজি শ্রেণিতে খেলাধুলা, নৈতিক শিক্ষা ও মাল্টিমিডিয়া স্মার্ট ক্লাসরুমের সমন্বয়।'
                : 'Play, Nursery & KG combining joyful learning, moral values, and multimedia smart classrooms.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {['১৫:১ শিক্ষার্থী-শিক্ষক', 'স্পোকেন ইংলিশ', 'নিরাপদ গেট পাস'].map((b) => (
                <span key={b} className="px-3 py-1 rounded-full bg-white border border-purple-200 text-xs font-bn font-semibold text-[#6D28D9]">
                  ✓ {b}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 flex items-center justify-center gap-4">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-[#6D28D9] shadow-lg shrink-0">
              <img src="/images/websites/people/kg-kids.jpg" alt="KG Student" className="w-full h-full object-cover" />
            </div>
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-[#FF8C4B] shadow-md -ml-8 mt-12 shrink-0">
              <img src="/images/websites/hero/kg-campus.jpg" alt="KG Campus" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>
      );
    }
    if (layoutNumber === 2) {
      return (
        <section className="space-y-6">
          <div className="rounded-2xl overflow-hidden relative min-h-[260px] flex items-end p-6 sm:p-8 text-white shadow-md">
            <img src="/images/websites/hero/kg-campus.jpg" alt="KG Campus" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/90 via-[#150A29]/45 to-transparent" />
            <div className="relative z-10 max-w-2xl space-y-2">
              <span className="px-3 py-1 rounded-full bg-[#FF8C4B] text-white text-xs font-bn font-bold">
                {lang === 'bn' ? 'ক্যাম্পাস স্পটলাইট ২০২৬' : 'Campus Spotlight 2026'}
              </span>
              <h2 className="font-bn font-bold text-2xl sm:text-3xl">{lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}</h2>
              <p className="font-bn text-xs sm:text-sm text-purple-100">{lang === 'bn' ? data.identity.sloganBn : data.identity.sloganEn}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { img: '/images/websites/people/kg-kids.jpg', title: 'আনন্দময় প্রাক-প্রাথমিক' },
              { img: '/images/websites/gallery/sports-day.jpg', title: 'বার্ষিক ক্রীড়া ও খেলা' },
              { img: '/images/websites/gallery/cultural-event.jpg', title: 'চিত্রাঙ্কন ও সাংস্কৃতিক' },
              { img: '/images/websites/gallery/prize-giving.jpg', title: 'বার্ষিক পুরস্কার বিতরণ' },
            ].map((item) => (
              <div key={item.title} className="rounded-xl overflow-hidden border border-purple-200 bg-white shadow-sm">
                <img src={item.img} alt={item.title} className="w-full h-28 object-cover" />
                <p className="p-2.5 font-bn font-bold text-xs text-center text-[#150A29]">{item.title}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }
    // KG Layout 3: Age Eligibility Finder + 3-Step Timeline + Teacher Portraits
    return (
      <section className="space-y-6">
        <div className="bg-gradient-to-br from-[#150A29] via-[#4C1D95] to-[#6D28D9] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bn font-bold">ইন্টারঅ্যাক্টিভ ভর্তি পোর্টাল</span>
            <h2 className="font-bn font-bold text-2xl sm:text-3xl">সন্তানের বয়স অনুযায়ী সঠিক শ্রেণি খুঁজুন</h2>
            <p className="font-bn text-sm text-purple-100">মাত্র ৩টি সহজ ধাপে অনলাইন আবেদন ও ডিজিটাল অ্যাডমিট কার্ড সংগ্রহ করুন।</p>
          </div>
          <div className="lg:col-span-5 bg-white text-[#150A29] rounded-2xl p-5 space-y-3">
            <p className="font-bn font-bold text-sm">শিশুর বয়স: <span className="text-[#6D28D9] text-base">{childAge} বছর</span></p>
            <input type="range" min={3} max={10} value={childAge} onChange={(e) => setChildAge(Number(e.target.value))} className="w-full accent-[#6D28D9]" />
            <div className="p-3 rounded-xl bg-[#F3E8FF] text-[#6D28D9] font-bn font-bold text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> {getEligibility(childAge)}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'মিসেস ফাহমিদা রহমান', role: 'সিনিয়র মন্তেসরি শিক্ষিকা', img: '/images/websites/people/teacher-female-1.jpg' },
            { name: 'জনাব মো. কামরুল ইসলাম', role: 'সহকারী প্রধান শিক্ষক', img: '/images/websites/people/teacher-male-1.jpg' },
            { name: 'অধ্যক্ষ মো. শামসুল হক', role: 'প্রতিষ্ঠান প্রধান', img: '/images/websites/people/principal-male.jpg' },
          ].map((t) => (
            <div key={t.name} className="bg-white rounded-2xl border border-purple-200 p-4 flex items-center gap-3 shadow-sm">
              <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#6D28D9]" />
              <div className="font-bn">
                <p className="font-bold text-sm text-[#150A29]">{t.name}</p>
                <p className="text-xs text-[#6D28D9]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ==================== 2. HIGH SCHOOL ====================
  if (category === 'high-school') {
    if (layoutNumber === 1) {
      return (
        <section className="rounded-2xl overflow-hidden border-2 border-purple-200 bg-white shadow-sm">
          <div className="relative h-64 sm:h-80">
            <img src="/images/websites/hero/high-school-campus.jpg" alt="High School Campus" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/85 via-transparent to-transparent flex items-end p-6">
              <div className="text-white font-bn">
                <span className="px-2.5 py-0.5 rounded bg-[#FF8C4B] text-xs font-bold">চট্টগ্রাম সিটি কর্পোরেশন / এনসিটিবি অনুমোদিত</span>
                <h2 className="text-xl sm:text-2xl font-bold mt-1.5">{lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}</h2>
              </div>
            </div>
          </div>
        </section>
      );
    }
    if (layoutNumber === 2) {
      const toppers = [
        { name: 'তাসনিম তাবাসসুম', gpa: 'জিপিএ ৫.০০', merit: 'বোর্ড ৫ম', img: '/images/websites/people/student-girl-1.jpg' },
        { name: 'রাকিবুল হাসান', gpa: 'জিপিএ ৫.০০', merit: 'গোল্ডেন এ+', img: '/images/websites/people/student-boy-1.jpg' },
        { name: 'তানভীর আহমেদ', gpa: 'জিপিএ ৫.০০', merit: 'বিজ্ঞান বিভাগ', img: '/images/websites/people/student-college-1.jpg' },
        { name: 'সুমাইয়া আক্তার', gpa: 'জিপিএ ৫.০০', merit: 'বোর্ড বৃত্তি', img: '/images/websites/people/student-girl-1.jpg' },
      ];
      return (
        <section className="space-y-6">
          <div className="relative rounded-2xl overflow-hidden min-h-[280px] flex items-end p-6 sm:p-10 text-white shadow-lg">
            <img src="/images/websites/hero/high-school-campus.jpg" alt="High School Campus" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#150A29]/95 via-[#4C1D95]/75 to-transparent" />
            <div className="relative z-10 max-w-2xl space-y-3">
              <h2 className="font-bn font-bold text-2xl sm:text-4xl">{lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}</h2>
              <div className="flex flex-wrap gap-3 pt-1">
                <span className="px-4 py-2 rounded-xl bg-[#6D28D9] text-white font-bn font-bold text-sm">{data.stats.passRate} পাসের হার</span>
                <span className="px-4 py-2 rounded-xl bg-[#FF8C4B] text-white font-bn font-bold text-sm">{data.stats.gpa5Count} জন জিপিএ ৫.০০</span>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm">
            <h3 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-[#6D28D9]" /> এসএসসি ২০২৬ বোর্ড মেধাতালিকা (Toppers Wall)
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {toppers.map((t) => (
                <div key={t.name} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 text-center space-y-2">
                  <img src={t.img} alt={t.name} className="w-16 h-16 mx-auto rounded-full object-cover border-2 border-[#6D28D9]" />
                  <p className="font-bn font-bold text-sm text-[#150A29]">{t.name}</p>
                  <p className="font-bn text-xs text-emerald-700 font-bold">{t.gpa} • {t.merit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }
    // High School Layout 3: Tabbed Self-Service Desk
    return (
      <section className="bg-white rounded-2xl border-2 border-purple-200 p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-100 pb-4">
          <h2 className="font-bn font-bold text-xl text-[#150A29]">শিক্ষার্থী সেলফ-সার্ভিস ডেস্ক (Self-Service Desk)</h2>
          <div className="flex gap-2">
            {[
              { id: 'result', label: 'ফলাফল যাচাই' },
              { id: 'admit', label: 'প্রবেশপত্র ডাউনলোড' },
              { id: 'tc', label: 'অনলাইন ভর্তি / TC' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDeskTab(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bn font-bold ${
                  activeDeskTab === tab.id ? 'bg-[#6D28D9] text-white' : 'bg-[#F3E8FF] text-[#6D28D9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        {activeDeskTab === 'result' && <ResultLookupWidget tenantId={tenantId} title="অভ্যন্তরীণ ও এসএসসি ফলাফল অনুসন্ধান" />}
        {activeDeskTab === 'admit' && <AdmitCardWidget tenantId={tenantId} />}
        {activeDeskTab === 'tc' && <OnlineAdmissionWidget tenantId={tenantId} title="অনলাইন ভর্তি ও টিসি আবেদন" />}
      </section>
    );
  }

  // ==================== 3. COLLEGE ====================
  if (category === 'college') {
    if (layoutNumber === 1) {
      return (
        <section className="space-y-5">
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border-2 border-purple-200 shadow-sm">
            <img src="/images/websites/hero/college-campus.jpg" alt="College Campus" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/90 via-transparent to-transparent flex items-end p-6 text-white font-bn">
              <div>
                <span className="px-3 py-1 rounded bg-[#6D28D9] text-xs font-bold">এইচএসসি ও জাতীয় বিশ্ববিদ্যালয় (NU)</span>
                <h2 className="text-2xl font-bold mt-2">{lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}</h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-bn">
            {['বিজ্ঞান অনুষদ', 'ব্যবসায় শিক্ষা অনুষদ', 'মানবিক অনুষদ', 'অনার্স ও ডিগ্রি (NU)'].map((f) => (
              <div key={f} className="p-4 rounded-xl bg-white border border-purple-200 text-center font-bold text-sm text-[#6D28D9] shadow-sm">
                {f}
              </div>
            ))}
          </div>
        </section>
      );
    }
    if (layoutNumber === 2) {
      return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 relative rounded-2xl overflow-hidden min-h-[240px] flex items-end p-6 text-white">
            <img src="/images/websites/gallery/ict-lab.jpg" alt="ICT Lab" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/90 to-transparent" />
            <div className="relative z-10 font-bn">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[#6D28D9] text-xs font-bold mb-1">
                <Cpu className="w-3.5 h-3.5" /> ডিজিটাল আইসিটি ও রোবটিক্স ল্যাব
              </span>
              <h3 className="text-xl font-bold">গবেষণা, আইসিটি ও আধুনিক কলেজ ক্যাম্পাস</h3>
            </div>
          </div>
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden h-28 flex items-end p-4 text-white">
              <img src="/images/websites/gallery/library-study.jpg" alt="Library" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#150A29]/60" />
              <p className="relative z-10 font-bn font-bold text-sm flex items-center gap-1.5"><Library className="w-4 h-4 text-[#FF8C4B]" /> কেন্দ্রীয় লাইব্রেরি (২৫,০০০+ বই)</p>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-28 flex items-end p-4 text-white">
              <img src="/images/websites/gallery/scouts-bncc.jpg" alt="BNCC" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#4C1D95]/65" />
              <p className="relative z-10 font-bn font-bold text-sm flex items-center gap-1.5"><Award className="w-4 h-4 text-[#FF8C4B]" /> বিএনসিসি ও রোভার স্কাউটস</p>
            </div>
          </div>
        </section>
      );
    }
    // College Layout 3: XI Seat Capacity Matrix
    return (
      <section className="bg-white rounded-2xl border-2 border-purple-200 p-6 shadow-sm space-y-4">
        <h2 className="font-bn font-bold text-xl text-[#150A29] flex items-center gap-2">
          <Users className="w-5 h-5 text-[#6D28D9]" /> একাদশ ও অনার্স ২০২৬-২৭ আসন ও কোটা ম্যাট্রিক্স
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-bn">
          {[
            { g: 'বিজ্ঞান (প্রভাতি ও দিবা)', seats: '৪৫০ আসন', gpa: 'জিপিএ ৪.৫০' },
            { g: 'ব্যবসায় শিক্ষা', seats: '৩০০ আসন', gpa: 'জিপিএ ৩.৫০' },
            { g: 'মানবিক বিভাগ', seats: '২৫০ আসন', gpa: 'জিপিএ ৩.০০' },
            { g: 'অনার্স (৪টি বিভাগ)', seats: '৪০০ আসন', gpa: 'NU মেধা' },
          ].map((s) => (
            <div key={s.g} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
              <p className="font-bold text-sm text-[#150A29]">{s.g}</p>
              <p className="text-xl font-extrabold text-[#6D28D9] mt-1">{s.seats}</p>
              <p className="text-xs text-slate-500">ন্যূনতম: {s.gpa}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ==================== 4. COACHING ====================
  if (category === 'coaching') {
    if (layoutNumber === 1) {
      return (
        <section className="space-y-6">
          <div className="bg-gradient-to-br from-[#150A29] via-[#4C1D95] to-[#6D28D9] text-white rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#FF8C4B] text-white text-xs font-bn font-bold">ভর্তি চলছে ২০২৬</span>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="bg-white/15 border border-white/25 rounded-lg px-2.5 py-1 text-xs font-bn text-white"
                >
                  <option className="text-black">চকবাজার শাখা (Chawkbazar)</option>
                  <option className="text-black">জিইসি মোড় শাখা (GEC)</option>
                  <option className="text-black">হালিশহর শাখা (Halishahar)</option>
                </select>
              </div>
              <h2 className="font-bn font-bold text-2xl sm:text-3xl">ডিএমসি, বুয়েট ও ঢাকা বিশ্ববিদ্যালয়ে ভর্তির বিশ্বস্ত সোপান</h2>
              <p className="font-bn text-sm text-purple-100">সক্রিয় শাখা: {selectedBranch} • সাপ্তাহিক ওএমআর (-০.২৫ নেগেটিভ মার্কিং)</p>
            </div>
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border-2 border-white/20 h-48">
              <img src="/images/websites/hero/coaching-hall.jpg" alt="Coaching Lecture Hall" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-bn">
            {[
              { name: 'মেডিকেল ও ডেন্টাল ইনটেনসিভ', fee: '৳ ১৮,৫০০', img: '/images/websites/people/student-college-1.jpg', rank: '৪১২+ মেডিকেল চান্স' },
              { name: 'বুয়েট ও ইঞ্জিনিয়ারিং ব্যাচ', fee: '৳ ২২,০০০', img: '/images/websites/people/student-boy-1.jpg', rank: '২৮০+ বুয়েট চান্স' },
              { name: 'ঢাবি ও চবি ‘ক/খ’ ইউনিট', fee: '৳ ১২,০০০', img: '/images/websites/people/student-girl-1.jpg', rank: '৬৫০+ ভার্সিটি চান্স' },
            ].map((c) => (
              <div key={c.name} className="bg-white rounded-2xl border border-purple-200 p-4 flex items-center gap-3 shadow-sm">
                <img src={c.img} alt={c.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div>
                  <p className="font-bold text-sm text-[#150A29]">{c.name}</p>
                  <p className="text-sm font-extrabold text-[#6D28D9]">{c.fee}</p>
                  <p className="text-[11px] text-emerald-700 font-bold">{c.rank}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }
    if (layoutNumber === 2) {
      return (
        <section className="space-y-6">
          <div className="bg-[#150A29] text-white rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2 font-bn">
              <span className="px-3 py-1 rounded-full bg-[#FF8C4B] text-xs font-bold">সেন্ট্রাল ওএমআর পোর্টাল</span>
              <h2 className="text-2xl font-bold">লাইভ ওএমআর ফলাফল ও কেন্দ্রীয় মেধাতালিকা</h2>
              <p className="text-xs text-purple-200">নেগেটিভ মার্কিং (-০.২৫ / -০.৫০) বিশ্লেষণসহ তাৎক্ষণিক রেজাল্ট</p>
            </div>
            <div className="lg:col-span-7 text-[#150A29]">
              <ResultLookupWidget tenantId={tenantId} title="লাইভ ওএমআর স্কোর ও র‍্যাঙ্ক দেখুন" />
            </div>
          </div>
        </section>
      );
    }
    // Coaching Layout 3: Free Orientation Lead Capture
    return (
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white rounded-2xl border-2 border-purple-200 p-6 shadow-sm">
        <div className="lg:col-span-5 space-y-3 font-bn">
          <img src="/images/websites/hero/exam-hall.jpg" alt="Orientation Class" className="w-full h-44 rounded-xl object-cover" />
          <h2 className="font-bold text-xl text-[#150A29]">ফ্রি ওরিয়েন্টেশন ও ডেমো ক্লাস বুকিং</h2>
          <p className="text-xs text-slate-600">চকবাজার, জিইসি, হালিশহর ও মুরাদপুর শাখায় ফ্রি সেমিনার ও লেকচার শিট সংগ্রহ করুন।</p>
        </div>
        <div className="lg:col-span-7">
          <OnlineAdmissionWidget tenantId={tenantId} title="ফ্রি ওরিয়েন্টেশন রেজিস্ট্রেশন ২০২৬" classLabel="পছন্দের শাখা ও প্রোগ্রাম" />
        </div>
      </section>
    );
  }

  // ==================== 5. ALIA MADRASAH ====================
  if (category === 'alia-madrasah') {
    if (layoutNumber === 1) {
      return (
        <section className="rounded-2xl overflow-hidden border-2 border-purple-200 bg-white shadow-sm">
          <div className="relative h-60 sm:h-72">
            <img src="/images/websites/hero/alia-madrasah.jpg" alt="Alia Madrasah" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/90 to-transparent flex items-end p-6 text-white font-bn">
              <div>
                <span className="px-3 py-1 rounded bg-[#6D28D9] text-xs font-bold">বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (BMEB) ও উপবৃত্তি পোর্টাল</span>
                <h2 className="text-2xl font-bold mt-1.5">ইবতেদায়ি, দাখিল, আলিম, ফাজিল ও কামিল বিভাগ</h2>
              </div>
            </div>
          </div>
        </section>
      );
    }
    if (layoutNumber === 2) {
      return (
        <section className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden min-h-[240px] flex items-end p-6 text-white">
            <img src="/images/websites/hero/alia-madrasah.jpg" alt="Alia Campus" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#150A29]/90 to-[#4C1D95]/60" />
            <div className="relative z-10 font-bn space-y-2">
              <span className="px-3 py-1 rounded-full bg-[#FF8C4B] text-xs font-bold">দাখিল ও আলিম জিপিএ ৫.০০ অর্জন</span>
              <h2 className="text-2xl sm:text-3xl font-bold">ইসলামী জ্ঞান ও আধুনিক বিজ্ঞান-আইসিটি সমন্বিত ক্যাম্পাস</h2>
            </div>
          </div>
        </section>
      );
    }
    return (
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ResultLookupWidget tenantId={tenantId} title="দাখিল / আলিম / ইবতেদায়ি ফলাফল" />
        <AdmitCardWidget tenantId={tenantId} />
      </section>
    );
  }

  // ==================== 6. QAWMI MADRASAH ====================
  if (category === 'qawmi-madrasah') {
    if (layoutNumber === 1) {
      return (
        <section className="rounded-2xl overflow-hidden border-2 border-purple-200 bg-white shadow-sm">
          <div className="bg-[#150A29] text-amber-200 text-center py-2.5 font-bn text-base font-bold">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ — নূরানী, হিফজ, কিতাব (দারসে নেযামী) ও ইফতা বিভাগ
          </div>
          <div className="relative h-60 sm:h-72">
            <img src="/images/websites/hero/qawmi-madrasah.jpg" alt="Qawmi Madrasah" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/85 to-transparent flex items-end p-6 text-white font-bn">
              <h2 className="text-xl sm:text-2xl font-bold">বেফাকুল মাদারিসিল আরাবিয়া বাংলাদেশ (কোড: ৪১২০)</h2>
            </div>
          </div>
        </section>
      );
    }
    if (layoutNumber === 2) {
      return (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-gradient-to-br from-[#150A29] to-[#4C1D95] text-white rounded-2xl p-6">
          <div className="lg:col-span-6 space-y-4 font-bn">
            <span className="px-3 py-1 rounded-full bg-emerald-600 text-xs font-bold">লিল্লাহ বোর্ডিং ও যাকাত স্বচ্ছতা</span>
            <h2 className="text-2xl sm:text-3xl font-bold">১৪২ জন এতিম ও লিল্লাহ ছাত্রের থাকা-খাওয়ার জিম্মাদারি</h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span>মাসিক লিল্লাহ খানা তহবিল লক্ষ্য:</span><span className="font-bold text-amber-300">৮২% সংগৃহীত</span></div>
              <div className="w-full bg-white/20 rounded-full h-2.5"><div className="bg-emerald-400 h-2.5 rounded-full w-[82%]" /></div>
            </div>
            <img src="/images/websites/gallery/mosque-prayer.jpg" alt="Madrasa Mosque" className="w-full h-36 rounded-xl object-cover border border-white/20" />
          </div>
          <div className="lg:col-span-6 text-[#150A29]">
            <BkashDonationWidget tenantId={tenantId} mode="lillah" title="যাকাত, সদকা ও লিল্লাহ বিকাশ বক্স" />
          </div>
        </section>
      );
    }
    // Qawmi Layout 3: Hifz Honor Roll Portraits
    return (
      <section className="bg-white rounded-2xl border-2 border-purple-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bn font-bold text-xl text-[#150A29] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#6D28D9]" /> নবীন হাফেজ সংবর্ধনা (Hifz Honor Roll) ও গেট-পাস
          </h2>
          <span className="font-bn text-xs text-[#6D28D9] bg-[#F3E8FF] px-3 py-1 rounded-full font-bold flex items-center gap-1">
            <DoorOpen className="w-3.5 h-3.5" /> সাক্ষাত: বৃহস্পতিবার ২টা–৫টা
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-bn">
          {[
            { name: 'হাফেজ মুহাম্মদ আবদুল্লাহ', detail: '৩০ পারা • মুমতাজ (৯৬%)', img: '/images/websites/people/student-hifz-1.jpg' },
            { name: 'হাফেজ তারিকুল ইসলাম', detail: '৩০ পারা • মুমতাজ (৯৪%)', img: '/images/websites/people/student-boy-1.jpg' },
            { name: 'মাওলানা ক্বারী মাহমুদুল হাসান', detail: 'প্রধান হিফজ ওস্তাদ', img: '/images/websites/people/ustad-scholar.jpg' },
          ].map((h) => (
            <div key={h.name} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center gap-3">
              <img src={h.img} alt={h.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#6D28D9]" />
              <div>
                <p className="font-bold text-sm text-[#150A29]">{h.name}</p>
                <p className="text-xs text-[#6D28D9]">{h.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ==================== 7. MODERN ISLAMIC ====================
  if (layoutNumber === 1) {
    return (
      <section className="bg-white rounded-2xl border-2 border-purple-200 p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3 font-bn">
          <span className="px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold">এনসিটিবি + নূরানী ও জুনিয়র হিফজ</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#150A29]">কুরআনিক মূল্যবোধ, স্পোকেন ইংলিশ ও আধুনিক বিজ্ঞান</h2>
          <p className="text-sm text-slate-600">তাজবীদসহ কুরআন, দৈনন্দিন মাসনূন দোয়া এবং সাধারণ শিক্ষার সমন্বিত আদর্শ স্কুল ও কেজি মাদরাসা।</p>
        </div>
        <div className="lg:col-span-5 rounded-2xl overflow-hidden h-52 border border-purple-200">
          <img src="/images/websites/hero/modern-islamic.jpg" alt="Modern Islamic School" className="w-full h-full object-cover" />
        </div>
      </section>
    );
  }
  if (layoutNumber === 2) {
    return (
      <section className="bg-gradient-to-r from-[#150A29] to-[#6D28D9] text-white rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-bn">
          <h2 className="text-xl sm:text-2xl font-bold">অভিভাবক ডায়েরি ও দৈনিক হিফজ/সবক লাইভ ফিড</h2>
          <span className="px-3 py-1 rounded-full bg-[#FF8C4B] text-xs font-bold">দৈনিক সালাত ও সবক ট্র্যাকার</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-bn">
          {[
            { s: 'জায়দ ইবনে তারেক', d: 'সূরা আল-মুলক (আয়াত ১-১৫)', st: 'মুমতাজ' },
            { s: 'মারইয়াম আক্তার', d: 'নূরানী কায়েদা পাঠ-০৮', st: 'উত্তম' },
            { s: 'ইব্রাহিম খলিল', d: 'নাযেরা পারা ০৪ (পৃ. ১২-১৪)', st: 'নিয়মিত' },
          ].map((x) => (
            <div key={x.s} className="p-4 rounded-xl bg-white/10 border border-white/15">
              <p className="font-bold text-sm">{x.s}</p>
              <p className="text-xs text-purple-100 mt-1">আজকের সবক: {x.d}</p>
              <span className="inline-block mt-2 px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-200 text-[11px] font-bold">{x.st}</span>
            </div>
          ))}
        </div>
      </section>
    );
  }
  // Modern Islamic Layout 3: Dual-Track Selector + Ustad Portraits
  return (
    <section className="bg-white rounded-2xl border-2 border-purple-200 p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bn font-bold text-xl text-[#150A29]">পছন্দের কারিকুলাম ট্র্যাক নির্বাচন করুন</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTrack('noorani')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bn font-bold ${activeTrack === 'noorani' ? 'bg-[#6D28D9] text-white' : 'bg-[#F3E8FF] text-[#6D28D9]'}`}
          >
            জেনারেল + নূরানী ট্র্যাক
          </button>
          <button
            type="button"
            onClick={() => setActiveTrack('hifz')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bn font-bold ${activeTrack === 'hifz' ? 'bg-[#6D28D9] text-white' : 'bg-[#F3E8FF] text-[#6D28D9]'}`}
          >
            একাডেমিক + পূর্ণাঙ্গ হিফজ ট্র্যাক
          </button>
        </div>
      </div>
      <div className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 font-bn text-sm text-slate-700">
        {activeTrack === 'noorani'
          ? 'নূরানী ও জেনারেল ট্র্যাক: প্লে থেকে ৫ম শ্রেণি পর্যন্ত এনসিটিবি পাঠ্যক্রমের সাথে বিশুদ্ধ তাজবীদ, আমপারা ও স্পোকেন ইংলিশ।'
          : 'পূর্ণাঙ্গ হিফজ ও একাডেমিক ট্র্যাক: ৩ বছরে ৩০ পারা হিফজ সম্পন্ন করার পাশাপাশি বাংলা, ইংরেজি ও গণিতের ভিত্তি মজবুতকরণ।'}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-bn">
        {[
          { name: 'মাওলানা আবদুল জব্বার', role: 'নূরানী ও দ্বীনিয়াত প্রধান', img: '/images/websites/people/ustad-scholar.jpg' },
          { name: 'মিসেস উম্মে সালমা', role: 'কেজি ও আর্লি চাইল্ডহুড', img: '/images/websites/people/teacher-female-1.jpg' },
          { name: 'ক্বারী হাফেজ মাহমুদুল হাসান', role: 'সিনিয়র হিফজ ওস্তাদ', img: '/images/websites/people/principal-male.jpg' },
        ].map((u) => (
          <div key={u.name} className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center gap-3">
            <img src={u.img} alt={u.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#6D28D9]" />
            <div>
              <p className="font-bold text-xs text-[#150A29]">{u.name}</p>
              <p className="text-[11px] text-[#6D28D9]">{u.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    );
  };

  return (
    <EditableRegion panel="hero" fieldId="hero" label="হিরো ব্যানার ও স্লাইডার" position="top-right">
      {renderContent()}
    </EditableRegion>
  );
}
