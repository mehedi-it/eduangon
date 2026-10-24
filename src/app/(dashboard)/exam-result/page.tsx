'use client';

import { useState } from 'react';
import { Printer, Send, GraduationCap, Award, Search, Download } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface SchoolMarks {
  roll: number;
  id: string;
  name: string;
  banglaCQ: number;
  banglaMCQ: number;
  eng: number;
  mathCQ: number;
  mathMCQ: number;
  sciCQ: number;
  sciMCQ: number;
  fourthSub: number;
}

interface MadrasaMarks {
  roll: number;
  id: string;
  name: string;
  quranTajweed: number;
  hadithDars: number;
  fiqhUsul: number;
  arabicSarfNahw: number;
  tarikhIslam: number;
}

const schoolStudents: SchoolMarks[] = [
  { roll: 1, id: 'SCH-2026-101', name: 'Nusrat Jahan Tanha', banglaCQ: 62, banglaMCQ: 28, eng: 88, mathCQ: 65, mathMCQ: 29, sciCQ: 45, sciMCQ: 24, fourthSub: 92 },
  { roll: 2, id: 'SCH-2026-102', name: 'Ahsan Habib Sifat', banglaCQ: 58, banglaMCQ: 26, eng: 82, mathCQ: 60, mathMCQ: 28, sciCQ: 42, sciMCQ: 22, fourthSub: 88 },
  { roll: 3, id: 'SCH-2026-103', name: 'Tanjim Ahmed', banglaCQ: 54, banglaMCQ: 24, eng: 78, mathCQ: 55, mathMCQ: 25, sciCQ: 38, sciMCQ: 20, fourthSub: 80 },
  { roll: 4, id: 'SCH-2026-104', name: 'Sadia Sultana Mim', banglaCQ: 65, banglaMCQ: 29, eng: 90, mathCQ: 68, mathMCQ: 30, sciCQ: 48, sciMCQ: 25, fourthSub: 95 },
];

const madrasaStudents: MadrasaMarks[] = [
  { roll: 1, id: 'MAD-2026-001', name: 'Abdullah Al Mahmud', quranTajweed: 96, hadithDars: 92, fiqhUsul: 90, arabicSarfNahw: 88, tarikhIslam: 85 },
  { roll: 2, id: 'MAD-2026-002', name: 'Tawhidul Islam', quranTajweed: 92, hadithDars: 88, fiqhUsul: 86, arabicSarfNahw: 82, tarikhIslam: 80 },
  { roll: 3, id: 'MAD-2026-003', name: 'Muhammad Huzaifa', quranTajweed: 85, hadithDars: 80, fiqhUsul: 78, arabicSarfNahw: 75, tarikhIslam: 72 },
  { roll: 4, id: 'MAD-2026-004', name: 'Salman Farsi', quranTajweed: 98, hadithDars: 94, fiqhUsul: 92, arabicSarfNahw: 90, tarikhIslam: 88 },
];

export default function ExamResultTabulationPage() {
  const { edition, editionConfig, tenant } = useEdition();
  const [exam, setExam] = useState(edition === 'school' ? 'Annual Examination 2026' : 'Befaq Sanabiya Marhala Exam 1448');
  const [targetClass, setTargetClass] = useState(edition === 'school' ? 'Class 10 (Science)' : 'Mishkat Sharif (Class 13)');

  // School Calculation
  const calcSchool = (s: SchoolMarks) => {
    const banglaTot = s.banglaCQ + s.banglaMCQ;
    const mathTot = s.mathCQ + s.mathMCQ;
    const sciTot = s.sciCQ + s.sciMCQ + 25; // with practical
    const totalMarks = banglaTot + s.eng + mathTot + sciTot + s.fourthSub;
    const avg = (banglaTot + s.eng + mathTot + sciTot) / 4;
    let gpa = avg >= 80 ? 5.0 : avg >= 70 ? 4.0 : avg >= 60 ? 3.5 : avg >= 50 ? 3.0 : 2.0;
    // 4th subject bonus (marks above GPA 2.0 adds up to 3 points)
    const fourthGpa = s.fourthSub >= 80 ? 5.0 : s.fourthSub >= 70 ? 4.0 : 3.0;
    const bonus = Math.max(0, (fourthGpa - 2.0) / 4);
    const finalGpa = Math.min(5.0, gpa + bonus);
    const grade = finalGpa >= 5.0 ? 'A+' : finalGpa >= 4.0 ? 'A' : finalGpa >= 3.5 ? 'A-' : 'B';
    return { totalMarks, finalGpa: finalGpa.toFixed(2), grade };
  };

  // Madrasa Calculation
  const calcMadrasa = (m: MadrasaMarks) => {
    const total = m.quranTajweed + m.hadithDars + m.fiqhUsul + m.arabicSarfNahw + m.tarikhIslam;
    const avg = total / 5;
    let division = 'Mumtaz (ممتاز)';
    let gradeBadge = 'bg-emerald-100 text-emerald-800';
    if (avg < 80 && avg >= 65) {
      division = 'Jayyid Jiddan (جيد جدا)';
      gradeBadge = 'bg-blue-100 text-blue-800';
    } else if (avg < 65 && avg >= 50) {
      division = 'Jayyid (جيد)';
      gradeBadge = 'bg-purple-100 text-purple-800';
    } else if (avg < 50 && avg >= 33) {
      division = 'Maqbul (مقبুল)';
      gradeBadge = 'bg-amber-100 text-amber-800';
    } else if (avg < 33) {
      division = 'Rasib (راسب)';
      gradeBadge = 'bg-red-100 text-red-800';
    }
    return { total, avg: avg.toFixed(1), division, gradeBadge };
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">
              {edition === 'school' ? 'NCTB Grading Scale (GPA 5.00)' : 'Befaq & Board Standard'}
            </span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'school' ? 'NCTB Master Tabulation Sheet' : 'Befaq & Marhala Tabulation Sheet'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {edition === 'school'
              ? 'সিকিউ, এমসিকিউ, ব্যবহারিক ও ৪র্থ বিষয় সমন্বিত সরকারি জিপিএ নম্বরপত্র'
              : 'কুরআনুল কারীম, কিতাবাত, উলূমুল হাদীস ও ফিকহ বিভাগের পূর্ণাঙ্গ নম্বরপত্র ও মেধা বিভাগ'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => window.print()} className="btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4 shrink-0" />
            <span>Print Tabulation Sheet</span>
          </button>
          <button
            onClick={() => alert('Result SMS blast queued for students and guardians!')}
            className="btn-primary flex items-center gap-2"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>Publish & Send SMS</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="card flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-label-sm text-outline mb-1 font-display">Target Examination</label>
            <select
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="input-field py-2 text-label-md w-64"
            >
              {edition === 'school' ? (
                <>
                  <option>Annual Examination 2026</option>
                  <option>Half Yearly Exam 2026</option>
                  <option>Pre-Test / Model Test 2026</option>
                </>
              ) : (
                <>
                  <option>Befaq Sanabiya Marhala Exam 1448</option>
                  <option>Nisf-e-Kamil Exam (অর্ধবার্ষিক)</option>
                  <option>Sanabiya Ulya Dawra Board Test</option>
                </>
              )}
            </select>
          </div>

          <div>
            <label className="block text-label-sm text-outline mb-1 font-display">
              {editionConfig.terminology.academicUnit}
            </label>
            <select
              value={targetClass}
              onChange={(e) => setTargetClass(e.target.value)}
              className="input-field py-2 text-label-md w-56"
            >
              {edition === 'school' ? (
                <>
                  <option>Class 10 (Science)</option>
                  <option>Class 10 (Commerce)</option>
                  <option>Class 9 (Science)</option>
                  <option>Class 8 (Section Padma)</option>
                </>
              ) : (
                <>
                  <option>Mishkat Sharif (Class 13)</option>
                  <option>Jalalayn Sharif (Class 12)</option>
                  <option>Hifz Department (Juz 1-30)</option>
                </>
              )}
            </select>
          </div>
        </div>

        <div className="text-right">
          <span className="text-body-xs text-outline block">Technical Partner</span>
          <span className="text-body-sm font-bold text-primary font-display">Mehedi IT Solution</span>
        </div>
      </div>

      {/* Tabulation Sheet Table */}
      <div className="card overflow-x-auto">
        {edition === 'school' ? (
          /* ── School Table ── */
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-3">Roll</th>
                <th className="py-3 px-3">Student & ID</th>
                <th className="py-3 px-3 text-center">Bangla (CQ+MCQ)</th>
                <th className="py-3 px-3 text-center">English</th>
                <th className="py-3 px-3 text-center">Math (CQ+MCQ)</th>
                <th className="py-3 px-3 text-center">Science (CQ+MCQ+Prac)</th>
                <th className="py-3 px-3 text-center">4th Subject (H.Math)</th>
                <th className="py-3 px-3 text-center">Total</th>
                <th className="py-3 px-3 text-center">GPA</th>
                <th className="py-3 px-3 text-center">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {schoolStudents.map((s) => {
                const stats = calcSchool(s);
                return (
                  <tr key={s.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-primary">#{s.roll}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-on-surface">{s.name}</div>
                      <div className="text-[11px] text-outline font-mono">{s.id}</div>
                    </td>
                    <td className="py-3 px-3 text-center">{s.banglaCQ}+{s.banglaMCQ}</td>
                    <td className="py-3 px-3 text-center font-semibold">{s.eng}</td>
                    <td className="py-3 px-3 text-center">{s.mathCQ}+{s.mathMCQ}</td>
                    <td className="py-3 px-3 text-center">{s.sciCQ}+{s.sciMCQ}+25</td>
                    <td className="py-3 px-3 text-center font-bold text-emerald-700">{s.fourthSub}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">{stats.totalMarks}</td>
                    <td className="py-3 px-3 text-center font-display font-extrabold text-primary">{stats.finalGpa}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
                        {stats.grade}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          /* ── Madrasa Table ── */
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-3">Roll</th>
                <th className="py-3 px-3">Talib & Registration</th>
                <th className="py-3 px-3 text-center">Quran & Tajweed</th>
                <th className="py-3 px-3 text-center">Hadith (দাওরা)</th>
                <th className="py-3 px-3 text-center">Fiqh & Usul</th>
                <th className="py-3 px-3 text-center">Arabic Grammar</th>
                <th className="py-3 px-3 text-center">Islamic History</th>
                <th className="py-3 px-3 text-center">Total (৫০০)</th>
                <th className="py-3 px-3 text-center">Befaq Division (বিভাগ)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {madrasaStudents.map((m) => {
                const stats = calcMadrasa(m);
                return (
                  <tr key={m.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-3 px-3 font-mono font-bold text-primary">#{m.roll}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-on-surface">{m.name}</div>
                      <div className="text-[11px] text-outline font-mono">{m.id}</div>
                    </td>
                    <td className="py-3 px-3 text-center font-semibold text-emerald-700">{m.quranTajweed}</td>
                    <td className="py-3 px-3 text-center">{m.hadithDars}</td>
                    <td className="py-3 px-3 text-center">{m.fiqhUsul}</td>
                    <td className="py-3 px-3 text-center">{m.arabicSarfNahw}</td>
                    <td className="py-3 px-3 text-center">{m.tarikhIslam}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">{stats.total}</td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold font-bn ${stats.gradeBadge}`}>
                        {stats.division}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
