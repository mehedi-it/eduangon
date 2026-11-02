'use client';

import { useState } from 'react';
import {
  Smartphone,
  CheckCircle2,
  Bell,
  Clock,
  BookOpen,
  Receipt,
  Award,
  ShieldCheck,
  Send,
  Users,
  QrCode,
  ScanLine,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function GuardianAppShowcasePage() {
  const { edition, editionConfig, tenant } = useEdition();
  const [viewRole, setViewRole] = useState<'guardian' | 'student'>('guardian');
  const [toast, setToast] = useState('');

  const handlePayDue = () => {
    setToast('bKash Payment Gateway opened on mobile! Transaction recorded on Edge D1.');
    setTimeout(() => setToast(''), 4000);
  };

  const studentInfo = edition === 'school'
    ? { name: 'Nusrat Jahan Tanha', nameBn: 'নুসরাত জাহান তানহা', roll: 'Roll 01', class: 'Class 10 (Science - Section Padma)', id: 'SCH-2026-101', due: '2,000' }
    : edition === 'coaching'
    ? { name: 'Farhana Yasmin', nameBn: 'ফারহানা ইয়াসমিন', roll: 'Roll 01', class: 'DMC Dreamers VIP Morning Batch', id: 'COA-2026-501', due: '5,000' }
    : { name: 'Abdullah Al Mahmud', nameBn: 'আব্দুল্লাহ আল মাহমুদ', roll: 'Roll 01', class: 'Hifz Sabaq Group A', id: 'MAD-2026-001', due: '2,400' };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-body-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">Real-Time WebSocket & PWA Sync</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'coaching' ? 'Student & Candidate Mobile Companion App' : 'Student & Guardian Companion Mobile App'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {editionConfig.nameBn} — অভিভাবক ও শিক্ষার্থীর মোবাইল ফোন ইন্টারফেস সিমুলেটর
          </p>
        </div>

        {/* View Switcher */}
        <div className="flex bg-surface-container-high p-1.5 rounded-2xl shadow-sm">
          <button
            onClick={() => setViewRole('guardian')}
            className={`px-4 py-2 rounded-xl font-display text-label-md transition-all flex items-center gap-2 ${
              viewRole === 'guardian' ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>Guardian View</span>
          </button>
          <button
            onClick={() => setViewRole('student')}
            className={`px-4 py-2 rounded-xl font-display text-label-md transition-all flex items-center gap-2 ${
              viewRole === 'student' ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Smartphone className="w-4 h-4 shrink-0" />
            <span>Student View</span>
          </button>
        </div>
      </div>

      {/* Mobile Simulator & Feature Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Smartphone Hardware Mockup */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-[340px] sm:w-[360px] bg-slate-900 rounded-[44px] p-4 shadow-2xl border-4 border-slate-700 relative">
            {/* Speaker & Camera Notch */}
            <div className="w-28 h-5 bg-black rounded-b-2xl mx-auto flex items-center justify-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
              <div className="w-8 h-1.5 rounded-full bg-slate-800" />
            </div>

            {/* Screen Content */}
            <div className="bg-surface-container-lowest rounded-[32px] overflow-hidden p-4 space-y-4 text-on-surface mt-2 text-body-sm min-h-[580px]">
              {/* App Status Header */}
              <div className="flex items-center justify-between border-b border-surface-container pb-2 text-[11px] text-outline font-display">
                <span>EduAngon {editionConfig.id.toUpperCase()}</span>
                <span className="text-emerald-700 font-bold">4G • Live Sync</span>
              </div>

              {/* Student Header Card */}
              <div className="bg-primary text-on-primary p-4 rounded-2xl space-y-2 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                    {studentInfo.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[14px] leading-tight">{studentInfo.name}</h4>
                    <p className="text-[11px] text-white/80 font-bn mt-0.5">{studentInfo.nameBn}</p>
                  </div>
                </div>
                <div className="flex justify-between text-[11px] pt-2 border-t border-white/20">
                  <span>ID: <strong>{studentInfo.id}</strong></span>
                  <span>{studentInfo.class}</span>
                </div>
              </div>

              {/* Attendance Card */}
              <div className="bg-surface-container-low p-3.5 rounded-2xl border border-surface-container flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-outline uppercase block font-semibold">Today's Attendance</span>
                  <span className="font-bold text-emerald-700 text-[12px] flex items-center gap-1 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Present (07:48 AM Biometric)
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                  98% Month
                </span>
              </div>

              {/* Edition-Specific Companion Card */}
              {edition === 'school' && (
                <div className="bg-surface-container-low p-3.5 rounded-2xl border border-surface-container space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] text-outline uppercase">
                    <span className="font-semibold">NCTB Academic Report</span>
                    <span className="text-primary font-bold">Annual Exam</span>
                  </div>
                  <div className="font-bold text-[13px] text-on-surface">GPA 5.00 (Golden A+)</div>
                  <p className="text-[11px] text-on-surface-variant font-bn">
                    সকল বিষয়ে এ+ গ্রেড সহ ক্লাসে মেধা স্থান ১ম।
                  </p>
                </div>
              )}

              {edition === 'madrasa' && (
                <div className="bg-surface-container-low p-3.5 rounded-2xl border border-surface-container space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] text-outline uppercase">
                    <span className="font-semibold">Daily Hifz / Sabaq Log</span>
                    <span className="text-primary font-bold">1448 Hijri</span>
                  </div>
                  <div className="font-bold text-[13px] text-on-surface">Surah Al-Kahf (Ayah 1-25)</div>
                  <div className="flex justify-between text-[11px] text-outline">
                    <span>Tajweed: <strong className="text-emerald-700">95% (Mumtaz)</strong></span>
                    <span>Mistakes: <strong className="text-primary">0 Atkano</strong></span>
                  </div>
                </div>
              )}

              {edition === 'coaching' && (
                <div className="bg-surface-container-low p-3.5 rounded-2xl border border-surface-container space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] text-outline uppercase">
                    <span className="font-semibold">Live OMR Score Breakdown</span>
                    <span className="text-primary font-bold">Model Test 05</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="font-bold text-[13px] text-on-surface">Net Score: 90.75</div>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px]">
                      Central Rank #1
                    </span>
                  </div>
                  <p className="text-[10px] text-outline font-mono">
                    Correct: 92 | Wrong: 5 (-1.25) | Skipped: 3
                  </p>
                </div>
              )}

              {/* Fee Due Alert */}
              <div className="bg-purple-50 border border-purple-200 p-3.5 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-primary">Unpaid Fee Alert</span>
                  <span className="font-mono font-bold text-primary text-[13px]">৳ {studentInfo.due}</span>
                </div>
                <p className="text-[11px] text-on-surface-variant font-bn">
                  নভেম্বর ফি বকেয়া রয়েছে।
                </p>
                <button
                  onClick={handlePayDue}
                  className="w-full py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Pay Now with bKash</span>
                </button>
              </div>

              {/* Technical Partner Footer */}
              <div className="pt-2 text-center text-[10px] text-outline border-t border-surface-container">
                Technical Partner: <strong className="text-primary">Mehedi IT Solution</strong>
                <br />
                WhatsApp Support: <strong>01788326333</strong>
              </div>
            </div>

            {/* Home Bar */}
            <div className="w-28 h-1 bg-slate-600 rounded-full mx-auto mt-2" />
          </div>
        </div>

        {/* Right: Architecture & Companion Features */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card space-y-6">
            <h2 className="text-headline-sm font-display text-on-surface">Companion Portal Architecture</h2>
            <p className="text-body-md text-on-surface-variant font-bn">
              স্মার্টফোন অ্যাপ বা পিডব্লিউএ (Progressive Web App) ব্রাউজার থেকেই অভিভাবকরা সরাসরি শিক্ষার্থীর সমস্ত রিপোর্ট নিরীক্ষণ করতে পারেন।
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start p-3.5 rounded-xl bg-surface-container-low border border-surface-container">
                <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-body-md">Automated Bangla SMS Gateway</h4>
                  <p className="text-body-sm text-outline font-bn mt-0.5">
                    শিক্ষার্থীর বায়োমেট্রিক পাঞ্চের ৫ সেকেন্ডের মধ্যে অভিভাবকের মোবাইলে বাংলা এসএমএস অ্যালার্ট প্রেরণ।
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-3.5 rounded-xl bg-surface-container-low border border-surface-container">
                <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                  <Receipt className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-body-md">In-App bKash / Nagad Instant Fee</h4>
                  <p className="text-body-sm text-outline font-bn mt-0.5">
                    লম্বা লাইনে না দাঁড়িয়ে মোবাইল অ্যাপ থেকেই এক ক্লিকে বেতন ও মেস খানা ফি পরিশোধ।
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start p-3.5 rounded-xl bg-surface-container-low border border-surface-container">
                <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-body-md">2-Way Security & Verification</h4>
                  <p className="text-body-sm text-outline font-bn mt-0.5">
                    হোস্টেল ওয়ার্ডেন ছুটির আবেদন করলে অভিভাবকের ওটিপি ভেরিফিকেশন সাপেক্ষে ডিজিটাল গেট পাস ইস্যু।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
