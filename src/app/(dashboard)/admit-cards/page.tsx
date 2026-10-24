'use client';

import { useState } from 'react';
import { Ticket, Printer, Lock, Unlock, ShieldAlert, CheckCircle2, User, School, QrCode } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function AdmitCardsPage() {
  const { edition, editionConfig, tenant } = useEdition();

  const schoolStudents = [
    { id: 'SCH-2026-101', roll: '01', name: 'Nusrat Jahan Tanha', nameBn: 'নুসরাত জাহান তানহা', class: 'Class 10 (Science)', dueAmount: 0, room: 'Room 302 (Building 1)', seat: 'Seat A-12', isLocked: false },
    { id: 'SCH-2026-102', roll: '02', name: 'Ahsan Habib Sifat', nameBn: 'আহসান হাবিব সিফাত', class: 'Class 10 (Science)', dueAmount: 0, room: 'Room 302 (Building 1)', seat: 'Seat A-13', isLocked: false },
    { id: 'SCH-2026-103', roll: '03', name: 'Tanjim Ahmed', nameBn: 'তানজিম আহমেদ', class: 'Class 9 (Science)', dueAmount: 3500, room: 'Room 204 (Building 2)', seat: 'Seat B-08', isLocked: true },
  ];

  const madrasaStudents = [
    { id: 'MAD-2026-001', roll: '01', name: 'Abdullah Al Mahmud', nameBn: 'আব্দুল্লাহ আল মাহমুদ', class: 'Hifz Sabaq Group A', dueAmount: 0, room: 'Dars Hall 1 (East Wing)', seat: 'Seat D-01', isLocked: false },
    { id: 'MAD-2026-002', roll: '02', name: 'Tawhidul Islam', nameBn: 'তৌহিদুল ইসলাম', class: 'Hifz Sabaq Group A', dueAmount: 0, room: 'Dars Hall 1 (East Wing)', seat: 'Seat D-02', isLocked: false },
    { id: 'MAD-2026-003', roll: '03', name: 'Muhammad Huzaifa', nameBn: 'মুহাম্মদ হুযাইফা', class: 'Kitab Mishkat', dueAmount: 3000, room: 'Dars Hall 2', seat: 'Seat D-14', isLocked: true },
  ];

  const coachingStudents = [
    { id: 'COA-2026-501', roll: '01', name: 'Farhana Yasmin', nameBn: 'ফারহানা ইয়াসমিন', class: 'DMC Dreamers VIP Morning', dueAmount: 0, room: 'OMR Hall 401', seat: 'Desk 01', isLocked: false },
    { id: 'COA-2026-502', roll: '02', name: 'Tanvir Hasan Shuvo', nameBn: 'তানভীর হাসান শুভ', class: 'DMC Dreamers VIP Morning', dueAmount: 0, room: 'OMR Hall 401', seat: 'Desk 02', isLocked: false },
    { id: 'COA-2026-503', roll: '03', name: 'Sadia Sultana Mim', nameBn: 'সাদিয়া সুলতানা মীম', class: 'Chittagong Medical Batch', dueAmount: 5000, room: 'OMR Hall 402', seat: 'Desk 18', isLocked: true },
  ];

  const initialList = edition === 'school' ? schoolStudents : edition === 'coaching' ? coachingStudents : madrasaStudents;
  const [students, setStudents] = useState(initialList);
  const [selectedStudent, setSelectedStudent] = useState(initialList[0]);
  const [examName] = useState(
    edition === 'school'
      ? 'Annual Examination 2026'
      : edition === 'coaching'
      ? 'Central Medical Model Test 05'
      : 'Befaq Sanabiya Marhala Examination 1448'
  );

  const handleAdminUnlock = (id: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, isLocked: false } : s));
    if (selectedStudent.id === id) {
      setSelectedStudent({ ...selectedStudent, isLocked: false });
    }
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-warning">Due-Lock Financial Gate Active</span>
            <span className="text-label-sm font-display text-outline">Hall Admit Card Engine</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Exam Admit Cards & Due-Lock System</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            বকেয়া ফি সাপেক্ষে প্রবেশপত্র অনুমোদন ও হল সিট বরাদ্দের অ্যাডমিট কার্ড
          </p>
        </div>

        <button
          onClick={() => window.print()}
          disabled={selectedStudent.isLocked}
          className={`btn-primary flex items-center gap-2 ${selectedStudent.isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>Print Valid Admit Cards</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Admit Card Template Canvas */}
        <div className="lg:col-span-7">
          <div className="card space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-surface-container pb-4">
              <h2 className="text-headline-sm font-display text-on-surface">Admit Card Canvas</h2>
              {selectedStudent.isLocked ? (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" />
                  Locked (বকেয়া ৳{selectedStudent.dueAmount})
                </span>
              ) : (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Approved for Exam
                </span>
              )}
            </div>

            {/* Overdue Blocker Overlay */}
            {selectedStudent.isLocked && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <span>Financial Due-Lock Engaged: Tuition Due ৳{selectedStudent.dueAmount}</span>
                </div>
                <p className="text-xs text-red-700 font-bn">
                  বকেয়া ফি পরিশোধ না করায় প্রবেশপত্র মুদ্রণ স্থগিত রয়েছে। সুপারিনটেনডেন্ট স্পেশাল পারমিশন দিতে পারেন।
                </p>
                <button
                  onClick={() => handleAdminUnlock(selectedStudent.id)}
                  className="btn-primary bg-red-700 hover:bg-red-800 text-xs py-1.5 px-3 flex items-center gap-1.5 mt-2"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Admin Emergency Override Unlock</span>
                </button>
              </div>
            )}

            {/* Printable Admit Card Frame */}
            <div className={`p-6 border-2 border-primary/30 rounded-2xl bg-white shadow-sm space-y-5 ${selectedStudent.isLocked ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
              <div className="text-center border-b-2 border-primary/20 pb-4">
                <h3 className="text-xl font-display font-extrabold text-primary">{tenant.name}</h3>
                <p className="text-xs font-bangla text-on-surface">{tenant.nameBn}</p>
                <div className="mt-1">
                  <span className="inline-block px-4 py-0.5 rounded-full bg-primary text-white text-xs font-display font-bold uppercase tracking-wider">
                    Official Admit Card • {examName}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-on-surface">{selectedStudent.name}</h4>
                  <p className="text-xs font-bangla text-on-surface-variant">{selectedStudent.nameBn}</p>
                  <div className="text-xs text-on-surface-variant">
                    {editionConfig.terminology.academicUnit}: <strong>{selectedStudent.class}</strong> | Roll: <strong>{selectedStudent.roll}</strong>
                  </div>
                  <div className="text-xs font-mono font-bold text-primary">Student ID: {selectedStudent.id}</div>
                </div>

                <div className="w-20 h-24 rounded-xl border border-surface-container bg-surface-container-low flex flex-col items-center justify-center text-outline">
                  <User className="w-8 h-8 opacity-40" />
                  <span className="text-[9px] mt-1">Photo</span>
                </div>
              </div>

              {/* Hall Allocation Bar */}
              <div className="grid grid-cols-2 gap-4 bg-surface-container-low p-3.5 rounded-xl text-body-sm">
                <div>
                  <span className="text-[10px] text-outline uppercase block font-semibold">Allocated Exam Hall</span>
                  <span className="font-bold text-primary">{selectedStudent.room}</span>
                </div>
                <div>
                  <span className="text-[10px] text-outline uppercase block font-semibold">Seat Number / Desk</span>
                  <span className="font-bold text-on-surface">{selectedStudent.seat}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-surface-container flex items-end justify-between px-2">
                <div className="text-center">
                  <div className="w-24 h-6 border-b border-dashed border-outline-variant mx-auto" />
                  <span className="text-[10px] text-outline font-bn mt-1 block">পরীক্ষা নিয়ন্ত্রক</span>
                </div>
                <div className="text-center">
                  <div className="w-24 h-6 border-b border-primary mx-auto" />
                  <span className="text-[10px] text-primary font-bold font-bn mt-1 block">প্রতিষ্ঠান প্রধান</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Students List & Due-Lock Controller */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card space-y-4">
            <h3 className="text-title-md font-display font-bold text-on-surface">Candidate Admit Status</h3>
            <div className="space-y-2">
              {students.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedStudent(s)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    selectedStudent.id === s.id ? 'border-primary bg-purple-50/60 shadow-sm' : 'border-surface-container hover:bg-surface-container-low'
                  }`}
                >
                  <div>
                    <div className="font-bold text-on-surface text-body-sm">{s.name}</div>
                    <div className="text-body-xs text-on-surface-variant font-bangla">{s.nameBn} • {s.class}</div>
                  </div>
                  <div className="text-right">
                    {s.isLocked ? (
                      <span className="text-xs font-bold text-red-600 font-mono">Due: ৳{s.dueAmount}</span>
                    ) : (
                      <span className="text-xs font-bold text-emerald-600">Cleared ✓</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
