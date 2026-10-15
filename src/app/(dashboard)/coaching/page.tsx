'use client';

import { useState } from 'react';
import { Users, ScanLine, Package, Plus, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

const initialBatches = [
  { id: 'BAT-01', name: 'BUET & Engineering Admission 2026', nameBn: 'বুয়েট ও ইঞ্জিনিয়ারিং ভর্তি ব্যাচ', time: 'Mon, Wed, Fri (03:00 PM - 05:00 PM)', enrolled: 45, max: 50, fee: 4500, faculty: 'Engr. Tanvir Ahmed', status: 'Active' },
  { id: 'BAT-02', name: 'Medical College Entrance Prep (Biology Focus)', nameBn: 'মেডিকেল স্পেশাল ড্রিম ব্যাচ', time: 'Sun, Tue, Thu (08:00 AM - 10:00 AM)', enrolled: 38, max: 40, fee: 4000, faculty: 'Dr. Shahadat Hossain', status: 'Active' },
  { id: 'BAT-03', name: 'HSC Board Exam Model Test Crash Course', nameBn: 'এইচএসসি ফাইনাল মডেল টেস্ট ক্র্যাশ কোর্স', time: 'Daily (05:00 PM - 07:00 PM)', enrolled: 60, max: 60, fee: 2500, faculty: 'All Faculty Panel', status: 'Full' },
];

export default function CoachingModulePage() {
  const { editionConfig } = useEdition();
  const [batches] = useState(initialBatches);
  const [toast, setToast] = useState('');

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
            <span className="badge-primary">Competitive Coaching Engine</span>
            <span className="text-label-sm font-display text-outline">Batch & Room Clash Detector</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Coaching Batch Scheduling & Management</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            স্পেশালাইজড ভর্তি ব্যাচ সময়সূচি, রুম ক্যাপাসিটি বার এবং ক্লাশ প্রিভেনশন
          </p>
        </div>

        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4 shrink-0" />
          <span>Create New Batch (নতুন ব্যাচ)</span>
        </button>
      </div>

      {/* Batch Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {batches.map((batch) => (
          <div key={batch.id} className="card flex flex-col justify-between hover:shadow-card-hover transition-all">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-primary">{batch.id}</span>
                  <h3 className="text-title-md font-display font-bold text-on-surface mt-0.5">{batch.name}</h3>
                  <p className="text-body-xs font-bangla text-on-surface-variant">{batch.nameBn}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  batch.status === 'Full' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {batch.status}
                </span>
              </div>

              <div className="bg-surface-container-low p-3.5 rounded-xl space-y-2 text-body-sm">
                <div className="flex items-center justify-between">
                  <span className="text-outline">Schedule:</span>
                  <span className="font-semibold text-on-surface">{batch.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-outline">Faculty Mentor:</span>
                  <span className="font-semibold text-on-surface">{batch.faculty}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-outline">Monthly Fee:</span>
                  <span className="font-bold text-primary">৳ {batch.fee.toLocaleString()}</span>
                </div>
              </div>

              {/* Capacity Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-body-xs font-medium">
                  <span className="text-on-surface-variant">Seat Occupancy ({batch.enrolled}/{batch.max})</span>
                  <span className="text-primary font-bold">{Math.round((batch.enrolled / batch.max) * 100)}%</span>
                </div>
                <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full"
                    style={{ width: `${(batch.enrolled / batch.max) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between">
              <a href="/admission" className="btn-secondary py-1.5 px-3 text-body-xs">
                Enroll Student
              </a>
              <a href="/omr-scanner" className="btn-primary py-1.5 px-3 text-body-xs">
                OMR Tests
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
