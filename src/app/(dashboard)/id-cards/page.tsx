'use client';

import { useState } from 'react';
import { CreditCard, Printer, User, QrCode, School, Building2, BookMarked, Target } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function PvcIdCardStudioPage() {
  const { edition, editionConfig, tenant } = useEdition();

  const schoolStudents = [
    { id: 'SCH-2026-101', roll: '01', name: 'Nusrat Jahan Tanha', nameBn: 'নুসরাত জাহান তানহা', class: 'Class 10 (Science)', blood: 'A+', phone: '01811-554433', rfid: 'RFID-SCH-01', selected: true },
    { id: 'SCH-2026-102', roll: '02', name: 'Ahsan Habib Sifat', nameBn: 'আহসান হাবিব সিফাত', class: 'Class 10 (Science)', blood: 'B+', phone: '01911-443322', rfid: 'RFID-SCH-02', selected: true },
    { id: 'SCH-2026-103', roll: '03', name: 'Tanjim Ahmed', nameBn: 'তানজিম আহমেদ', class: 'Class 9 (Science)', blood: 'O+', phone: '01711-223344', rfid: 'RFID-SCH-03', selected: false },
  ];

  const madrasaStudents = [
    { id: 'MAD-2026-001', roll: '01', name: 'Abdullah Al Mahmud', nameBn: 'আব্দুল্লাহ আল মাহমুদ', class: 'Hifz Sabaq Group A', blood: 'B+', phone: '01711-223344', rfid: 'RFID-MAD-01', selected: true },
    { id: 'MAD-2026-002', roll: '02', name: 'Tawhidul Islam', nameBn: 'তৌহিদুল ইসলাম', class: 'Hifz Sabaq Group A', blood: 'O+', phone: '01711-998877', rfid: 'RFID-MAD-02', selected: true },
    { id: 'MAD-2026-003', roll: '03', name: 'Muhammad Huzaifa', nameBn: 'মুহাম্মদ হুযাইফা', class: 'Kitab Mishkat', blood: 'A+', phone: '01811-332211', rfid: 'RFID-MAD-03', selected: false },
  ];

  const coachingStudents = [
    { id: 'COA-2026-501', roll: '01', name: 'Farhana Yasmin', nameBn: 'ফারহানা ইয়াসমিন', class: 'DMC Dreamers VIP Morning', blood: 'AB+', phone: '01511-332211', rfid: 'RFID-COA-01', selected: true },
    { id: 'COA-2026-502', roll: '02', name: 'Tanvir Hasan Shuvo', nameBn: 'তানভীর হাসান শুভ', class: 'DMC Dreamers VIP Morning', blood: 'B+', phone: '01711-889900', rfid: 'RFID-COA-02', selected: true },
    { id: 'COA-2026-503', roll: '03', name: 'Sadia Sultana Mim', nameBn: 'সাদিয়া সুলতানা মীম', class: 'Chittagong Medical Batch', blood: 'O+', phone: '01811-776655', rfid: 'RFID-COA-03', selected: false },
  ];

  const initialList = edition === 'school' ? schoolStudents : edition === 'coaching' ? coachingStudents : madrasaStudents;
  const [students, setStudents] = useState(initialList);
  const [selectedStudent, setSelectedStudent] = useState(initialList[0]);

  const toggleSelect = (id: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">CR80 PVC Standard (85.60 × 53.98 mm)</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">PVC Student ID Card Print Studio</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            ডিজিটাল পিভিসি আইডি কার্ড ডিজাইন, বারকোড ও আরএফআইডি প্রস্তুতকরণ
          </p>
        </div>

        <button onClick={() => window.print()} className="btn-primary flex items-center gap-2">
          <Printer className="w-4 h-4 shrink-0" />
          <span>Print Selected PVC Cards</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Interactive CR80 ID Card Live Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card space-y-6">
            <h2 className="text-headline-sm font-display text-on-surface">Real-Time CR80 Card Preview</h2>

            {/* Front of ID Card */}
            <div className="w-full max-w-[340px] mx-auto aspect-[1/1.58] rounded-2xl overflow-hidden shadow-2xl border border-outline-variant bg-gradient-to-b from-primary via-purple-800 to-indigo-900 text-white flex flex-col justify-between p-5 relative">
              <div className="text-center space-y-1">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center mx-auto text-white">
                  <School className="w-5 h-5 shrink-0" />
                </div>
                <h3 className="font-bold text-[13px] tracking-wide uppercase truncate px-2">{tenant.name}</h3>
                <p className="text-[10px] text-white/80 font-bn truncate px-2">{tenant.nameBn}</p>
              </div>

              <div className="text-center space-y-2">
                <div className="w-24 h-24 rounded-full bg-white/10 border-2 border-white/40 mx-auto flex items-center justify-center overflow-hidden">
                  <User className="w-12 h-12 text-white/80" />
                </div>
                <div>
                  <h4 className="font-bold text-[16px]">{selectedStudent.name}</h4>
                  <p className="text-[12px] text-white/90 font-bn">{selectedStudent.nameBn}</p>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-mono mt-1 font-semibold">
                    {selectedStudent.class}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-mono">
                <div>
                  <span className="text-white/60 block text-[9px]">STUDENT ID</span>
                  <span className="font-bold">{selectedStudent.id}</span>
                </div>
                <div>
                  <span className="text-white/60 block text-[9px]">BLOOD</span>
                  <span className="font-bold text-red-300">{selectedStudent.blood}</span>
                </div>
                <div>
                  <span className="text-white/60 block text-[9px]">RFID CHIP</span>
                  <span className="font-bold">{selectedStudent.rfid}</span>
                </div>
              </div>
            </div>

            <div className="text-center text-xs text-outline font-bn">
              কার্ড প্রিন্টিং সাইজ: CR80 থার্মাল পিভিসি প্রিন্টার উপযোগী।
            </div>
          </div>
        </div>

        {/* Right: Student Print Queue */}
        <div className="lg:col-span-7 space-y-4">
          <div className="card space-y-4">
            <div className="flex items-center justify-between border-b border-surface-container pb-3">
              <div>
                <h3 className="text-title-md font-display font-bold text-on-surface">Queue & Batch Selection</h3>
                <p className="text-body-xs font-bangla text-on-surface-variant">প্রিন্টের জন্য শিক্ষার্থী তালিকা</p>
              </div>
              <span className="badge-primary">
                {students.filter(s => s.selected).length} Cards Selected
              </span>
            </div>

            <div className="space-y-2">
              {students.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedStudent(s)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    selectedStudent.id === s.id ? 'border-primary bg-purple-50/60 shadow-sm' : 'border-surface-container hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={s.selected}
                      onChange={(e) => {
                        e.stopPropagation();
                        toggleSelect(s.id);
                      }}
                      className="w-4 h-4 text-primary rounded"
                    />
                    <div>
                      <div className="font-bold text-on-surface text-body-sm">{s.name}</div>
                      <div className="text-body-xs text-on-surface-variant font-bangla">{s.nameBn} • {s.class} ({s.roll})</div>
                    </div>
                  </div>
                  <div className="text-right font-mono text-body-xs text-outline">
                    <div>{s.id}</div>
                    <div className="text-primary font-bold">Blood: {s.blood}</div>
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
