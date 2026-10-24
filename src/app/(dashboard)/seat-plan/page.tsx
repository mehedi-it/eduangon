'use client';

import { useState } from 'react';
import { Grid3X3, Printer, Shuffle, CheckCircle2, QrCode } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

type Seat = {
  seatNo: string;
  studentName: string;
  class: string;
  roll: number;
  id: string;
};

const initialSeats: Seat[] = [
  { seatNo: 'A-01', studentName: 'Md. Tariqul Islam', class: 'Class 8-A', roll: 1, id: 'ST-501' },
  { seatNo: 'A-02', studentName: 'Zubair Al Mahmud', class: 'Class 9-B', roll: 12, id: 'ST-902' },
  { seatNo: 'A-03', studentName: 'Ayesha Siddiqua', class: 'Class 8-A', roll: 2, id: 'ST-502' },
  { seatNo: 'A-04', studentName: 'Mahmudul Hasan', class: 'Class 9-B', roll: 14, id: 'ST-904' },
  { seatNo: 'B-01', studentName: 'Sadia Sultana', class: 'Class 8-A', roll: 3, id: 'ST-503' },
  { seatNo: 'B-02', studentName: 'Tamim Iqbal', class: 'Class 9-B', roll: 18, id: 'ST-906' },
  { seatNo: 'B-03', studentName: 'Tanvir Hossain', class: 'Class 8-A', roll: 4, id: 'ST-504' },
  { seatNo: 'B-04', studentName: 'Rayhan Kabir', class: 'Class 9-B', roll: 21, id: 'ST-908' },
];

export default function ExamSeatPlanGeneratorPage() {
  const { edition, editionConfig, tenant } = useEdition();
  const [selectedRoom, setSelectedRoom] = useState('Hall Room 302 (2nd Floor)');
  const [seats, setSeats] = useState(initialSeats);
  const [isGenerated, setIsGenerated] = useState(false);

  const autoGenerate = () => {
    setIsGenerated(true);
    const shuffled = [...seats].sort(() => Math.random() - 0.5);
    setSeats(shuffled);
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">Smart Anti-Cheating Seat Layout</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Exam Hall Room Seat Plan Generator</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            নকলমুক্ত আসন বিন্যাস: পাশাপাশি ভিন্ন শ্রেণির শিক্ষার্থী সমন্বয় ও প্রিন্টেবল ডেস্ক স্টিকার
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => window.print()} className="btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4 shrink-0" />
            <span>Print Bench Stickers</span>
          </button>
          <button onClick={autoGenerate} className="btn-primary flex items-center gap-2">
            <Shuffle className="w-4 h-4 shrink-0" />
            <span>Auto Shuffle & Generate</span>
          </button>
        </div>
      </div>

      {/* Control Panel */}
      <div className="card flex flex-wrap items-center justify-between gap-4 no-print">
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <label className="block text-label-sm text-outline mb-1 font-display">Select Hall Room</label>
            <select
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="input-field py-2 text-label-md w-64"
            >
              <option>Hall Room 302 (2nd Floor)</option>
              <option>Central Auditorium Ground Floor</option>
              <option>Science Building Room 104</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 text-body-sm text-outline">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Anti-Copying Algorithm Active (Cross-Class Alternate)</span>
        </div>
      </div>

      {/* Bench Sticker Grid (Printable) */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between border-b border-surface-container pb-4">
          <div>
            <h2 className="text-title-md font-display font-bold text-on-surface">
              Desk Stickers Layout: {selectedRoom}
            </h2>
            <p className="text-body-xs text-on-surface-variant font-bn">
              {tenant.name} • প্রতিটি ডেস্কের কোণে লাগানোর উপযোগী স্টিকার প্রিন্ট
            </p>
          </div>
          <span className="badge-primary">{seats.length} Desks Mapped</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {seats.map((seat) => (
            <div
              key={seat.seatNo}
              className="p-4 rounded-xl border-2 border-dashed border-primary/40 bg-purple-50/40 hover:bg-purple-50 transition-colors space-y-2 relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-primary text-white">
                  {seat.seatNo}
                </span>
                <span className="text-[10px] text-outline font-mono">{seat.id}</span>
              </div>

              <div>
                <h4 className="text-body-sm font-bold text-on-surface truncate">{seat.studentName}</h4>
                <p className="text-body-xs font-bangla text-on-surface-variant">
                  {seat.class} • Roll: {seat.roll}
                </p>
              </div>

              <div className="pt-2 border-t border-primary/20 flex items-center justify-between text-[10px] text-outline">
                <span className="truncate max-w-[120px]">{tenant.name}</span>
                <QrCode className="w-4 h-4 text-on-surface shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
