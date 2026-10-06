'use client';

import { useState } from 'react';
import { Fingerprint, CheckCircle2, AlertCircle, XCircle, Send, Search } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function AttendanceMonitorPage() {
  const { edition, editionConfig } = useEdition();

  const schoolStudents = [
    { id: 'SCH-2026-101', roll: '01', name: 'Nusrat Jahan Tanha', nameBn: 'নুসরাত জাহান তানহা', time: '07:45 AM', method: 'Biometric Fingerprint', status: 'present' },
    { id: 'SCH-2026-102', roll: '02', name: 'Ahsan Habib Sifat', nameBn: 'আহসান হাবিব সিফাত', time: '07:48 AM', method: 'RFID Gate Tap', status: 'present' },
    { id: 'SCH-2026-103', roll: '03', name: 'Tanjim Ahmed', nameBn: 'তানজিম আহমেদ', time: '08:15 AM', method: 'RFID Gate Tap', status: 'late' },
    { id: 'SCH-2026-104', roll: '04', name: 'Sadia Sultana Mim', nameBn: 'সাদিয়া সুলতানা মীম', time: '--:--', method: 'Not Detected', status: 'absent' },
  ];

  const madrasaStudents = [
    { id: 'MAD-2026-001', roll: '01', name: 'Abdullah Al Mahmud', nameBn: 'আব্দুল্লাহ আল মাহমুদ', time: '05:30 AM', method: 'Fajr Biometric Machine', status: 'present' },
    { id: 'MAD-2026-002', roll: '02', name: 'Tawhidul Islam', nameBn: 'তৌহিদুল ইসলাম', time: '05:35 AM', method: 'RFID Card Tap', status: 'present' },
    { id: 'MAD-2026-003', roll: '03', name: 'Muhammad Huzaifa', nameBn: 'মুহাম্মদ হুযাইফা', time: '05:55 AM', method: 'Manual Halqah Entry', status: 'late' },
    { id: 'MAD-2026-004', roll: '04', name: 'Salman Farsi', nameBn: 'সালমান ফারসী', time: '--:--', method: 'Not Detected', status: 'absent' },
  ];

  const coachingStudents = [
    { id: 'COA-2026-501', roll: '01', name: 'Farhana Yasmin', nameBn: 'ফারহানা ইয়াসমিন', time: '07:55 AM', method: 'Batch Terminal Tap', status: 'present' },
    { id: 'COA-2026-502', roll: '02', name: 'Tanvir Hasan Shuvo', nameBn: 'তানভীর হাসান শুভ', time: '08:00 AM', method: 'Batch Terminal Tap', status: 'present' },
    { id: 'COA-2026-503', roll: '03', name: 'Naimur Rahman', nameBn: 'নাঈমুর রহমান', time: '08:25 AM', method: 'Manual Entry', status: 'late' },
    { id: 'COA-2026-504', roll: '04', name: 'Sadia Sultana Mim', nameBn: 'সাদিয়া সুলতানা মীম', time: '--:--', method: 'Not Detected', status: 'absent' },
  ];

  const initialList = edition === 'school' ? schoolStudents : edition === 'coaching' ? coachingStudents : madrasaStudents;
  const [students, setStudents] = useState(initialList);
  const [selectedClass, setSelectedClass] = useState(
    edition === 'school' ? 'Class 10 (Science)' : edition === 'coaching' ? 'DMC Dreamers VIP Morning Batch' : 'Hifzul Quran Sabaq A'
  );
  const [smsSending, setSmsSending] = useState(false);
  const [toast, setToast] = useState('');

  const toggleStatus = (id: string, newStatus: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const lateCount = students.filter(s => s.status === 'late').length;
  const attendanceRate = ((presentCount / students.length) * 100).toFixed(1);

  const handleSendAbsenteeSMS = () => {
    setSmsSending(true);
    setTimeout(() => {
      setSmsSending(false);
      setToast(`Bangla SMS alerts successfully dispatched to ${absentCount} absentee guardians!`);
      setTimeout(() => setToast(''), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-body-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-label-sm font-display text-outline uppercase tracking-wider">IoT Device Node Live</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Daily Biometric & RFID Attendance Monitor</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {editionConfig.name} — রিয়েল-টাইম ফিঙ্গারপ্রিন্ট ও স্মার্ট আরএফআইডি কার্ড ট্র্যাকিং কনসোল
          </p>
        </div>

        <button
          onClick={handleSendAbsenteeSMS}
          disabled={smsSending || absentCount === 0}
          className="btn-primary flex items-center gap-2"
        >
          <Send className={`w-4 h-4 shrink-0 ${smsSending ? 'animate-pulse' : ''}`} />
          <span>{smsSending ? 'Sending SMS...' : `Dispatch SMS to ${absentCount} Absentees`}</span>
        </button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-primary flex items-center justify-center shrink-0">
            <Fingerprint className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-outline uppercase">Attendance Rate</span>
            <p className="text-headline-md font-display font-bold text-on-surface">{attendanceRate}%</p>
            <span className="text-body-xs text-emerald-600 font-bn">আজকের উপস্থিতি হার</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-outline uppercase">Present Count</span>
            <p className="text-headline-md font-display font-bold text-emerald-700">{presentCount} জন</p>
            <span className="text-body-xs text-on-surface-variant font-bn">সময়মত উপস্থিত</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-outline uppercase">Late Arrival</span>
            <p className="text-headline-md font-display font-bold text-amber-700">{lateCount} জন</p>
            <span className="text-body-xs text-on-surface-variant font-bn">নির্ধারিত সময়ের পর</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-outline uppercase">Absent Count</span>
            <p className="text-headline-md font-display font-bold text-red-700">{absentCount} জন</p>
            <span className="text-body-xs text-red-600 font-bn">এসএমএস প্রেরণের জন্য চিহ্নিত</span>
          </div>
        </div>
      </div>

      {/* Attendance Roster Table */}
      <div className="card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container pb-4">
          <h2 className="text-title-md font-display font-bold text-on-surface">
            {editionConfig.terminology.studentPluralBn} উপস্থিতি তালিকা
          </h2>
          <div className="flex items-center gap-3">
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="input-field py-1.5 px-3 text-body-sm"
            >
              {edition === 'school' ? (
                <>
                  <option>Class 10 (Science)</option>
                  <option>Class 9 (Science)</option>
                  <option>Class 8 (Morning)</option>
                </>
              ) : edition === 'coaching' ? (
                <>
                  <option>DMC Dreamers VIP Morning Batch</option>
                  <option>BUET Intensive Day Batch</option>
                </>
              ) : (
                <>
                  <option>Hifzul Quran Sabaq A</option>
                  <option>Nazera Halqah B</option>
                  <option>Mishkat Sharif Dars Hall</option>
                </>
              )}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-4">Roll</th>
                <th className="py-3 px-4">{editionConfig.terminology.studentSingular}</th>
                <th className="py-3 px-4">Punch Time</th>
                <th className="py-3 px-4">Verification Method</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Quick Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-primary">#{s.roll}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-on-surface">{s.name}</div>
                    <div className="text-body-xs font-bangla text-on-surface-variant">{s.nameBn} • {s.id}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono font-medium">{s.time}</td>
                  <td className="py-3.5 px-4 text-outline font-display text-xs">{s.method}</td>
                  <td className="py-3.5 px-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${
                      s.status === 'present' ? 'bg-emerald-100 text-emerald-800' :
                      s.status === 'late' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {s.status === 'present' ? 'Present (উপস্থিত)' : s.status === 'late' ? 'Late (দেরি)' : 'Absent (অনুপস্থিত)'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex gap-1">
                      <button
                        onClick={() => toggleStatus(s.id, 'present')}
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          s.status === 'present' ? 'bg-emerald-600 text-white' : 'bg-surface-container text-on-surface hover:bg-emerald-50'
                        }`}
                      >
                        P
                      </button>
                      <button
                        onClick={() => toggleStatus(s.id, 'late')}
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          s.status === 'late' ? 'bg-amber-600 text-white' : 'bg-surface-container text-on-surface hover:bg-amber-50'
                        }`}
                      >
                        L
                      </button>
                      <button
                        onClick={() => toggleStatus(s.id, 'absent')}
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          s.status === 'absent' ? 'bg-red-600 text-white' : 'bg-surface-container text-on-surface hover:bg-red-50'
                        }`}
                      >
                        A
                      </button>
                    </div>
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
