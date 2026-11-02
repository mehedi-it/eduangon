'use client';

import { useState } from 'react';
import { DoorOpen, ShieldCheck, CheckCircle2, ScanLine, Clock, Send, AlertTriangle } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface OutPass {
  id: string;
  student: string;
  studentBn: string;
  category: string;
  departure: string;
  returnTime: string;
  guardian: string;
  guardianPhone: string;
  otpVerified: boolean;
  status: 'Approved' | 'Pending OTP' | 'Departed' | 'Returned';
}

const initialPasses: OutPass[] = [
  { id: 'PAS-9821', student: 'Abdullah Al Mahmud', studentBn: 'আব্দুল্লাহ আল মাহমুদ', category: 'Weekend Family Visit', departure: 'Today 02:00 PM', returnTime: 'Tomorrow 06:00 PM', guardian: 'Maulana Rafiqul Islam', guardianPhone: '01711-223344', otpVerified: true, status: 'Approved' },
  { id: 'PAS-9822', student: 'Tawhidul Islam', studentBn: 'তৌহিদুল ইসলাম', category: 'Medical Emergency Doctor Checkup', departure: 'Today 11:30 AM', returnTime: 'Today 04:00 PM', guardian: 'Abdur Rahim', guardianPhone: '01711-998877', otpVerified: true, status: 'Departed' },
  { id: 'PAS-9823', student: 'Salman Farsi', studentBn: 'সালমান ফারসি', category: 'Urgent Family Event', departure: 'Tomorrow 09:00 AM', returnTime: 'Tomorrow 08:00 PM', guardian: 'Haji Faruk', guardianPhone: '01911-334455', otpVerified: false, status: 'Pending OTP' },
];

export default function OutPassSecurityPage() {
  const { tenant } = useEdition();
  const [passes, setPasses] = useState<OutPass[]>(initialPasses);
  const [studentName, setStudentName] = useState('Muhammad Huzaifa (MAD-2026-003)');
  const [passType, setPassType] = useState('Medical Emergency');
  const [reason, setReason] = useState('');
  const [toast, setToast] = useState('');

  const handleCreatePass = (e: React.FormEvent) => {
    e.preventDefault();
    const newPass: OutPass = {
      id: `PAS-${Math.floor(1000 + Math.random() * 9000)}`,
      student: studentName.split('(')[0].trim(),
      studentBn: 'মুহাম্মদ হুযাইফা',
      category: passType,
      departure: 'Today 03:00 PM',
      returnTime: 'Tomorrow 10:00 AM',
      guardian: 'Guardian Phone Alert',
      guardianPhone: '01711-XXXXXX',
      otpVerified: true,
      status: 'Approved',
    };
    setPasses([newPass, ...passes]);
    setToast(`Digital Out-Pass #${newPass.id} issued! Security Gate Sentry notified.`);
    setTimeout(() => setToast(''), 4500);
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">Gate Sentry Security Node</span>
            <span className="text-label-sm font-display text-outline">SMS OTP Two-Way Verification</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Residential Out-Pass & Security Gate</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            আবাসিক ছাত্র ছুটি / গেট পাস অনুমোদন ও অভিভাবক ওটিপি সত্যতা যাচাই
          </p>
        </div>

        <button
          onClick={() => alert('Sentry Barcode & RFID Gate Reader Active.')}
          className="btn-secondary flex items-center gap-2"
        >
          <ScanLine className="w-4 h-4 shrink-0" />
          <span>Gate Scanner Mode</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Request Form */}
        <div className="lg:col-span-5">
          <div className="card space-y-5">
            <h2 className="text-title-md font-display font-bold text-on-surface">Issue New Out-Pass (গেট পাস)</h2>
            <form onSubmit={handleCreatePass} className="space-y-4">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Select Residential Boarder *</label>
                <select
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="input-field"
                >
                  <option>Abdullah Al Mahmud (MAD-2026-001)</option>
                  <option>Tawhidul Islam (MAD-2026-002)</option>
                  <option>Muhammad Huzaifa (MAD-2026-003)</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Pass Category</label>
                <select
                  value={passType}
                  onChange={(e) => setPassType(e.target.value)}
                  className="input-field"
                >
                  <option>Weekend Family Visit (পারিবারিক ছুটি)</option>
                  <option>Medical Emergency (জরুরি চিকিৎসা)</option>
                  <option>Special Religious Event (ওয়াজ/অনুষ্ঠান)</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Destination & Purpose (গন্তব্য ও কারণ)</label>
                <input
                  type="text"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="input-field"
                  placeholder="e.g. Home Visit, Narayanganj"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Verify OTP & Approve Gate Pass</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right: Active Passes Table */}
        <div className="lg:col-span-7">
          <div className="card space-y-4">
            <h3 className="text-title-md font-display font-bold text-on-surface">Active Gate Passes & Status</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-body-sm min-w-[550px]">
                <thead>
                  <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                    <th className="py-2.5 px-3">Pass No</th>
                    <th className="py-2.5 px-3">Talib</th>
                    <th className="py-2.5 px-3">Departure / Return</th>
                    <th className="py-2.5 px-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container/60">
                  {passes.map((p) => (
                    <tr key={p.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-primary text-xs">{p.id}</td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-on-surface">{p.student}</div>
                        <div className="text-[11px] text-outline font-bn">{p.studentBn}</div>
                      </td>
                      <td className="py-3 px-3 text-xs">
                        <div>Out: <strong>{p.departure}</strong></div>
                        <div className="text-outline">In: {p.returnTime}</div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          p.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                          p.status === 'Departed' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
