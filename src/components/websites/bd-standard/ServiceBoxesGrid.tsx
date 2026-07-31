'use client';

import React from 'react';
import {
  Info,
  FileText,
  BookOpen,
  GraduationCap,
  Download,
  Library,
  ArrowRight,
} from 'lucide-react';
import { Lang } from './types';
import { EditableRegion } from '../EditableRegion';

export function ServiceBoxesGrid({ lang }: { lang: Lang }) {
  const boxes = [
    {
      icon: Info,
      titleBn: 'আমাদের সম্পর্কে',
      titleEn: 'About Us',
      links: [
        { bn: 'প্রতিষ্ঠানের ইতিহাস', en: 'Institution History', href: '#stats' },
        { bn: 'এক নজরে পরিচিতি', en: 'At a Glance', href: '#stats' },
        { bn: 'প্রধান শিক্ষকের বাণী', en: "Head's Message", href: '#messages' },
        { bn: 'গভর্নিং বডি / পর্ষদ', en: 'Governing Body', href: '#committee' },
      ],
    },
    {
      icon: FileText,
      titleBn: 'নোটিশ ও আদেশ',
      titleEn: 'Notices & Orders',
      links: [
        { bn: 'ভর্তি বিজ্ঞপ্তি ২০২৬', en: 'Admission Circular 2026', href: '#notices' },
        { bn: 'পরীক্ষার নোটিশ', en: 'Exam Notices', href: '#notices' },
        { bn: 'অফিস আদেশ', en: 'Office Orders', href: '#notices' },
        { bn: 'বৃত্তি ও উপবৃত্তি তথ্য', en: 'Scholarship Info', href: '#notices' },
      ],
    },
    {
      icon: BookOpen,
      titleBn: 'একাডেমিক কার্যক্রম',
      titleEn: 'Academic Activities',
      links: [
        { bn: 'ক্লাস ও পরীক্ষার রুটিন', en: 'Class & Exam Routine', href: '#notices' },
        { bn: 'পাঠ্যক্রম ও সিলেবাস', en: 'Curriculum & Syllabus', href: '#services' },
        { bn: 'একাডেমিক ক্যালেন্ডার', en: 'Academic Calendar', href: '#services' },
        { bn: 'পোশাক বিধি (Dress Code)', en: 'Dress Code Policy', href: '#services' },
      ],
    },
    {
      icon: GraduationCap,
      titleBn: 'শিক্ষার্থী ও ফলাফল',
      titleEn: 'Students & Results',
      links: [
        { bn: 'ছাত্র-ছাত্রীর পরিসংখ্যান', en: 'Student Statistics', href: '#stats' },
        { bn: 'অভ্যন্তরীণ ফলাফল', en: 'Internal Exam Results', href: '#results' },
        { bn: 'বোর্ড পরীক্ষার ফলাফল', en: 'Board Exam Results', href: '#results' },
        { bn: 'প্রশংসাপত্র / টিসি যাচাই', en: 'Certificate / TC Verify', href: '#admit-card' },
      ],
    },
    {
      icon: Download,
      titleBn: 'ফরম ও ডাউনলোড',
      titleEn: 'Forms & Downloads',
      links: [
        { bn: 'অনলাইন ভর্তি ফরম', en: 'Online Admission Form', href: '#admission' },
        { bn: 'প্রবেশপত্র ডাউনলোড', en: 'Admit Card Download', href: '#admit-card' },
        { bn: 'উপবৃত্তি আবেদন ফরম', en: 'Stipend Form', href: '#admission' },
        { bn: 'বেতন পরিশোধ (bKash/Nagad)', en: 'Fee Payment (bKash)', href: '#payment' },
      ],
    },
    {
      icon: Library,
      titleBn: 'সুবিধাসমূহ ও ক্লাব',
      titleEn: 'Facilities & Clubs',
      links: [
        { bn: 'ডিজিটাল ও বিজ্ঞান ল্যাব', en: 'Digital & Science Lab', href: '#gallery' },
        { bn: 'কেন্দ্রীয় লাইব্রেরি', en: 'Central Library', href: '#gallery' },
        { bn: 'বিএনসিসি ও স্কাউটস', en: 'BNCC & Scouts', href: '#gallery' },
        { bn: 'ফটো ও ভিডিও গ্যালারি', en: 'Photo & Video Gallery', href: '#gallery' },
      ],
    },
  ];

  return (
    <EditableRegion panel="services" fieldId="services" label="সেবা ও লিংক বক্স" position="top-right">
      <div id="services" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {boxes.map((box) => {
        const IconComp = box.icon;
        return (
          <div
            key={box.titleEn}
            className="bg-white rounded-2xl border border-purple-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-[#6D28D9] text-white px-4 py-2.5 flex items-center gap-2">
              <IconComp className="w-4 h-4 text-[#FF8C4B]" />
              <h3 className="font-bn font-bold text-sm">
                {lang === 'bn' ? box.titleBn : box.titleEn}
              </h3>
            </div>
            <ul className="p-4 space-y-2.5">
              {box.links.map((l) => (
                <li key={l.en}>
                  <a
                    href={l.href}
                    className="flex items-center gap-2 text-sm font-bn text-slate-700 hover:text-[#6D28D9] transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                    <span>{lang === 'bn' ? l.bn : l.en}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      </div>
    </EditableRegion>
  );
}
