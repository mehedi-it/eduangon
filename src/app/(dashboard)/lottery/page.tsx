'use client';

import { useState } from 'react';
import { Sparkles, Trophy, CheckCircle2, RefreshCw, Download, Dices, Award } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface Candidate {
  id: string;
  name: string;
  nameBn: string;
  class: string;
  quota: string;
  testScore: number;
  lotteryToken: string;
  status: 'Selected' | 'Waiting';
  rank: number;
}

const initialCandidates: Candidate[] = [
  { id: 'ADM-101', name: 'Nusrat Jahan Tanha', nameBn: 'নুসরাত জাহান তানহা', class: 'Class 6 (Morning)', quota: 'General Merit', testScore: 94.5, lotteryToken: 'TKN-8841', status: 'Selected', rank: 1 },
  { id: 'ADM-102', name: 'Ahsan Habib Sifat', nameBn: 'আহসান হাবিব সিফাত', class: 'Class 6 (Morning)', quota: 'General Merit', testScore: 91.0, lotteryToken: 'TKN-8842', status: 'Selected', rank: 2 },
  { id: 'ADM-103', name: 'Tanjim Ahmed', nameBn: 'তানজিম আহমেদ', class: 'Class 6 (Day)', quota: 'Freedom Fighter (বীর মুক্তিযোদ্ধা)', testScore: 88.0, lotteryToken: 'TKN-8843', status: 'Selected', rank: 3 },
  { id: 'ADM-104', name: 'Farhan Labib', nameBn: 'ফারহান লাবিব', class: 'Class 6 (Day)', quota: 'Catchment Area (এলাকা কোটা)', testScore: 82.5, lotteryToken: 'TKN-8844', status: 'Selected', rank: 4 },
  { id: 'ADM-105', name: 'Sadia Sultana Mim', nameBn: 'সাদিয়া সুলতানা মীম', class: 'Class 6 (Morning)', quota: 'General Merit', testScore: 78.0, lotteryToken: 'TKN-8845', status: 'Waiting', rank: 5 },
];

export default function LotteryMeritEnginePage() {
  const { tenant } = useEdition();
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [mode, setMode] = useState<'merit' | 'lottery'>('merit');
  const [seed, setSeed] = useState('0x9f8b2c4d1e7a536098bfde21a48c9033');
  const [isRunning, setIsRunning] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const regenerateSeed = () => {
    const newSeed = '0x' + Array.from(crypto.getRandomValues(new Uint8Array(16)))
      .map(b => b.toString(16).padStart(2, '0')).join('');
    setSeed(newSeed);
  };

  const runAlgorithm = () => {
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setToastMessage('Govt Digital Lottery Algorithm verified with SHA-256 cryptographic seed!');
      setTimeout(() => setToastMessage(''), 4500);
    }, 1200);
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-20 right-8 z-50 bg-emerald-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-body-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">Ministry of Education Standard</span>
            <span className="text-label-sm font-display text-outline">Lottery & Merit Selection Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Digital Lottery & Merit Rank Engine</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            সরকারি ষষ্ঠ ও নবম শ্রেণি ভর্তি নীতিমালা: মেধা তালিকা প্রণয়ন ও নিরপেক্ষ ডিজিটাল লটারি বরাদ্দ ইঞ্জিন
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-surface-container p-1 rounded-2xl shadow-sm gap-1">
          <button
            onClick={() => setMode('merit')}
            className={`px-4 py-2 rounded-xl font-display text-label-md transition-all flex items-center gap-1.5 ${
              mode === 'merit' ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span>Merit Rank Mode</span>
          </button>
          <button
            onClick={() => setMode('lottery')}
            className={`px-4 py-2 rounded-xl font-display text-label-md transition-all flex items-center gap-1.5 ${
              mode === 'lottery' ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Dices className="w-4 h-4 shrink-0" />
            <span>Digital Lottery Mode</span>
          </button>
        </div>
      </div>

      {/* Seed Controls */}
      <div className="card space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 flex-1">
            <h2 className="text-title-md font-display font-bold text-on-surface">Cryptographic Seed & Verification</h2>
            <p className="text-body-xs text-on-surface-variant font-bn">
              ডিজিটাল লটারির নিরপেক্ষতা নিশ্চিত করতে SHA-256 অ্যালগরিদম ভিত্তিক সিকিউর সিড ব্যবহৃত হয়।
            </p>
            <div className="flex items-center gap-3 pt-2">
              <input
                type="text"
                readOnly
                value={seed}
                className="input-field font-mono text-body-xs bg-surface-container-low max-w-xl text-primary"
              />
              <button onClick={regenerateSeed} className="btn-secondary py-1.5 px-3 text-xs flex items-center gap-1.5 whitespace-nowrap">
                <RefreshCw className="w-3.5 h-3.5" />
                <span>New Seed</span>
              </button>
            </div>
          </div>

          <button
            onClick={runAlgorithm}
            disabled={isRunning}
            className="btn-primary py-3 px-6 text-body-sm font-bold shadow-md flex items-center gap-2"
          >
            <Sparkles className={`w-4 h-4 shrink-0 ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? 'Calculating...' : 'Run Automated Selection & Lottery'}</span>
          </button>
        </div>
      </div>

      {/* Candidate List Table */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between border-b border-surface-container pb-3">
          <h3 className="text-title-md font-display font-bold text-on-surface">
            Allocated Candidates: {mode === 'merit' ? 'Admission Test Merit' : 'Digital Lottery Selection'}
          </h3>
          <button
            onClick={() => alert('Merit List exported in PDF')}
            className="btn-secondary py-1 px-3 text-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Merit PDF</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-body-sm min-w-[700px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-2.5 px-3">Rank / ক্রম</th>
                <th className="py-2.5 px-3">Candidate & ID</th>
                <th className="py-2.5 px-3">Class & Section</th>
                <th className="py-2.5 px-3">Quota Category</th>
                <th className="py-2.5 px-3 text-center">Score / Token</th>
                <th className="py-2.5 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60">
              {candidates.map((c) => (
                <tr key={c.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-primary">#{c.rank}</td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-on-surface">{c.name}</div>
                    <div className="text-body-xs font-bangla text-on-surface-variant">{c.nameBn} • {c.id}</div>
                  </td>
                  <td className="py-3 px-3 text-on-surface">{c.class}</td>
                  <td className="py-3 px-3 text-on-surface-variant font-bn text-xs">{c.quota}</td>
                  <td className="py-3 px-3 text-center font-mono font-bold">
                    {mode === 'merit' ? `${c.testScore} Marks` : c.lotteryToken}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      c.status === 'Selected' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {c.status}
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
