import React from 'react';
import { WebsiteTemplateProps } from '@/components/websites/WebsiteShared';

import KgSchoolLayout1 from '@/components/websites/kg-school/Layout1';
import KgSchoolLayout2 from '@/components/websites/kg-school/Layout2';
import KgSchoolLayout3 from '@/components/websites/kg-school/Layout3';

import HighSchoolLayout1 from '@/components/websites/high-school/Layout1';
import HighSchoolLayout2 from '@/components/websites/high-school/Layout2';
import HighSchoolLayout3 from '@/components/websites/high-school/Layout3';

import CollegeLayout1 from '@/components/websites/college/Layout1';
import CollegeLayout2 from '@/components/websites/college/Layout2';
import CollegeLayout3 from '@/components/websites/college/Layout3';

import CoachingLayout1 from '@/components/websites/coaching/Layout1';
import CoachingLayout2 from '@/components/websites/coaching/Layout2';
import CoachingLayout3 from '@/components/websites/coaching/Layout3';

import AliaMadrasahLayout1 from '@/components/websites/alia-madrasah/Layout1';
import AliaMadrasahLayout2 from '@/components/websites/alia-madrasah/Layout2';
import AliaMadrasahLayout3 from '@/components/websites/alia-madrasah/Layout3';

import QawmiMadrasahLayout1 from '@/components/websites/qawmi-madrasah/Layout1';
import QawmiMadrasahLayout2 from '@/components/websites/qawmi-madrasah/Layout2';
import QawmiMadrasahLayout3 from '@/components/websites/qawmi-madrasah/Layout3';

import ModernIslamicLayout1 from '@/components/websites/modern-islamic/Layout1';
import ModernIslamicLayout2 from '@/components/websites/modern-islamic/Layout2';
import ModernIslamicLayout3 from '@/components/websites/modern-islamic/Layout3';

export type WebsiteCategory =
  | 'kg-school'
  | 'high-school'
  | 'college'
  | 'coaching'
  | 'alia-madrasah'
  | 'qawmi-madrasah'
  | 'modern-islamic';

export interface WebsiteCategoryMeta {
  id: WebsiteCategory;
  label: string;
  labelBn: string;
  edition: 'school' | 'madrasa' | 'coaching';
}

export interface WebsiteTemplateMeta {
  id: string;
  category: WebsiteCategory;
  layoutNumber: 1 | 2 | 3;
  title: string;
  banglaTitle: string;
  description: string;
  component: React.ComponentType<WebsiteTemplateProps>;
}

export const WEBSITE_CATEGORIES: WebsiteCategoryMeta[] = [
  { id: 'kg-school', label: 'KG / Kindergarten School', labelBn: 'কিন্ডারগার্টেন স্কুল', edition: 'school' },
  { id: 'high-school', label: 'High School (NCTB)', labelBn: 'হাই স্কুল (এনসিটিবি)', edition: 'school' },
  { id: 'college', label: 'College (HSC / NU)', labelBn: 'কলেজ (এইচএসসি / অনার্স)', edition: 'school' },
  { id: 'coaching', label: 'Coaching & Admission Center', labelBn: 'কোচিং ও ভর্তি প্রস্তুতি', edition: 'coaching' },
  { id: 'alia-madrasah', label: 'Alia Madrasah (BMEB)', labelBn: 'আলিয়া মাদরাসা (বিএমইবি)', edition: 'madrasa' },
  { id: 'qawmi-madrasah', label: 'Qawmi Madrasah (Befaq)', labelBn: 'কওমি মাদরাসা (বেফাক)', edition: 'madrasa' },
  { id: 'modern-islamic', label: 'Modern Islamic / KG Madrasah', labelBn: 'মডার্ন ইসলামিক / কেজি মাদরাসা', edition: 'madrasa' },
];

export const WEBSITE_TEMPLATES: WebsiteTemplateMeta[] = [
  // Category 1: KG School
  {
    id: 'kg-school-1',
    category: 'kg-school',
    layoutNumber: 1,
    title: 'Safe Campus & Early Learning Home',
    banglaTitle: 'নিরাপদ ক্যাম্পাস ও প্রাক-প্রাথমিক হোম',
    description: 'CCTV highlights, 4-card early development pillars, notices, and live admission sync.',
    component: KgSchoolLayout1,
  },
  {
    id: 'kg-school-2',
    category: 'kg-school',
    layoutNumber: 2,
    title: 'Campus Spotlight & Bangla Polished',
    banglaTitle: 'শিশুবান্ধব ক্যাম্পাস স্পটলাইট',
    description: 'Bangla-first hero spotlight, headmaster message, notice board, and bKash tuition.',
    component: KgSchoolLayout2,
  },
  {
    id: 'kg-school-3',
    category: 'kg-school',
    layoutNumber: 3,
    title: 'Interactive Admission & Parent Portal',
    banglaTitle: 'ইন্টারঅ্যাক্টিভ ভর্তি ও অভিভাবক পোর্টাল',
    description: 'Grade age-eligibility slider, 3-step admission guide, FAQ, and digital admit card.',
    component: KgSchoolLayout3,
  },

  // Category 2: High School NCTB
  {
    id: 'high-school-1',
    category: 'high-school',
    layoutNumber: 1,
    title: 'Official NCTB & EIIN Board Portal',
    banglaTitle: 'অফিশিয়াল এনসিটিবি ও ইআইআইএন পোর্টাল',
    description: 'Classic govt & board standard layout with scrolling ticker, messages, and e-services.',
    component: HighSchoolLayout1,
  },
  {
    id: 'high-school-2',
    category: 'high-school',
    layoutNumber: 2,
    title: 'Modern Campus & SSC Achievement',
    banglaTitle: 'আধুনিক ক্যাম্পাস ও এসএসসি মেধাতালিকা',
    description: 'SSC GPA 5.00 toppers merit wall, science/ICT labs showcase, and result lookup.',
    component: HighSchoolLayout2,
  },
  {
    id: 'high-school-3',
    category: 'high-school',
    layoutNumber: 3,
    title: 'Self-Service Student & Guardian Portal',
    banglaTitle: 'স্টুডেন্ট ও গার্ডিয়ান সেলফ-সার্ভিস',
    description: 'All-in-one admission, routine PDFs, due-locked admit card, and bKash fee gateway.',
    component: HighSchoolLayout3,
  },

  // Category 3: College HSC / NU
  {
    id: 'college-1',
    category: 'college',
    layoutNumber: 1,
    title: 'Official HSC & NU Board Portal',
    banglaTitle: 'অফিশিয়াল এইচএসসি ও জাতীয় বিশ্ববিদ্যালয় পোর্টাল',
    description: 'Faculty & department directory, Principal/VP messages, and at-a-glance stats.',
    component: CollegeLayout1,
  },
  {
    id: 'college-2',
    category: 'college',
    layoutNumber: 2,
    title: 'Modern Campus & Honours Showcase',
    banglaTitle: 'মডার্ন ক্যাম্পাস ও অনার্স সাফল্য',
    description: 'ICT & robotics lab highlights, HSC/Honours merit achievers, and campus seminars.',
    component: CollegeLayout2,
  },
  {
    id: 'college-3',
    category: 'college',
    layoutNumber: 3,
    title: 'Digital XI Admission & Self-Service',
    banglaTitle: 'ডিজিটাল একাদশ ভর্তি ও স্টুডেন্ট পোর্টাল',
    description: 'Group seat capacity & quota tracker, online XI admission, and bKash college fee.',
    component: CollegeLayout3,
  },

  // Category 4: Coaching & Admission
  {
    id: 'coaching-1',
    category: 'coaching',
    layoutNumber: 1,
    title: 'DMC, BUET & DU Admission Flagship',
    banglaTitle: 'মেডিকেল, ইঞ্জিনিয়ারিং ও ভার্সিটি ফ্ল্যাগশিপ',
    description: 'Running batch catalog, Hall of Fame rankers, and instant batch enrollment.',
    component: CoachingLayout1,
  },
  {
    id: 'coaching-2',
    category: 'coaching',
    layoutNumber: 2,
    title: 'Live OMR Result & Central Merit Portal',
    banglaTitle: 'লাইভ ওএমআর ফলাফল ও কেন্দ্রীয় মেধাতালিকা',
    description: 'OMR negative-marking terminal, model test routines, and branch seat availability.',
    component: CoachingLayout2,
  },
  {
    id: 'coaching-3',
    category: 'coaching',
    layoutNumber: 3,
    title: 'Course Catalog & Free Orientation',
    banglaTitle: 'কোর্স ক্যাটালগ ও ফ্রি ওরিয়েন্টেশন',
    description: 'Free demo class booking, lecture sheet highlights, and nationwide branch directory.',
    component: CoachingLayout3,
  },

  // Category 5: Alia Madrasah BMEB
  {
    id: 'alia-madrasah-1',
    category: 'alia-madrasah',
    layoutNumber: 1,
    title: 'Official BMEB & EIIN Board Portal',
    banglaTitle: 'অফিশিয়াল বিএমইবি ও ইআইআইএন পোর্টাল',
    description: 'Ebtedayi to Kamil department grid, Principal/Chairman messages, and BMEB links.',
    component: AliaMadrasahLayout1,
  },
  {
    id: 'alia-madrasah-2',
    category: 'alia-madrasah',
    layoutNumber: 2,
    title: 'Dakhil & Alim Achievement Showcase',
    banglaTitle: 'দাখিল ও আলিম বোর্ড সাফল্য',
    description: 'Board merit toppers wall, modern ICT/Islamic showcase, and result verification.',
    component: AliaMadrasahLayout2,
  },
  {
    id: 'alia-madrasah-3',
    category: 'alia-madrasah',
    layoutNumber: 3,
    title: 'Alia Self-Service Student Portal',
    banglaTitle: 'আলিয়া স্টুডেন্ট ও গার্ডিয়ান পোর্টাল',
    description: 'Online admission & quota, class routine downloads, and bKash mahana payments.',
    component: AliaMadrasahLayout3,
  },

  // Category 6: Qawmi Madrasah Befaq
  {
    id: 'qawmi-madrasah-1',
    category: 'qawmi-madrasah',
    layoutNumber: 1,
    title: 'Traditional Dars-e-Nizami & Befaq',
    banglaTitle: 'ঐতিহ্যবাহী দারসে নেযামী ও বেফাক পোর্টাল',
    description: 'Noorani, Hifz, Kitab & Ifta departments, Muhtamim note, and Lillah fund box.',
    component: QawmiMadrasahLayout1,
  },
  {
    id: 'qawmi-madrasah-2',
    category: 'qawmi-madrasah',
    layoutNumber: 2,
    title: 'Residential Lillah & Zakat Transparency',
    banglaTitle: 'আবাসিক লিল্লাহ বোর্ডিং ও যাকাত স্বচ্ছতা',
    description: 'Instant Zakat/Sadaqah bKash box, Abashik Khana mess expenses, and patron honor roll.',
    component: QawmiMadrasahLayout2,
  },
  {
    id: 'qawmi-madrasah-3',
    category: 'qawmi-madrasah',
    layoutNumber: 3,
    title: 'Befaq & Hifz Milestone Portal',
    banglaTitle: 'বেফাক ও হিফজ সমাবর্তন পোর্টাল',
    description: 'Hifz honor roll, Kitab syllabus PDF, guardian visit hours, and Befaq result.',
    component: QawmiMadrasahLayout3,
  },

  // Category 7: Modern Islamic / KG Madrasah
  {
    id: 'modern-islamic-1',
    category: 'modern-islamic',
    layoutNumber: 1,
    title: 'Moral Early Learning & Noorani Portal',
    banglaTitle: 'নূরানী ও মডার্ন ইসলামিক হোম',
    description: 'Integrated NCTB + Noorani pillars, Little Huffaz gallery, and online admission.',
    component: ModernIslamicLayout1,
  },
  {
    id: 'modern-islamic-2',
    category: 'modern-islamic',
    layoutNumber: 2,
    title: 'Guardian Portal & Daily Hifz Feed',
    banglaTitle: 'গার্ডিয়ান পোর্টাল ও দৈনিক হিফজ আপডেট',
    description: 'Live daily Sabaq & Ammokhta progress feed, circulars, and bKash tuition.',
    component: ModernIslamicLayout2,
  },
  {
    id: 'modern-islamic-3',
    category: 'modern-islamic',
    layoutNumber: 3,
    title: 'Interactive Admission & Ustad Showcase',
    banglaTitle: 'ভর্তি পোর্টাল ও উস্তাদ পরিচিতি',
    description: '3-step enrollment guide, caring Ustad & teacher profiles, and digital admit card.',
    component: ModernIslamicLayout3,
  },
];

export function getWebsiteTemplate(category: string, layout: number | string): WebsiteTemplateMeta {
  const layoutNum = Number(layout);
  const found = WEBSITE_TEMPLATES.find(
    (t) => t.category === category && t.layoutNumber === layoutNum
  );
  return found || WEBSITE_TEMPLATES[3]; // default high-school-1
}
