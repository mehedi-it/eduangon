'use client';

import { useState } from 'react';
import { HeartHandshake, Building2, CheckCircle2, Download, Search, ShieldCheck } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

const initialDonations = [
  { id: 'ZKT-2026-0014', donor: 'Alhaj Nurul Islam', phone: '01711-889900', amount: 25000, category: 'Lillah / Zakat', date: '2026-11-15', method: 'Cash / Bank', purpose: 'Orphan Food & Lodging' },
  { id: 'GEN-2026-0029', donor: 'Dr. Mahmudul Hasan', phone: '01811-776655', amount: 10000, category: 'General Fund', date: '2026-11-14', method: 'bKash MFS', purpose: 'Madrasa Maintenance' },
  { id: 'ZKT-2026-0013', donor: 'Haji Mohammad Faruk', phone: '01911-334455', amount: 50000, category: 'Lillah / Zakat', date: '2026-11-10', method: 'Bank Cheque', purpose: 'Kitab & Yateem Sponsorship' },
];

export default function LillahFundPage() {
  const { tenant } = useEdition();
  const [activeLedger, setActiveLedger] = useState<'lillah' | 'general'>('lillah');
  const [donations, setDonations] = useState(initialDonations);
  const [donorName, setDonorName] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [toast, setToast] = useState('');

  const totalZakatLillah = 485000;
  const totalGeneral = 265000;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !donorName) return;
    const newEntry = {
      id: `${activeLedger === 'lillah' ? 'ZKT' : 'GEN'}-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      donor: donorName,
      phone: donorPhone || '01700-000000',
      amount: parseFloat(amount),
      category: activeLedger === 'lillah' ? 'Lillah / Zakat' : 'General Fund',
      date: new Date().toISOString().split('T')[0],
      method: 'Cash / Counter',
      purpose: activeLedger === 'lillah' ? 'Orphan Food & Lodging' : 'General Maintenance',
    };
    setDonations([newEntry, ...donations]);
    setToast(`Donation voucher #${newEntry.id} issued! SMS receipt sent to ${donorName}.`);
    setDonorName('');
    setDonorPhone('');
    setAmount('');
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
            <span className="badge-primary">Strict Shariah Isolation Active</span>
            <span className="text-label-sm font-display text-outline">Lillah vs. Aam Fund Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Islamic Lillah Fund & Zakat Ledger</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            লিল্লাহ বোডিং, যাকাত ও সাধারণ প্রশাসনিক তহবিলের শরীয়ত নির্ধারিত পৃথকীকরণ হিসাব খাতা
          </p>
        </div>

        {/* Dual Ledger Switcher */}
        <div className="flex bg-surface-container p-1 rounded-2xl shadow-sm gap-1">
          <button
            onClick={() => setActiveLedger('lillah')}
            className={`px-4 py-2 rounded-xl font-display text-label-md transition-all flex items-center gap-2 ${
              activeLedger === 'lillah' ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <HeartHandshake className="w-4 h-4 shrink-0" />
            <span>Lillah & Zakat Fund</span>
          </button>
          <button
            onClick={() => setActiveLedger('general')}
            className={`px-4 py-2 rounded-xl font-display text-label-md transition-all flex items-center gap-2 ${
              activeLedger === 'general' ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <span>General Aam Fund</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="card">
          <span className="text-label-sm text-outline uppercase font-semibold">Lillah & Zakat Balance</span>
          <div className="text-headline-lg font-display text-primary mt-1 font-bold">
            ৳ {totalZakatLillah.toLocaleString()}
          </div>
          <p className="text-body-xs text-emerald-600 font-bn mt-0.5">শরীয়ত নির্ধারিত সংরক্ষিত তহবিল</p>
        </div>

        <div className="card">
          <span className="text-label-sm text-outline uppercase font-semibold">Orphan Beneficiaries</span>
          <div className="text-headline-lg font-display text-emerald-700 mt-1 font-bold">124 তালাবা</div>
          <p className="text-body-xs text-outline font-bn mt-0.5">সম্পূর্ণ অবৈতনিক এতিম শিক্ষার্থী</p>
        </div>

        <div className="card">
          <span className="text-label-sm text-outline uppercase font-semibold">Mess Khana Subsidy</span>
          <div className="text-headline-lg font-display text-amber-700 mt-1 font-bold">৳ 1,45,000</div>
          <p className="text-body-xs text-outline font-bn mt-0.5">চলতি মাসের লিল্লাহ খানা খরচ</p>
        </div>

        <div className="card">
          <span className="text-label-sm text-outline uppercase font-semibold">General Aam Balance</span>
          <div className="text-headline-lg font-display text-on-surface mt-1 font-bold">
            ৳ {totalGeneral.toLocaleString()}
          </div>
          <p className="text-body-xs text-outline font-bn mt-0.5">প্রশাসনিক ও সাধারণ ফান্ড</p>
        </div>
      </div>

      {/* Grid: Form + History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <div className="card space-y-5">
            <h2 className="text-title-md font-display font-bold text-on-surface">
              Receive New Donation ({activeLedger === 'lillah' ? 'যাকাত/লিল্লাহ' : 'সাধারণ দান'})
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Donor Full Name (দাতার নাম) *</label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="input-field"
                  placeholder="e.g. Alhaj Nurul Islam"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Donor Phone (মোবাইল নম্বর) *</label>
                <input
                  type="tel"
                  required
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  className="input-field font-mono"
                  placeholder="01711-XXXXXX"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">Donation Amount (টাকার পরিমাণ) *</label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input-field font-mono text-lg font-bold text-primary"
                  placeholder="৳ 0.00"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Issue Donation Receipt & Send SMS</span>
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card space-y-4">
            <div className="flex items-center justify-between border-b border-surface-container pb-3">
              <h3 className="text-title-md font-display font-bold text-on-surface">
                {activeLedger === 'lillah' ? 'Zakat & Lillah Transaction Log' : 'General Fund Transaction Log'}
              </h3>
              <button
                onClick={() => alert('Exporting audit statement in Excel/CSV')}
                className="btn-secondary py-1 px-3 text-xs flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Audit Export</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-body-sm min-w-[500px]">
                <thead>
                  <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                    <th className="py-2.5 px-3">Receipt No</th>
                    <th className="py-2.5 px-3">Donor Name</th>
                    <th className="py-2.5 px-3">Purpose</th>
                    <th className="py-2.5 px-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container/60">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-primary text-xs">{d.id}</td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-on-surface">{d.donor}</div>
                        <div className="text-[11px] text-outline font-mono">{d.phone}</div>
                      </td>
                      <td className="py-3 px-3 text-xs text-on-surface-variant">{d.purpose}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-emerald-700">
                        ৳ {d.amount.toLocaleString()}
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
