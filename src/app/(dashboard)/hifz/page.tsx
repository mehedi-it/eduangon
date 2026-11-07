'use client';

import { useState } from 'react';
import { BookOpen, BookMarked, Printer, Plus, AlertTriangle, CheckCircle2, History, Award } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

const hifzRecords = [
  { id: 'HF-101', student: 'Abdullah Al Mahmud', studentBn: 'আব্দুল্লাহ আল মাহমুদ', stage: 'sabaq', surah: 'Surah Al-Isra (বনী ইসরাঈল)', ayah: 'Ayah 1 - 22', juz: 'Juz 15', quality: 5, tajweed: 95, mistakes: 0, status: 'Mumtaz (ممتاز)', stagnant: false },
  { id: 'HF-102', student: 'Tawhidul Islam', studentBn: 'তৌহিদুল ইসলাম', stage: 'sabaq', surah: 'Surah Maryam (মরিয়ম)', ayah: 'Ayah 1 - 15', juz: 'Juz 16', quality: 4, tajweed: 88, mistakes: 1, status: 'Jayyid Jiddan', stagnant: false },
  { id: 'HF-103', student: 'Bilal Ahmad', studentBn: 'বিলাল আহমদ', stage: 'sabqi', surah: 'Surah Yusuf (ইউসুফ)', ayah: 'Ayah 50 - 90', juz: 'Juz 12', quality: 3, tajweed: 74, mistakes: 3, status: 'Needs Revision', stagnant: true },
  { id: 'HF-104', student: 'Salman Farsi', studentBn: 'সালমান ফারসি', stage: 'manzil', surah: 'Surah Al-Baqarah', ayah: 'Ayah 100 - 150', juz: 'Juz 2', quality: 5, tajweed: 98, mistakes: 0, status: 'Flawless', stagnant: false },
  { id: 'HF-105', student: 'Usman Ghani', studentBn: 'উসমান গনি', stage: 'daur', surah: 'Juz 1 to 5 Revision', ayah: 'Full', juz: 'Juz 1-5', quality: 2, tajweed: 65, mistakes: 7, status: 'Stagnant >3 Days', stagnant: true },
];

export default function HifzDailyTrackerPage() {
  const { tenant } = useEdition();
  const [activeStage, setActiveStage] = useState<'sabaq' | 'sabqi' | 'manzil' | 'daur'>('sabaq');
  const filteredRecords = hifzRecords.filter(r => r.stage === activeStage);

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">Session: 1448 Hijri / 2026-2027</span>
            <span className="text-label-sm font-display text-outline">Qur'anic Memorization Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Hifz 4-Stage Daily Tracker & Log</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            কুরআন হিফজ অগ্রগতি: সবক, সাবকী, মনযিল ও দাওর দৈনিক তদারকি
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => window.print()} className="btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4 shrink-0" />
            <span>Print Daily Hifz Register</span>
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4 shrink-0" />
            <span>New Sabaq Entry (নতুন সবক)</span>
          </button>
        </div>
      </div>

      {/* 4-Stage Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { key: 'sabaq', label: 'সবক (Sabaq)', sub: 'New Daily Lesson', icon: BookOpen },
          { key: 'sabqi', label: 'সাবকী (Sabqi)', sub: 'Recent 5-Pages Review', icon: History },
          { key: 'manzil', label: 'মনযিল (Manzil)', sub: 'Distant Para Revision', icon: BookMarked },
          { key: 'daur', label: 'দাওর (Daur)', sub: 'Full Quran Mastery', icon: Award },
        ].map((tab) => {
          const IconComp = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveStage(tab.key as any)}
              className={`p-5 rounded-2xl text-left transition-all duration-300 flex items-center gap-4 ${
                activeStage === tab.key
                  ? 'bg-primary text-on-primary shadow-card-hover -translate-y-1'
                  : 'bg-surface-container-lowest hover:bg-surface-container-low text-on-surface shadow-card'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  activeStage === tab.key ? 'bg-white/20 text-white' : 'bg-surface-container text-primary'
                }`}
              >
                <IconComp className="w-6 h-6 shrink-0" />
              </div>
              <div>
                <h3 className="font-bold text-title-md leading-tight">{tab.label}</h3>
                <p className={`text-xs mt-0.5 ${activeStage === tab.key ? 'text-white/80' : 'text-outline'}`}>
                  {tab.sub}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Records Table */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between border-b border-surface-container pb-4">
          <h2 className="text-title-md font-display font-bold text-on-surface">
            Hifz Daily Records: {activeStage.toUpperCase()}
          </h2>
          <span className="badge-primary">{filteredRecords.length} Students Logged</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-4">Talib (শিক্ষার্থী)</th>
                <th className="py-3 px-4">Surah & Ayah / Para</th>
                <th className="py-3 px-4 text-center">Juz No</th>
                <th className="py-3 px-4 text-center">Tajweed Score</th>
                <th className="py-3 px-4 text-center">Atkano Mistakes</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {filteredRecords.map((r) => (
                <tr key={r.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-on-surface">{r.student}</div>
                    <div className="text-body-xs font-bangla text-on-surface-variant">{r.studentBn} • {r.id}</div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-on-surface">
                    {r.surah} ({r.ayah})
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-primary">{r.juz}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="font-bold text-emerald-700">{r.tajweed}%</span>
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-bold">
                    {r.mistakes > 0 ? (
                      <span className="text-red-600">{r.mistakes} ভুল</span>
                    ) : (
                      <span className="text-emerald-700">০ (নিখুঁত)</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      r.stagnant ? 'bg-red-100 text-red-700 flex items-center justify-center gap-1' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {r.stagnant && <AlertTriangle className="w-3 h-3 shrink-0" />}
                      <span>{r.status}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="btn-secondary py-1 px-2.5 text-xs">
                      Update Log
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
