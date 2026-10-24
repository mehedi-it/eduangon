'use client';

import { useState } from 'react';
import { ScanLine, Upload, Sparkles, CheckCircle2, AlertTriangle, Send, Trophy, Users, Search, RefreshCw, Eye } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface OMRExamResult {
  id: string;
  rank: number;
  rollNumber: string;
  studentName: string;
  batch: string;
  branch: string;
  correct: number;
  wrong: number;
  skipped: number;
  negativeMarks: number;
  netScore: number;
  percentile: string;
  smsStatus: 'sent' | 'pending';
}

const initialResults: OMRExamResult[] = [
  {
    id: 'omr-res-01',
    rank: 1,
    rollNumber: 'MED-2601',
    studentName: 'Farhana Yasmin',
    batch: 'DMC Dreamers VIP Batch',
    branch: 'Farmgate Main Branch',
    correct: 92,
    wrong: 5,
    skipped: 3,
    negativeMarks: 1.25,
    netScore: 90.75,
    percentile: '99.8%',
    smsStatus: 'sent',
  },
  {
    id: 'omr-res-02',
    rank: 2,
    rollNumber: 'MED-2609',
    studentName: 'Tanvir Hasan Shuvo',
    batch: 'DMC Dreamers VIP Batch',
    branch: 'Uttara Branch',
    correct: 89,
    wrong: 6,
    skipped: 5,
    negativeMarks: 1.50,
    netScore: 87.50,
    percentile: '99.1%',
    smsStatus: 'sent',
  },
  {
    id: 'omr-res-03',
    rank: 3,
    rollNumber: 'MED-2614',
    studentName: 'Sadia Sultana Mim',
    batch: 'Chittagong Medical Target',
    branch: 'Chattogram Chawkbazar',
    correct: 88,
    wrong: 8,
    skipped: 4,
    negativeMarks: 2.00,
    netScore: 86.00,
    percentile: '98.5%',
    smsStatus: 'pending',
  },
  {
    id: 'omr-res-04',
    rank: 4,
    rollNumber: 'MED-2632',
    studentName: 'Naimur Rahman',
    batch: 'DMC Dreamers VIP Batch',
    branch: 'Farmgate Main Branch',
    correct: 85,
    wrong: 10,
    skipped: 5,
    negativeMarks: 2.50,
    netScore: 82.50,
    percentile: '97.2%',
    smsStatus: 'pending',
  },
];

export default function OMRScannerPage() {
  const { tenant } = useEdition();
  const [results, setResults] = useState<OMRExamResult[]>(initialResults);
  const [examName, setExamName] = useState('Medical Model Test 05 — Biology & Chemistry (100 Marks)');
  const [negativeFactor, setNegativeFactor] = useState<number>(0.25);
  const [isScanning, setIsScanning] = useState(false);
  const [toast, setToast] = useState('');

  const triggerScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setToast('Successfully scanned 42 OMR sheets! Merit list updated.');
      setTimeout(() => setToast(''), 4000);
    }, 1200);
  };

  const blastSMS = () => {
    setResults(prev => prev.map(r => ({ ...r, smsStatus: 'sent' })));
    setToast('SMS blast sent to all 42 candidates and guardians with individual score breakdowns!');
    setTimeout(() => setToast(''), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className="fixed top-20 right-8 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-body-sm font-medium">{toast}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-label-sm font-semibold bg-blue-100 text-blue-800">
              Coaching & Admission Edition
            </span>
            <span className="text-body-sm text-on-surface-variant">Automated Evaluation Engine</span>
          </div>
          <h1 className="text-headline-md font-display text-on-surface">
            OMR Sheet Scanner & Merit Engine <span className="font-bangla font-normal text-on-surface-variant text-title-lg">(ওএমআর স্ক্যানার ও নেগেটিভ মার্কিং মেরিট)</span>
          </h1>
          <p className="text-body-sm text-on-surface-variant font-bn mt-1">
            ডিজিটাল ওএমআর শিট মূল্যায়ন, -০.২৫ / -০.৫০ নেগেটিভ মার্কিং সমন্বয়, সেন্ট্রাল মাল্টি-ব্রাঞ্চ মেরিট র‍্যাংক এবং ১-ক্লিকে রেজাল্ট এসএমএস।
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={blastSMS}
            className="btn-secondary flex items-center gap-2 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border-emerald-200"
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>1-Click SMS Result Blast</span>
          </button>

          <button
            onClick={triggerScan}
            disabled={isScanning}
            className="btn-primary flex items-center gap-2"
          >
            <ScanLine className={`w-4 h-4 shrink-0 ${isScanning ? 'animate-spin' : ''}`} />
            <span>{isScanning ? 'Scanning Sheets...' : 'Upload & Process OMR Batch'}</span>
          </button>
        </div>
      </div>

      {/* Control Banner: Active Exam & Negative Marking Factor */}
      <div className="card bg-purple-50/60 border border-purple-200 p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1 w-full md:w-auto">
          <span className="text-label-sm font-bold text-primary uppercase tracking-wider block">Target Examination</span>
          <h3 className="text-title-md font-display font-bold text-on-surface">{examName}</h3>
          <p className="text-body-xs text-on-surface-variant">100 MCQs • 1 Hour Duration • Central Multi-Branch Live Ranking</p>
        </div>

        <div className="flex items-center gap-4 bg-white px-4 py-2.5 rounded-xl border border-purple-100 shadow-sm">
          <span className="text-label-sm font-display text-on-surface font-semibold">Negative Marking Rule:</span>
          <div className="flex gap-1.5">
            {[0.25, 0.50, 0.00].map((factor) => (
              <button
                key={factor}
                onClick={() => setNegativeFactor(factor)}
                className={`px-3 py-1 rounded-lg text-body-xs font-bold transition-all ${
                  negativeFactor === factor
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                }`}
              >
                -{factor.toFixed(2)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-primary flex items-center justify-center shrink-0">
            <ScanLine className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Total Evaluated (মূল্যায়িত শিট)</span>
            <span className="text-headline-md font-bold text-on-surface">348 টি</span>
            <span className="text-label-sm text-emerald-600 block mt-0.5 font-bn">১০০% স্ক্যান নির্ভুলতা</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Highest Net Score (সর্বোচ্চ)</span>
            <span className="text-headline-md font-bold text-on-surface">90.75</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">Farhana (DMC Dreamers)</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Average Net Score (গড় নম্বর)</span>
            <span className="text-headline-md font-bold text-on-surface">68.40</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">কাট অফ মার্কস: ৬৫.০০</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Send className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">SMS Notification (ফলাফল বার্তা)</span>
            <span className="text-headline-md font-bold text-on-surface">
              {results.filter(r => r.smsStatus === 'sent').length} / {results.length}
            </span>
            <span className="text-label-sm text-emerald-600 block mt-0.5 font-bn">অভিভাবক ও শিক্ষার্থীর মোবাইলে</span>
          </div>
        </div>
      </div>

      {/* Central Merit Tabulation Table */}
      <div className="card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-title-md font-display font-bold text-on-surface">
              Central Multi-Branch Merit List <span className="font-bangla font-normal text-body-sm text-on-surface-variant">(কেন্দ্রীয় সমন্বিত মেধা তালিকা)</span>
            </h2>
            <p className="text-body-xs text-on-surface-variant font-bn">নেগেটিভ মার্কিং কর্তনের পর স্বয়ংক্রিয়ভাবে প্রস্তুতকৃত মেধাক্রম।</p>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Search roll, name, batch..."
              className="input-field py-1.5 px-3 text-body-sm max-w-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-4">Rank (মেরিট)</th>
                <th className="py-3 px-4">Student & Roll</th>
                <th className="py-3 px-4">Batch & Branch</th>
                <th className="py-3 px-4 text-center">Correct (+1)</th>
                <th className="py-3 px-4 text-center">Wrong (-{negativeFactor})</th>
                <th className="py-3 px-4 text-center">Skipped</th>
                <th className="py-3 px-4 text-right">Net Score</th>
                <th className="py-3 px-4 text-center">SMS Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {results.map((res) => (
                <tr key={res.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full font-display font-bold text-xs ${
                      res.rank === 1 ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-300' :
                      res.rank === 2 ? 'bg-slate-200 text-slate-800' :
                      res.rank === 3 ? 'bg-orange-100 text-orange-800' :
                      'bg-surface-container text-on-surface'
                    }`}>
                      #{res.rank}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-on-surface">{res.studentName}</div>
                    <div className="text-[11px] text-outline font-mono">{res.rollNumber}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="text-on-surface">{res.batch}</div>
                    <div className="text-[11px] text-on-surface-variant font-bangla">{res.branch}</div>
                  </td>
                  <td className="py-3 px-4 text-center font-bold text-emerald-700">{res.correct}</td>
                  <td className="py-3 px-4 text-center font-bold text-red-600">{res.wrong} (-{res.negativeMarks})</td>
                  <td className="py-3 px-4 text-center text-outline">{res.skipped}</td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-title-sm font-display font-extrabold text-primary">
                      {res.netScore.toFixed(2)}
                    </span>
                    <span className="block text-[10px] text-on-surface-variant">Top {res.percentile}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      res.smsStatus === 'sent' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {res.smsStatus === 'sent' ? 'Sent (প্রেরিত)' : 'Pending'}
                    </span>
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
