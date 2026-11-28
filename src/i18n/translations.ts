// src/i18n/translations.ts — Bilingual Bangla/English translation dictionary
export type Locale = 'en' | 'bn';

export const translations = {
  // App-level
  appName: { en: 'EduAngon', bn: 'এডুঅঙ্গন' },
  tagline: { en: 'All-in-One Educational ERP', bn: 'অল-ইন-ওয়ান শিক্ষা ব্যবস্থাপনা' },
  poweredBy: { en: 'Powered by Mehedi IT Solution', bn: 'মেহেদী আইটি সল্যুশন দ্বারা পরিচালিত' },

  // Navigation
  dashboard: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
  studentAdmission: { en: 'Student Admission', bn: 'ছাত্র ভর্তি' },
  admissionLottery: { en: 'Admission & Lottery', bn: 'ভর্তি ও লটারি' },
  attendance: { en: 'Attendance & Biometrics', bn: 'উপস্থিতি ও বায়োমেট্রিক' },
  academicHifz: { en: 'Academic / Hifz Log', bn: 'একাডেমিক / হিফজ লগ' },
  examResult: { en: 'Exam & Result', bn: 'পরীক্ষা ও ফলাফল' },
  admitIdCards: { en: 'Admit & ID Cards', bn: 'অ্যাডমিট ও আইডি কার্ড' },
  residentialMess: { en: 'Residential & Mess', bn: 'আবাসিক ও খানা' },
  financeLillah: { en: 'Finance & Lillah Fund', bn: 'অর্থ ও লিল্লাহ ফান্ড' },
  feeCollection: { en: 'Fee Collection', bn: 'ফি আদায়' },
  hrPayroll: { en: 'HR & Payroll', bn: 'এইচআর ও বেতন' },
  classRoutine: { en: 'Class Routine', bn: 'ক্লাস রুটিন' },
  seatPlan: { en: 'Exam Seat Plan', bn: 'পরীক্ষার আসন বিন্যাস' },
  library: { en: 'Library', bn: 'গ্রন্থাগার' },
  coaching: { en: 'Coaching Module', bn: 'কোচিং মডিউল' },
  outPass: { en: 'Out-Pass / Gate Pass', bn: 'আউট-পাস / গেট পাস' },
  superAdmin: { en: 'Super Admin', bn: 'সুপার অ্যাডমিন' },
  guardianApp: { en: 'Guardian App', bn: 'অভিভাবক অ্যাপ' },
  settings: { en: 'Settings', bn: 'সেটিংস' },
  smsNotice: { en: 'SMS & Notice', bn: 'এসএমএস ও নোটিশ' },

  // Common
  save: { en: 'Save', bn: 'সংরক্ষণ' },
  cancel: { en: 'Cancel', bn: 'বাতিল' },
  delete: { en: 'Delete', bn: 'মুছুন' },
  edit: { en: 'Edit', bn: 'সম্পাদনা' },
  search: { en: 'Search', bn: 'অনুসন্ধান' },
  filter: { en: 'Filter', bn: 'ফিল্টার' },
  export: { en: 'Export', bn: 'এক্সপোর্ট' },
  print: { en: 'Print', bn: 'প্রিন্ট' },
  submit: { en: 'Submit', bn: 'জমা দিন' },
  approve: { en: 'Approve', bn: 'অনুমোদন' },
  reject: { en: 'Reject', bn: 'প্রত্যাখ্যান' },
  pending: { en: 'Pending', bn: 'অপেক্ষমান' },
  active: { en: 'Active', bn: 'সক্রিয়' },
  inactive: { en: 'Inactive', bn: 'নিষ্ক্রিয়' },
  total: { en: 'Total', bn: 'মোট' },
  actions: { en: 'Actions', bn: 'অ্যাকশন' },
  status: { en: 'Status', bn: 'অবস্থা' },
  date: { en: 'Date', bn: 'তারিখ' },
  name: { en: 'Name', bn: 'নাম' },
  phone: { en: 'Phone', bn: 'ফোন' },
  email: { en: 'Email', bn: 'ইমেইল' },
  address: { en: 'Address', bn: 'ঠিকানা' },
  amount: { en: 'Amount', bn: 'পরিমাণ' },
  paid: { en: 'Paid', bn: 'পরিশোধিত' },
  due: { en: 'Due', bn: 'বকেয়া' },
  present: { en: 'Present', bn: 'উপস্থিত' },
  absent: { en: 'Absent', bn: 'অনুপস্থিত' },
  late: { en: 'Late', bn: 'বিলম্বিত' },

  // Institution types
  school: { en: 'School & College', bn: 'স্কুল ও কলেজ' },
  madrasa: { en: 'Madrasa (Alia / Qawmi / Hifz)', bn: 'মাদরাসা (আলিয়া / কওমি / হিফজ)' },
  coachingCenter: { en: 'Coaching & Admission', bn: 'কোচিং ও ভর্তি প্রস্তুতি' },

  // Session
  session: { en: 'Session', bn: 'সেশন' },
  academicYear: { en: 'Academic Year', bn: 'শিক্ষাবর্ষ' },
  hijriYear: { en: 'Hijri Year', bn: 'হিজরি সন' },
} as const;

export type TranslationKey = keyof typeof translations;

export function t(key: TranslationKey, locale: Locale = 'en'): string {
  return translations[key]?.[locale] ?? key;
}
