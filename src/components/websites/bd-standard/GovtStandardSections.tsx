'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  Users,
  BarChart3,
  ShieldCheck,
  Image as ImageIcon,
  PhoneCall,
  MapPin,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { Lang, RichWebsiteData } from './types';
import { EditableRegion } from '../EditableRegion';

export function MessagesSection({ data, lang }: { data: RichWebsiteData; lang: Lang }) {
  const { messages } = data;
  return (
    <div id="messages" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Chairman Message */}
      <EditableRegion panel="messages" fieldId="chairmanMsg" label="সভাপতির বাণী" position="top-right">
        <div className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm h-full">
          <div className="bg-[#6D28D9] text-white px-4 py-2.5 font-bn font-bold text-sm flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#FF8C4B]" />
            {lang === 'bn' ? 'সভাপতির বাণী' : "Chairman's Message"}
          </div>
          <div className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center font-bold text-lg shrink-0 overflow-hidden">
                {messages.chairmanPhoto ? (
                  <img src={messages.chairmanPhoto} alt={messages.chairmanNameEn} className="w-full h-full object-cover" />
                ) : (
                  <Users className="w-7 h-7" />
                )}
              </div>
              <div>
                <h4 className="font-bn font-bold text-sm text-[#150A29]">
                  {lang === 'bn' ? messages.chairmanNameBn : messages.chairmanNameEn}
                </h4>
                <p className="font-bn text-xs text-[#6D28D9]">
                  {lang === 'bn' ? messages.chairmanTitleBn : messages.chairmanTitleEn}
                </p>
              </div>
            </div>
            <p className="font-bn text-sm text-slate-700 leading-relaxed">
              {lang === 'bn' ? messages.chairmanMsgBn : messages.chairmanMsgEn}
            </p>
          </div>
        </div>
      </EditableRegion>

      {/* Principal / Head Message */}
      <EditableRegion panel="messages" fieldId="headMsg" label="প্রধান শিক্ষকের বাণী" position="top-right">
        <div className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm h-full">
          <div className="bg-[#5B21B6] text-white px-4 py-2.5 font-bn font-bold text-sm flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#FF8C4B]" />
            {lang === 'bn' ? 'প্রধান শিক্ষক / অধ্যক্ষ / মুহতামিমের বাণী' : "Principal / Head's Message"}
          </div>
          <div className="p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center font-bold text-lg shrink-0 overflow-hidden">
                {messages.headPhoto ? (
                  <img src={messages.headPhoto} alt={messages.headNameEn} className="w-full h-full object-cover" />
                ) : (
                  <Users className="w-7 h-7" />
                )}
              </div>
              <div>
                <h4 className="font-bn font-bold text-sm text-[#150A29]">
                  {lang === 'bn' ? messages.headNameBn : messages.headNameEn}
                </h4>
                <p className="font-bn text-xs text-[#6D28D9]">
                  {lang === 'bn' ? messages.headTitleBn : messages.headTitleEn}
                </p>
                <p className="font-bn text-[11px] text-slate-500">{messages.headQualBn}</p>
              </div>
            </div>
            <p className="font-bn text-sm text-slate-700 leading-relaxed">
              {lang === 'bn' ? messages.headMsgBn : messages.headMsgEn}
            </p>
          </div>
        </div>
      </EditableRegion>
    </div>
  );
}

export function StatsAndResultsBar({ data, lang }: { data: RichWebsiteData; lang: Lang }) {
  const { stats } = data;
  const items = [
    { val: stats.totalStudents, bn: 'মোট শিক্ষার্থী', en: 'Total Students' },
    { val: stats.teachers, bn: 'শিক্ষক ও ওস্তাদ', en: 'Faculty & Staff' },
    { val: stats.classrooms, bn: 'শ্রেণিকক্ষ ও ল্যাব', en: 'Classrooms & Labs' },
    { val: stats.passRate, bn: '২০২৬ পাসের হার', en: '2026 Pass Rate' },
    { val: stats.gpa5Count, bn: 'জিপিএ ৫.০০ / মুমতাজ', en: 'GPA 5.00 / Mumtaz' },
  ];
  return (
    <EditableRegion panel="stats" fieldId="stats" label="২০২৬ পরিসংখ্যান" position="top-right">
      <div id="stats" className="bg-white rounded-2xl border border-purple-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-[#6D28D9]" />
          <h3 className="font-bn font-bold text-base text-[#150A29]">
            {lang === 'bn' ? 'এক নজরে ২০২৬ পরিসংখ্যান ও ফলাফল' : '2026 Statistics & Board Results at a Glance'}
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {items.map((item) => (
            <div key={item.en} className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 text-center">
              <p className="font-bn font-extrabold text-xl text-[#6D28D9]">{item.val}</p>
              <p className="font-bn text-xs text-slate-600 mt-1">{lang === 'bn' ? item.bn : item.en}</p>
            </div>
          ))}
        </div>
      </div>
    </EditableRegion>
  );
}

export function CommitteeAndTeachersSection({ data, lang }: { data: RichWebsiteData; lang: Lang }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <EditableRegion panel="committee" fieldId="committee" label="পরিচালনা পর্ষদ" position="top-right">
        <div id="committee" className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm h-full">
          <div className="bg-[#6D28D9] text-white px-4 py-2.5 font-bn font-bold text-sm">
            {lang === 'bn' ? 'পরিচালনা পর্ষদ / গভর্নিং বডি' : 'Governing Body / Committee'}
          </div>
          <div className="divide-y divide-purple-50 p-3">
            {data.committee.map((m, i) => (
              <div key={i} className="py-2.5 px-2 flex items-center justify-between gap-2 text-xs font-bn">
                <div>
                  <p className="font-bold text-[#150A29]">{m.nameBn}</p>
                  <p className="text-[#6D28D9]">{m.roleBn}</p>
                </div>
                <span className="text-slate-500 font-mono">{m.phone}</span>
              </div>
            ))}
          </div>
        </div>
      </EditableRegion>

      <EditableRegion panel="teachers" fieldId="teachers" label="শিক্ষক ও ওস্তাদ পরিচিতি" position="top-right">
        <div id="teachers" className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm h-full">
          <div className="bg-[#5B21B6] text-white px-4 py-2.5 font-bn font-bold text-sm">
            {lang === 'bn' ? 'শিক্ষক ও কর্মকর্তা পরিচিতি' : 'Teachers & Faculty Directory'}
          </div>
          <div className="divide-y divide-purple-50 p-3">
            {data.teachers.map((t, i) => (
              <div key={i} className="py-2.5 px-2 flex items-center justify-between gap-2 text-xs font-bn">
                <div>
                  <p className="font-bold text-[#150A29]">{t.nameBn}</p>
                  <p className="text-slate-600">{t.designationBn} • {t.subjectBn}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#F3E8FF] text-[#6D28D9] font-semibold">{t.mpo}</span>
              </div>
            ))}
          </div>
        </div>
      </EditableRegion>
    </div>
  );
}

export function ApaCitizenCharterSection({ lang }: { lang: Lang }) {
  return (
    <EditableRegion panel="services" fieldId="apaCharter" label="সিটিজেন চার্টার" position="top-right">
      <div id="apa-charter" className="bg-white rounded-2xl border border-purple-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-[#6D28D9]" />
          <h3 className="font-bn font-bold text-base text-[#150A29]">
            {lang === 'bn'
              ? 'বার্ষিক কর্মসম্পাদন চুক্তি (APA) ও নাগরিক সনদ (Citizen Charter)'
              : 'Annual Performance Agreement (APA) & Citizen Charter'}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-bn">
          <div className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100">
            <p className="font-bold text-[#6D28D9]">১. প্রশংসাপত্র / টিসি প্রদান</p>
            <p className="text-slate-600 mt-1">আবেদনের ১–২ কর্মদিবসের মধ্যে ডিজিটাল কিউআর সনদ প্রদান।</p>
          </div>
          <div className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100">
            <p className="font-bold text-[#6D28D9]">২. ভর্তি ও ফলাফল স্বচ্ছতা</p>
            <p className="text-slate-600 mt-1">সরকারি ডিজিটাল লটারি ও অনলাইন মেধাতালিকা অনুসরণ।</p>
          </div>
          <div className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100">
            <p className="font-bold text-[#6D28D9]">৩. অভিযোগ প্রতিকার ব্যবস্থা</p>
            <p className="text-slate-600 mt-1">অভিযোগ দাখিলের ৪৮ ঘণ্টার মধ্যে প্রধান শিক্ষক কর্তৃক নিষ্পত্তি।</p>
          </div>
        </div>
      </div>
    </EditableRegion>
  );
}

export function PhotoGallerySection({ lang }: { lang: Lang }) {
  const photos = [
    { src: '/images/websites/gallery/science-lab.jpg', bn: 'আধুনিক বিজ্ঞান গবেষণাগার', en: 'Science Research Lab' },
    { src: '/images/websites/gallery/ict-lab.jpg', bn: 'শেখ রাসেল ডিজিটাল ল্যাব', en: 'Digital ICT & Robotics Lab' },
    { src: '/images/websites/gallery/library-study.jpg', bn: 'কেন্দ্রীয় একাডেমিক লাইব্রেরি', en: 'Central Academic Library' },
    { src: '/images/websites/gallery/sports-day.jpg', bn: 'বার্ষিক ক্রীড়া ও মাঠ', en: 'Annual Sports & Campus' },
    { src: '/images/websites/gallery/prize-giving.jpg', bn: 'পুরস্কার বিতরণী ও সংবর্ধনা', en: 'Prize Giving Ceremony' },
    { src: '/images/websites/gallery/cultural-event.jpg', bn: 'সাংস্কৃতিক অনুষ্ঠান', en: 'Cultural Program' },
    { src: '/images/websites/gallery/scouts-bncc.jpg', bn: 'বিএনসিসি ও স্কাউটস', en: 'BNCC & Scouts Parade' },
    { src: '/images/websites/gallery/mosque-prayer.jpg', bn: 'ক্যাম্পাস মসজিদ ও নৈতিক শিক্ষা', en: 'Campus Mosque & Moral Care' },
  ];
  return (
    <EditableRegion panel="gallery" fieldId="gallery" label="ফটো গ্যালারি" position="top-right">
      <div id="gallery" className="bg-white rounded-2xl border border-purple-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <ImageIcon className="w-5 h-5 text-[#6D28D9]" />
          <h3 className="font-bn font-bold text-base text-[#150A29]">
            {lang === 'bn' ? 'ফটো ও ক্যাম্পাস গ্যালারি' : 'Photo & Campus Gallery'}
          </h3>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((p) => (
            <div
              key={p.src}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] border border-purple-100 shadow-sm bg-slate-100"
            >
              <img
                src={p.src}
                alt={lang === 'bn' ? p.bn : p.en}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150A29]/85 via-transparent to-transparent flex items-end p-3">
                <p className="font-bn text-xs font-bold text-white leading-snug">{lang === 'bn' ? p.bn : p.en}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </EditableRegion>
  );
}

export function ContactComplaintSection({ data, lang }: { data: RichWebsiteData; lang: Lang }) {
  const [sent, setSent] = useState(false);
  return (
    <EditableRegion panel="footer" fieldId="contact" label="যোগাযোগ ও অভিযোগ বক্স" position="top-right">
      <div id="contact" className="bg-white rounded-2xl border border-purple-200 p-6 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="font-bn font-bold text-lg text-[#150A29]">
            {lang === 'bn' ? 'যোগাযোগ ও অবস্থান' : 'Contact & Campus Location'}
          </h3>
          <p className="font-bn text-sm text-slate-700 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#6D28D9] shrink-0" />
            {lang === 'bn' ? data.identity.upazilaDistrictBn : data.identity.upazilaDistrictEn}
          </p>
          <p className="font-bn text-sm text-slate-700 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#6D28D9] shrink-0" />
            {data.identity.hotline}
          </p>
          <p className="text-xs text-slate-500">{data.identity.email}</p>
        </div>

        <div>
          <h3 className="font-bn font-bold text-base text-[#150A29] mb-2">
            {lang === 'bn' ? 'মতামত ও অভিযোগ বক্স' : 'Feedback & Grievance Box'}
          </h3>
          {sent ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bn flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              আপনার মতামত/অভিযোগ সফলভাবে গৃহীত হয়েছে।
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-2.5"
            >
              <input
                type="text"
                required
                placeholder={lang === 'bn' ? 'আপনার নাম ও মোবাইল নম্বর' : 'Your Name & Mobile'}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bn"
              />
              <textarea
                rows={2}
                required
                placeholder={lang === 'bn' ? 'আপনার মতামত বা অভিযোগ লিখুন...' : 'Write your message or feedback...'}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-bn"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-semibold inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                {lang === 'bn' ? 'প্রেরণ করুন' : 'Submit Feedback'}
              </button>
            </form>
          )}
        </div>
      </div>
    </EditableRegion>
  );
}

export function GovtStandardFooter({ data, lang }: { data: RichWebsiteData; lang: Lang }) {
  return (
    <EditableRegion panel="footer" fieldId="footer" label="ফুটার ও সোশ্যাল লিংক" position="top-right">
      <footer className="bg-[#150A29] text-slate-200 pt-10 pb-6 border-t-4 border-[#6D28D9] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-purple-900/50">
            <div>
              <h4 className="font-bn font-bold text-base text-white">
                {lang === 'bn' ? data.identity.nameBn : data.identity.nameEn}
              </h4>
              <p className="font-bn text-xs text-purple-300 mt-1">
                {lang === 'bn' ? data.identity.upazilaDistrictBn : data.identity.upazilaDistrictEn}
              </p>
              <p className="text-xs text-slate-400 mt-2">EIIN: {data.identity.eiin} • {data.identity.instituteCode}</p>
            </div>
            <div className="text-xs font-bn space-y-1.5">
              <p className="font-bold text-purple-300 uppercase">{lang === 'bn' ? 'গুরুত্বপূর্ণ পোর্টাল' : 'Important Portals'}</p>
              <p><a href="https://moedu.gov.bd" target="_blank" rel="noopener noreferrer" className="hover:text-white">শিক্ষা মন্ত্রণালয় (moedu.gov.bd)</a></p>
              <p><a href="https://bise-ctg.portal.gov.bd" target="_blank" rel="noopener noreferrer" className="hover:text-white">চট্টগ্রাম শিক্ষা বোর্ড (bise-ctg.portal.gov.bd)</a></p>
              <p><a href="https://bmeb.gov.bd" target="_blank" rel="noopener noreferrer" className="hover:text-white">মাদ্রাসা শিক্ষা বোর্ড (bmeb.gov.bd)</a></p>
            </div>
            <div className="text-xs font-bn space-y-1.5">
              <p className="font-bold text-purple-300 uppercase">{lang === 'bn' ? 'যোগাযোগ' : 'Helpline'}</p>
              <p>{data.identity.hotline}</p>
              <p>{data.identity.email}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-center md:text-left">
            <p className="text-slate-400">
              © {new Date().getFullYear()} {data.identity.nameBn}
            </p>
            <p className="font-bn text-purple-200 font-semibold">
              কারিগরি সহায়তায়: এডুঅঙ্গন (EduAngon) | Technical Partner: Mehedi IT Solution (mehediit.com) | WhatsApp Support: 01788326333
            </p>
          </div>
        </div>
      </footer>
    </EditableRegion>
  );
}
