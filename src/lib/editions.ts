// src/lib/editions.ts
// EduAngon (এডুঅঙ্গন) — Purpose-Built Edition Registry & Terminology
// Strictly isolated: (1) School & College, (2) Madrasa & Residential, (3) Coaching & Admission

import {
  LayoutDashboard,
  ShieldCheck,
  SlidersHorizontal,
  UserPlus,
  Sparkles,
  Fingerprint,
  BookOpen,
  GraduationCap,
  CreditCard,
  Ticket,
  Receipt,
  UtensilsCrossed,
  DoorOpen,
  HeartHandshake,
  Wallet,
  Calendar,
  Grid3X3,
  Library,
  Users,
  Smartphone,
  Settings,
  Bus,
  FileCheck,
  Bed,
  ScanLine,
  Globe,
  LucideIcon,
} from 'lucide-react';

export type Edition = 'school' | 'madrasa' | 'coaching';

export interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
  labelBn: string;
  badge?: string;
}

export interface EditionConfig {
  id: Edition;
  name: string;
  nameBn: string;
  tagline: string;
  taglineBn: string;
  badge: string;
  badgeBn: string;
  defaultTenantSlug: string;
  defaultTenantId: string;
  defaultInstitutionName: string;
  defaultInstitutionNameBn: string;
  terminology: {
    studentSingular: string;
    studentSingularBn: string;
    studentPlural: string;
    studentPluralBn: string;
    headOfInstitute: string;
    headOfInstituteBn: string;
    academicUnit: string;
    academicUnitBn: string;
    curriculumExam: string;
    curriculumExamBn: string;
    feeStructure: string;
    feeStructureBn: string;
  };
  allowedRoutes: string[];
  navItems: NavItem[];
}

export const EDITIONS: Record<Edition, EditionConfig> = {
  school: {
    id: 'school',
    name: 'School & College ERP',
    nameBn: 'স্কুল ও কলেজ ইআরপি',
    tagline: 'NCTB Curriculum, GPA 5.00, Govt Lottery, Transport & BANBEIS EMIS',
    taglineBn: 'এনসিটিবি কারিকুলাম, জিপিএ ৫.০০, ডিজিটাল লটারি, ট্রান্সপোর্ট ও ব্যানবেইস ইএমআইএস',
    badge: 'School & College Edition',
    badgeBn: 'স্কুল ও কলেজ সংস্করণ',
    defaultTenantSlug: 'agrani-model',
    defaultTenantId: 'tenant-school-01',
    defaultInstitutionName: 'Agrani Model High School & College',
    defaultInstitutionNameBn: 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ',
    terminology: {
      studentSingular: 'Student',
      studentSingularBn: 'শিক্ষার্থী',
      studentPlural: 'Students',
      studentPluralBn: 'শিক্ষার্থীবৃন্দ',
      headOfInstitute: 'Principal / Headmaster',
      headOfInstituteBn: 'অধ্যক্ষ / প্রধান শিক্ষক',
      academicUnit: 'Class & Section',
      academicUnitBn: 'শ্রেণি ও শাখা',
      curriculumExam: 'NCTB Term Exam & GPA 5.00',
      curriculumExamBn: 'এনসিটিবি টার্ম পরীক্ষা ও জিপিএ ৫.০০',
      feeStructure: 'Tuition, Session & Transport Fee',
      feeStructureBn: 'মাসিক বেতন, সেশন ও পরিবহন ফি',
    },
    allowedRoutes: [
      '/dashboard',
      '/admission',
      '/lottery',
      '/attendance',
      '/exam-result',
      '/class-routine',
      '/id-cards',
      '/admit-cards',
      '/seat-plan',
      '/fee-collection',
      '/transport',
      '/certificates',
      '/library',
      '/hr-payroll',
      '/guardian-app',
      '/website-studio',
      '/settings',
      '/super-admin',
      '/setup',
    ],
    navItems: [
      { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', labelBn: 'ড্যাশবোর্ড' },
      { href: '/admission', icon: UserPlus, label: 'Student Admission', labelBn: 'শিক্ষার্থী ভর্তি' },
      { href: '/lottery', icon: Sparkles, label: 'Digital Lottery', labelBn: 'ডিজিটাল লটারি ও মেধা' },
      { href: '/attendance', icon: Fingerprint, label: 'Attendance', labelBn: 'বায়োমেট্রিক উপস্থিতি' },
      { href: '/exam-result', icon: GraduationCap, label: 'Exam & Result', labelBn: 'এনসিটিবি পরীক্ষা ও ফল' },
      { href: '/class-routine', icon: Calendar, label: 'Class Routine', labelBn: 'ক্লাস ও প্রক্সি রুটিন' },
      { href: '/id-cards', icon: CreditCard, label: 'Student ID Cards', labelBn: 'পিভিসি আইডি কার্ড' },
      { href: '/admit-cards', icon: Ticket, label: 'Admit Cards', labelBn: 'পরীক্ষার প্রবেশপত্র' },
      { href: '/seat-plan', icon: Grid3X3, label: 'Exam Seat Plan', labelBn: 'হল আসন বিন্যাস' },
      { href: '/fee-collection', icon: Receipt, label: 'Fee Collection', labelBn: 'বেতন ও ফি আদায়' },
      { href: '/transport', icon: Bus, label: 'Transport & Fleet', labelBn: 'পরিবহন ও বাস রুট', badge: 'New' },
      { href: '/certificates', icon: FileCheck, label: 'Certificates & EMIS', labelBn: 'প্রশংসাপত্র ও ব্যানবেইস', badge: 'New' },
      { href: '/library', icon: Library, label: 'Library & Lab', labelBn: 'লাইব্রেরি ও সায়েন্স ল্যাব' },
      { href: '/hr-payroll', icon: Wallet, label: 'MPO & Payroll', labelBn: 'শিক্ষক বেতন ও এমপিও' },
      { href: '/guardian-app', icon: Smartphone, label: 'Guardian App', labelBn: 'অভিভাবক অ্যাপ' },
      { href: '/website-studio', icon: Globe, label: 'Website Studio', labelBn: 'পাবলিক ওয়েবসাইট স্টুডিও', badge: 'New' },
      { href: '/settings', icon: Settings, label: 'School Settings', labelBn: 'স্কুল সেটিংস' },
    ],
  },

  madrasa: {
    id: 'madrasa',
    name: 'Madrasa & Residential ERP',
    nameBn: 'মাদরাসা ও আবাসিক ইআরপি',
    tagline: 'Hifz Tracker, Abashik Khana Mess, Lillah Zakat & Befaq Curriculum',
    taglineBn: 'হিফজ ট্র্যাকার, আবাসিক খানা মেস, লিল্লাহ যাকাত তহবিল ও বেফাক মারহালা',
    badge: 'Madrasa + Residential Edition',
    badgeBn: 'মাদরাসা ও আবাসিক সংস্করণ',
    defaultTenantSlug: 'darul-uloom',
    defaultTenantId: 'tenant-madrasa-01',
    defaultInstitutionName: 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana',
    defaultInstitutionNameBn: 'দারুল উলূম ইসলামিয়া মাদ্রাসা ও এতিমখানা',
    terminology: {
      studentSingular: 'Talib (Student)',
      studentSingularBn: 'তালিবুল ইলম',
      studentPlural: 'Talaba (Students)',
      studentPluralBn: 'তালাবা / ছাত্রবৃন্দ',
      headOfInstitute: 'Muhtamim / Superintendent',
      headOfInstituteBn: 'মুহতামিম / সুপারিনটেনডেন্ট',
      academicUnit: 'Marhala & Jamat',
      academicUnitBn: 'মারহালা ও জামাত',
      curriculumExam: 'Befaq & BMEB Board Exam',
      curriculumExamBn: 'বেফাকুল মাদারিস ও মাদ্রাসা বোর্ড পরীক্ষা',
      feeStructure: 'Mahana, Mess Khana & Lillah Support',
      feeStructureBn: 'মাহানা বেতন, মেস খানা ও লিল্লাহ অনুদান',
    },
    allowedRoutes: [
      '/dashboard',
      '/admission',
      '/attendance',
      '/hifz',
      '/dormitory',
      '/residential',
      '/out-pass',
      '/lillah-fund',
      '/exam-result',
      '/class-routine',
      '/id-cards',
      '/admit-cards',
      '/seat-plan',
      '/fee-collection',
      '/library',
      '/hr-payroll',
      '/guardian-app',
      '/website-studio',
      '/settings',
      '/super-admin',
      '/setup',
    ],
    navItems: [
      { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', labelBn: 'মাদরাসা ড্যাশবোর্ড' },
      { href: '/admission', icon: UserPlus, label: 'Talaba Admission', labelBn: 'তালাবা ভর্তি ও ইয়াতিম' },
      { href: '/attendance', icon: Fingerprint, label: 'Jamaat Attendance', labelBn: 'জামাত ও সালাত উপস্থিতি' },
      { href: '/hifz', icon: BookOpen, label: 'Hifz Tracker', labelBn: 'হিফজুল কুরআন ট্র্যাকার' },
      { href: '/dormitory', icon: Bed, label: 'Abashik Dormitory', labelBn: 'আবাসিক হুজরা ও বেড', badge: 'New' },
      { href: '/residential', icon: UtensilsCrossed, label: 'Khana & Bazar', labelBn: 'মেস খানা ও দৈনিক বাজার' },
      { href: '/out-pass', icon: DoorOpen, label: 'Hostel Out-Pass', labelBn: 'হোস্টেল ছুটি ও গেট পাস' },
      { href: '/lillah-fund', icon: HeartHandshake, label: 'Lillah & Zakat Fund', labelBn: 'লিল্লাহ ও যাকাত ফান্ড' },
      { href: '/exam-result', icon: GraduationCap, label: 'Befaq & Board Result', labelBn: 'বেফাক ও ফলাফল' },
      { href: '/class-routine', icon: Calendar, label: 'Kitab Routine', labelBn: 'কিতাব ও দরস রুটিন' },
      { href: '/id-cards', icon: CreditCard, label: 'Talaba ID Cards', labelBn: 'তালাবা পরিচয়পত্র' },
      { href: '/admit-cards', icon: Ticket, label: 'Admit Cards', labelBn: 'পরীক্ষার প্রবেশপত্র' },
      { href: '/seat-plan', icon: Grid3X3, label: 'Exam Seat Plan', labelBn: 'হল আসন বিন্যাস' },
      { href: '/fee-collection', icon: Receipt, label: 'Fee & Mahana', labelBn: 'মাহানা ও খোরাকি আদায়' },
      { href: '/library', icon: Library, label: 'Kitab Library', labelBn: 'কিতাব ও কুতুবখানা' },
      { href: '/hr-payroll', icon: Wallet, label: 'Ustad Allowance', labelBn: 'আসাতেজা হাদিয়া ও বেতন' },
      { href: '/guardian-app', icon: Smartphone, label: 'Guardian App', labelBn: 'অভিভাবক অ্যাপ' },
      { href: '/website-studio', icon: Globe, label: 'Website Studio', labelBn: 'পাবলিক ওয়েবসাইট স্টুডিও', badge: 'New' },
      { href: '/settings', icon: Settings, label: 'Madrasa Settings', labelBn: 'মাদরাসা সেটিংস' },
    ],
  },

  coaching: {
    id: 'coaching',
    name: 'Coaching & Admission ERP',
    nameBn: 'কোচিং ও ভর্তি প্রস্তুতি ইআরপি',
    tagline: 'Batch Scheduling, OMR Negative Marking, Question Bank & Lecture Sheets',
    taglineBn: 'ব্যাচ শিডিউলিং, ওএমআর নেগেটিভ মার্কিং, প্রশ্ন ব্যাংক ও লেকচার শিট ইনভেন্টরি',
    badge: 'Coaching & Admission Edition',
    badgeBn: 'কোচিং ও ভর্তি সংস্করণ',
    defaultTenantSlug: 'apex-coaching',
    defaultTenantId: 'tenant-coaching-01',
    defaultInstitutionName: 'Apex Medical & University Admission Coaching',
    defaultInstitutionNameBn: 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং',
    terminology: {
      studentSingular: 'Batch Student',
      studentSingularBn: 'কোর্স শিক্ষার্থী',
      studentPlural: 'Course Enrollees',
      studentPluralBn: 'ভর্তি পরীক্ষার্থীবৃন্দ',
      headOfInstitute: 'Executive Director',
      headOfInstituteBn: 'নির্বাহী পরিচালক',
      academicUnit: 'Program & Time-Slot Batch',
      academicUnitBn: 'প্রোগ্রাম ও ব্যাচ টাইম-স্লট',
      curriculumExam: 'Model Test & OMR Negative Marking',
      curriculumExamBn: 'মডেল টেস্ট ও ওএমআর নেগেটিভ মার্কিং',
      feeStructure: 'Package Course Fee & Installments',
      feeStructureBn: 'প্যাকেজ কোর্স ফি ও কিস্তি',
    },
    allowedRoutes: [
      '/dashboard',
      '/admission',
      '/coaching',
      '/omr-scanner',
      '/library',
      '/hr-payroll',
      '/attendance',
      '/id-cards',
      '/admit-cards',
      '/fee-collection',
      '/guardian-app',
      '/website-studio',
      '/settings',
      '/super-admin',
      '/setup',
    ],
    navItems: [
      { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', labelBn: 'কোচিং ড্যাশবোর্ড' },
      { href: '/admission', icon: UserPlus, label: 'Student Enrollment', labelBn: 'কোর্স ভর্তি ও লিড সিআরএম' },
      { href: '/coaching', icon: Users, label: 'Batch Scheduling', labelBn: 'ব্যাচ ও টাইম-স্লট' },
      { href: '/omr-scanner', icon: ScanLine, label: 'OMR Scanner & Rank', labelBn: 'ওএমআর স্ক্যানার ও মেরিট', badge: 'New' },
      { href: '/library', icon: Library, label: 'Lecture Sheet Stock', labelBn: 'লেকচার শিট ইনভেন্টরি' },
      { href: '/hr-payroll', icon: Wallet, label: 'Faculty Honorarium', labelBn: 'ফ্যাকাল্টি লেকচার সম্মানী' },
      { href: '/attendance', icon: Fingerprint, label: 'Batch Attendance', labelBn: 'ব্যাচ উপস্থিতি ও এসএমএস' },
      { href: '/id-cards', icon: CreditCard, label: 'Batch ID Cards', labelBn: 'ব্যাচ আইডি কার্ড' },
      { href: '/admit-cards', icon: Ticket, label: 'Model Test Passes', labelBn: 'মডেল টেস্ট প্রবেশপত্র' },
      { href: '/fee-collection', icon: Receipt, label: 'Course Installments', labelBn: 'কোর্স ফি ও কিস্তি আদায়' },
      { href: '/guardian-app', icon: Smartphone, label: 'Student App', labelBn: 'শিক্ষার্থী ও ওএমআর রেজাল্ট' },
      { href: '/website-studio', icon: Globe, label: 'Website Studio', labelBn: 'পাবলিক ওয়েবসাইট স্টুডিও', badge: 'New' },
      { href: '/settings', icon: Settings, label: 'Coaching Settings', labelBn: 'কোচিং সেটিংস' },
    ],
  },
};

export function getEditionConfig(edition: string | null | undefined): EditionConfig {
  if (edition === 'school') return EDITIONS.school;
  if (edition === 'coaching') return EDITIONS.coaching;
  return EDITIONS.madrasa;
}
