'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Trophy,
  Award,
  CheckCircle2,
  BookOpen,
  HeartHandshake,
  ScanLine,
  Users,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  OnlineAdmissionWidget,
  ResultLookupWidget,
  AdmitCardWidget,
  BkashDonationWidget,
} from '../WebsiteShared';
import { Lang, resolveWebsiteData } from './types';
import { GovtTopUtilityBar } from './GovtTopUtilityBar';
import { OfficialGovtBannerHeader } from './OfficialGovtBannerHeader';
import { BilingualNavMenu } from './BilingualNavMenu';
import { OfficialNoticeBoardWidget } from './OfficialNoticeBoardWidget';
import { GovtAndBoardLinksSidebar } from './GovtAndBoardLinksSidebar';
import { ServiceBoxesGrid } from './ServiceBoxesGrid';
import {
  MessagesSection,
  StatsAndResultsBar,
  CommitteeAndTeachersSection,
  ApaCitizenCharterSection,
  PhotoGallerySection,
  ContactComplaintSection,
  GovtStandardFooter,
} from './GovtStandardSections';

interface BdPortalTemplateProps extends WebsiteTemplateProps {
  category:
    | 'kg-school'
    | 'high-school'
    | 'college'
    | 'coaching'
    | 'alia-madrasah'
    | 'qawmi-madrasah'
    | 'modern-islamic';
  layoutNumber: 1 | 2 | 3;
}

function CategorySpotlight({
  category,
  layoutNumber,
  lang,
}: {
  category: BdPortalTemplateProps['category'];
  layoutNumber: 1 | 2 | 3;
  lang: Lang;
}) {
  const [childAge, setChildAge] = useState(4);

  const getEligibility = (age: number) => {
    if (age <= 3) return lang === 'bn' ? 'প্লে গ্রুপ (৩+ বছর)' : 'Play Group (3+ Years)';
    if (age === 4) return lang === 'bn' ? 'নার্সারি (৪+ বছর)' : 'Nursery (4+ Years)';
    if (age === 5) return lang === 'bn' ? 'কেজি / প্রাক-প্রাথমিক (৫+ বছর)' : 'Kindergarten / KG (5+ Years)';
    return lang === 'bn' ? `প্রাথমিক শ্রেণি (${age - 5}ম শ্রেণি)` : `Primary Grade (Class ${age - 5})`;
  };

  if (category === 'kg-school') {
    return (
      <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bn font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'শিশুবান্ধব ও সিসিটিভি নিয়ন্ত্রিত ক্যাম্পাস' : 'CCTV Secured Child-Friendly Campus'}
          </span>
          <h2 className="font-bn font-bold text-xl sm:text-2xl text-[#150A29]">
            {lang === 'bn'
              ? 'প্লে, নার্সারি ও কেজি বিভাগে ২০২৬ শিক্ষাবর্ষে ভর্তি চলছে'
              : 'Play, Nursery & KG Admissions Open for 2026'}
          </h2>
          <p className="font-bn text-sm text-slate-600">
            {lang === 'bn'
              ? 'মাল্টিমিডিয়া স্মার্ট ক্লাসরুম, স্পোকেন ইংলিশ ও নৈতিক শিক্ষার মাধ্যমে শিশুর পরিপূর্ণ বিকাশ।'
              : 'Complete child development with smart classrooms, spoken English, and moral etiquette.'}
          </p>
        </div>
        <div className="lg:col-span-5 bg-[#F8F7FC] rounded-xl border border-purple-100 p-4 space-y-3">
          <p className="font-bn font-bold text-sm text-[#150A29]">
            {lang === 'bn' ? `সন্তানের বয়স যাচাই: ${childAge} বছর` : `Check Grade Eligibility: ${childAge} Years`}
          </p>
          <input
            type="range"
            min={3}
            max={10}
            value={childAge}
            onChange={(e) => setChildAge(Number(e.target.value))}
            className="w-full accent-[#6D28D9]"
          />
          <div className="p-2.5 rounded-lg bg-[#F3E8FF] text-[#6D28D9] font-bn text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {getEligibility(childAge)}
          </div>
        </div>
      </div>
    );
  }

  if (category === 'high-school' || category === 'alia-madrasah') {
    const isAlia = category === 'alia-madrasah';
    const toppers = isAlia
      ? [
          { name: 'আবদুল্লাহ আল মামুন', exam: 'দাখিল বিজ্ঞান • জিপিএ ৫.০০', merit: 'বোর্ড মেধায় ২য়' },
          { name: 'ফাতেমা তুজ জোহরা', exam: 'আলিম সাধারণ • জিপিএ ৫.০০', merit: 'বোর্ড মেধায় ৬ষ্ঠ' },
          { name: 'নাজমুল হোসেন', exam: 'দাখিল সাধারণ • জিপিএ ৫.০০', merit: 'গোল্ডেন এ+' },
        ]
      : [
          { name: 'তাসনিম তাবাসসুম', exam: 'এসএসসি বিজ্ঞান • জিপিএ ৫.০০', merit: 'চট্টগ্রাম বোর্ড ৫ম' },
          { name: 'রাকিবুল হাসান', exam: 'এসএসসি বিজ্ঞান • জিপিএ ৫.০০', merit: 'গোল্ডেন এ+' },
          { name: 'সুমাইয়া আক্তার', exam: 'এসএসসি ব্যবসায় শিক্ষা • জিপিএ ৫.০০', merit: 'বোর্ড বৃত্তিপ্রাপ্ত' },
        ];

    return (
      <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#6D28D9]" />
            {isAlia
              ? lang === 'bn'
                ? 'দাখিল ও আলিম ২০২৬ বোর্ড মেধাতালিকা (BMEB)'
                : 'Dakhil & Alim 2026 Board Merit Wall'
              : lang === 'bn'
                ? 'এসএসসি ২০২৬ চট্টগ্রাম বোর্ড মেধাতালিকা'
                : 'SSC 2026 Chattogram Board Toppers'}
          </h2>
          <span className="px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bn font-bold">
            {layoutNumber === 2 ? (lang === 'bn' ? 'সেরা অর্জন' : 'Top Achievers') : '২০২৬ ফলাফল'}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {toppers.map((t) => (
            <div key={t.name} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center gap-3">
              <Award className="w-8 h-8 text-[#6D28D9] shrink-0" />
              <div className="font-bn">
                <p className="font-bold text-sm text-[#150A29]">{t.name}</p>
                <p className="text-xs text-slate-600">{t.exam}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                  {t.merit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'college') {
    const seats = [
      { bn: 'একাদশ বিজ্ঞান (প্রভাতি ও দিবা)', en: 'HSC Science', count: '৪৫০ আসন', gpa: 'জিপিএ ৪.৫০' },
      { bn: 'একাদশ ব্যবসায় শিক্ষা', en: 'HSC Business Studies', count: '৩০০ আসন', gpa: 'জিপিএ ৩.৫০' },
      { bn: 'একাদশ মানবিক বিভাগ', en: 'HSC Humanities', count: '২৫০ আসন', gpa: 'জিপিএ ৩.০০' },
      { bn: 'অনার্স ও ডিগ্রি (জাতীয় বিশ্ব.)', en: 'NU Honours & Degree', count: '৪০০ আসন', gpa: 'মেধাতালিকা' },
    ];
    return (
      <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm space-y-4">
        <h2 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2">
          <Users className="w-5 h-5 text-[#6D28D9]" />
          {lang === 'bn' ? 'একাদশ ও অনার্স ২০২৬-২৭ আসন সংখ্যা ও বিভাগ' : 'HSC XI & NU Honours 2026-27 Seat Capacity'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {seats.map((s) => (
            <div key={s.en} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 font-bn">
              <p className="font-bold text-sm text-[#150A29]">{lang === 'bn' ? s.bn : s.en}</p>
              <p className="text-xl font-extrabold text-[#6D28D9] mt-1">{s.count}</p>
              <p className="text-xs text-slate-500 mt-0.5">ন্যূনতম: {s.gpa}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'coaching') {
    const batches = [
      { bn: 'মেডিকেল ও ডেন্টাল ইনটেনসিভ ব্যাচ ২০২৬', fee: '৳ ১৮,৫০০', detail: 'সাপ্তাহিক ১০০-নম্বর ওএমআর (-০.২৫ নেগেটিভ)' },
      { bn: 'বুয়েট ও ইঞ্জিনিয়ারিং স্পেশাল ব্যাচ', fee: '৳ ২২,০০০', detail: 'লিখিত + এমসিকিউ ও কনসেপ্ট বুক' },
      { bn: 'ঢাবি ও চবি ‘ক/খ’ ইউনিট ভর্তি ব্যাচ', fee: '৳ ১২,০০০', detail: 'সেন্ট্রাল মেরিট র‍্যাঙ্ক ও গার্ডিয়ান এসএমএস' },
    ];
    return (
      <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2">
            <ScanLine className="w-5 h-5 text-[#6D28D9]" />
            {lang === 'bn' ? 'চলমান ভর্তি প্রস্তুতি ব্যাচ ও ওএমআর মেরিট সিস্টেম' : 'Running Admission Batches & OMR System'}
          </h2>
          <span className="inline-flex items-center gap-1 text-xs font-bn text-[#6D28D9] bg-[#F3E8FF] px-3 py-1 rounded-full font-bold">
            <MapPin className="w-3.5 h-3.5" /> চকবাজার • জিইসি • হালিশহর শাখা
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {batches.map((b) => (
            <div key={b.bn} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 font-bn space-y-1.5">
              <p className="font-bold text-sm text-[#150A29]">{b.bn}</p>
              <p className="text-lg font-extrabold text-[#6D28D9]">{b.fee}</p>
              <p className="text-xs text-slate-600">{b.detail}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'qawmi-madrasah') {
    return (
      <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm space-y-4">
        <h2 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#6D28D9]" />
          {lang === 'bn'
            ? 'দারসে নেযামী বিভাগসমূহ, বেফাক ও লিল্লাহ বোর্ডিং'
            : 'Dars-e-Nizami Departments, Befaq & Lillah Boarding'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-bn">
          {[
            { title: 'নূরানী ও নাযেরা বিভাগ', desc: 'বিশুদ্ধ তাজবীদসহ কুরআন ও প্রাথমিক দ্বীনিয়াত' },
            { title: 'হিফজুল কুরআন (৩০ পারা)', desc: 'দৈনিক সবক, সবক পাড়া ও আম্মুখতা তদারকি' },
            { title: 'কিতাব বিভাগ (দাওরায়ে হাদীস)', desc: 'বেফাকুল মাদারিস সিলেবাস অনুযায়ী পাঠদান' },
            { title: 'এতিম ও লিল্লাহ বোর্ডিং', desc: '১৪২ জন এতিম শিক্ষার্থীর সম্পূর্ণ ফ্রি আবাসন ও খানা' },
          ].map((d) => (
            <div key={d.title} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
              <p className="font-bold text-sm text-[#6D28D9]">{d.title}</p>
              <p className="text-xs text-slate-600 mt-1">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // modern-islamic
  return (
    <div className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm space-y-4">
      <h2 className="font-bn font-bold text-lg text-[#150A29] flex items-center gap-2">
        <HeartHandshake className="w-5 h-5 text-[#6D28D9]" />
        {lang === 'bn'
          ? 'নূরানী তাজবীদ, জুনিয়র হিফজ ও আধুনিক এনসিটিবি সমন্বিত কারিকুলাম'
          : 'Integrated Noorani Tajweed, Junior Hifz & NCTB Curriculum'}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-bn">
        {[
          { student: 'জায়দ ইবনে তারেক (জুনিয়র হিফজ)', sabaq: 'সূরা আল-মুলক (আয়াত ১-১৫)', status: 'মুমতাজ' },
          { student: 'মারইয়াম আক্তার (নূরানী কেজি)', sabaq: 'মাখরাজ ও তাশদীদ পাঠ-০৮', status: 'উত্তম' },
          { student: 'ইব্রাহিম খলিল (নাযেরা)', sabaq: 'পারা ০৪, পৃষ্ঠা ১২-১৪', status: 'নিয়মিত' },
        ].map((h) => (
          <div key={h.student} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
            <p className="font-bold text-sm text-[#150A29]">{h.student}</p>
            <p className="text-xs text-slate-600 mt-1">আজকের সবক: {h.sabaq}</p>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[11px] font-bold">
              মূল্যায়ন: {h.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BdPortalTemplate({
  config,
  notices,
  sections,
  category,
  layoutNumber,
}: BdPortalTemplateProps) {
  const [lang, setLang] = useState<Lang>('bn');
  const data = resolveWebsiteData(config, notices, sections);

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <GovtTopUtilityBar identity={data.identity} lang={lang} onToggleLang={setLang} />
      <OfficialGovtBannerHeader identity={data.identity} notices={data.notices} lang={lang} />
      <BilingualNavMenu lang={lang} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Layout 2 Modern Hero Showcase Banner */}
        {layoutNumber === 2 && (
          <section className="rounded-2xl bg-gradient-to-br from-[#150A29] via-[#4C1D95] to-[#6D28D9] text-white p-6 sm:p-10 shadow-md flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bn font-bold">
                <ShieldCheck className="w-4 h-4 text-[#FF8C4B]" />
                {lang === 'bn' ? 'আধুনিক ডিজিটাল ক্যাম্পাস ও অর্জন' : 'Modern Digital Campus Showcase'}
              </span>
              <h2 className="font-bn font-bold text-2xl sm:text-4xl leading-snug">
                {lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}
              </h2>
              <p className="font-bn text-sm sm:text-base text-purple-100">
                {lang === 'bn' ? data.identity.sloganBn : data.identity.sloganEn}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0 w-full lg:w-auto">
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 text-center">
                <p className="font-bn font-extrabold text-2xl text-[#FF8C4B]">{data.stats.passRate}</p>
                <p className="font-bn text-xs text-purple-100">{lang === 'bn' ? '২০২৬ পাসের হার' : '2026 Pass Rate'}</p>
              </div>
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 text-center">
                <p className="font-bn font-extrabold text-2xl text-emerald-300">{data.stats.gpa5Count}</p>
                <p className="font-bn text-xs text-purple-100">{lang === 'bn' ? 'জিপিএ ৫.০০ / মুমতাজ' : 'GPA 5.00 / Top'}</p>
              </div>
            </div>
          </section>
        )}

        {/* Main 12-Col BD Govt Portal Grid (8 Left + 4 Right Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <OfficialNoticeBoardWidget notices={data.notices} lang={lang} />
            <CategorySpotlight category={category} layoutNumber={layoutNumber} lang={lang} />
            <MessagesSection data={data} lang={lang} />
            {layoutNumber === 1 && <ServiceBoxesGrid lang={lang} />}
            <StatsAndResultsBar data={data} lang={lang} />
            <CommitteeAndTeachersSection data={data} lang={lang} />
            {data.toggles.apaCharter && <ApaCitizenCharterSection lang={lang} />}
            {data.toggles.gallery && <PhotoGallerySection lang={lang} />}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <GovtAndBoardLinksSidebar
              lang={lang}
              showGovtLinks={data.toggles.govtLinks}
              showEmergency={data.toggles.emergencyBanner}
              customLinks={data.customLinks}
            />
          </aside>
        </div>

        {/* Interactive D1 Forms (Online Admission, Results, Admit Card, bKash/Zakat) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {data.toggles.onlineAdmission && (
            <OnlineAdmissionWidget
              tenantId={config.tenant_id}
              title={lang === 'bn' ? 'অনলাইন ভর্তি আবেদন ২০২৬' : 'Online Admission Application 2026'}
              titleBn="সরাসরি ক্লাউডফ্লেয়ার ডি১ ডাটাবেসে সংরক্ষিত"
            />
          )}
          {data.toggles.resultLookup && (
            <ResultLookupWidget
              tenantId={config.tenant_id}
              title={lang === 'bn' ? 'পরীক্ষা ও ওএমআর ফলাফল অনুসন্ধান' : 'Exam & OMR Result Lookup'}
              titleBn="রোল নম্বর দিয়ে তাৎক্ষণিক মার্কশিট দেখুন"
            />
          )}
          <AdmitCardWidget tenantId={config.tenant_id} />
          <BkashDonationWidget
            tenantId={config.tenant_id}
            mode={data.toggles.zakatBox ? 'lillah' : 'tuition'}
            title={
              data.toggles.zakatBox
                ? lang === 'bn'
                  ? 'যাকাত, সদকা ও লিল্লাহ বোর্ডিং অনুদান'
                  : 'Zakat, Sadaqah & Lillah Boarding Donation'
                : lang === 'bn'
                  ? 'বিকাশে মাসিক বেতন ও পরীক্ষার ফি পরিশোধ'
                  : 'bKash Monthly Tuition & Exam Fee'
            }
          />
        </div>

        <ContactComplaintSection data={data} lang={lang} />
      </main>

      <GovtStandardFooter data={data} lang={lang} />
    </div>
  );
}
