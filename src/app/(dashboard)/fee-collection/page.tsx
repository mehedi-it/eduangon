'use client';

import { useState } from 'react';
import { Receipt, Printer, Search, CreditCard, CheckCircle2, Phone, User, QrCode } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function FeeCollectionCounterPage() {
  const { edition, editionConfig, tenant } = useEdition();

  const schoolFeeHeads = [
    { id: 'fh-sch-1', name: 'Monthly Tuition Fee (নভেম্বর মাসিক বেতন)', amount: 2000, selected: true },
    { id: 'fh-sch-2', name: 'Session & Development Fee (সেশন ফি)', amount: 3000, selected: false },
    { id: 'fh-sch-3', name: 'Science Lab & ICT Fee (ল্যাব ও তথ্যপ্রযুক্তি)', amount: 800, selected: true },
    { id: 'fh-sch-4', name: 'School Bus Transport Route 01 (পরিবহন ফি)', amount: 2500, selected: true },
  ];

  const madrasaFeeHeads = [
    { id: 'fh-mad-1', name: 'Monthly Mahana Fee (নভেম্বর মাহানা বেতন)', amount: 1500, selected: true },
    { id: 'fh-mad-2', name: 'Residential Khana & Mess (আবাসিক খানা ফি)', amount: 3500, selected: true },
    { id: 'fh-mad-3', name: 'Annual Befaq Exam Fee (বেফাক পরীক্ষা ফি)', amount: 800, selected: true },
    { id: 'fh-mad-4', name: 'Kitab & Kutubkhana Maintenance (কিতাব চার্জ)', amount: 500, selected: false },
  ];

  const coachingFeeHeads = [
    { id: 'fh-coa-1', name: 'Medical Admission Course 1st Installment (১ম কিস্তি)', amount: 10000, selected: true },
    { id: 'fh-coa-2', name: 'OMR Evaluation & Model Test Series (মডেল টেস্ট)', amount: 3500, selected: true },
    { id: 'fh-coa-3', name: 'Lecture Sheet & Question Bank Set (লেকচার শিট)', amount: 2000, selected: true },
    { id: 'fh-coa-4', name: 'Central Multi-Branch Ranking Portal (আইডি এক্সেস)', amount: 1000, selected: false },
  ];

  const initialFees = edition === 'school' ? schoolFeeHeads : edition === 'coaching' ? coachingFeeHeads : madrasaFeeHeads;

  const [fees, setFees] = useState(initialFees);
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'cash'>('bkash');
  const [trxId, setTrxId] = useState('TRX-BK-99482710');
  const [discount, setDiscount] = useState(0);
  const [toast, setToast] = useState('');

  const toggleFee = (id: string) => {
    setFees(fees.map((f) => (f.id === id ? { ...f, selected: !f.selected } : f)));
  };

  const subTotal = fees.filter((f) => f.selected).reduce((acc, curr) => acc + curr.amount, 0);
  const netPayable = Math.max(0, subTotal - discount);

  const handleCollect = () => {
    const rcpNo = `RCP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setToast(
      `Payment of ৳ ${netPayable.toLocaleString()} collected via ${paymentMethod.toUpperCase()}! Receipt #${rcpNo} generated and SMS dispatched.`
    );
    setTimeout(() => setToast(''), 5000);
  };

  const activeStudent = edition === 'school'
    ? { id: 'SCH-2026-101', name: 'Nusrat Jahan Tanha', nameBn: 'নুসরাত জাহান তানহা', roll: 'Roll 01', class: 'Class 10 (Science)' }
    : edition === 'coaching'
    ? { id: 'COA-2026-501', name: 'Farhana Yasmin', nameBn: 'ফারহানা ইয়াসমিন', roll: 'Roll 01', class: 'DMC Dreamers VIP Batch' }
    : { id: 'MAD-2026-001', name: 'Abdullah Al Mahmud', nameBn: 'আব্দুল্লাহ আল মাহমুদ', roll: 'Roll 01', class: 'Hifz Sabaq Group A' };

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
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">POS Terminal #01 Online</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'school' && 'Tuition & Transport Fee POS Counter'}
            {edition === 'madrasa' && 'Mahana & Khana Fee Collection Counter'}
            {edition === 'coaching' && 'Course Fee & Installment POS Counter'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            বিকাশ, নগদ ও ক্যাশ কাউন্টারে দ্রুত ফি আদায়, ডিজিটাল রসিদ মুদ্রণ ও স্বয়ংক্রিয় বাংলা এসএমএস।
          </p>
        </div>

        <button onClick={() => window.print()} className="btn-secondary flex items-center gap-2">
          <Printer className="w-4 h-4 shrink-0" />
          <span>Print Receipt (রসিদ প্রিন্ট)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Fee Head Selection & Payment Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card space-y-6">
            {/* Student Search Box */}
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">
                Scan Barcode / Search {editionConfig.terminology.studentSingular} ID
              </label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-outline" />
                  <input
                    type="text"
                    defaultValue={activeStudent.id}
                    className="input-field pl-9 font-mono"
                  />
                </div>
                <button className="btn-secondary">Lookup Record</button>
              </div>
            </div>

            {/* Active Student Info Pill */}
            <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-primary font-mono">{activeStudent.id}</span>
                  <h3 className="text-body-md font-bold text-on-surface">{activeStudent.name}</h3>
                </div>
                <p className="text-body-xs font-bangla text-on-surface-variant mt-0.5">
                  {activeStudent.nameBn} • {activeStudent.class} ({activeStudent.roll})
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                Active Enrolled
              </span>
            </div>

            {/* Fee Heads Checklist */}
            <div className="space-y-3">
              <label className="block text-label-md font-display text-on-surface">
                Select Payable Heads ({editionConfig.terminology.feeStructureBn}):
              </label>
              <div className="space-y-2">
                {fees.map((fee) => (
                  <div
                    key={fee.id}
                    onClick={() => toggleFee(fee.id)}
                    className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      fee.selected ? 'border-primary bg-purple-50/60 shadow-sm' : 'border-surface-container hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={fee.selected}
                        onChange={() => {}}
                        className="w-4 h-4 text-primary rounded"
                      />
                      <span className="text-body-sm font-medium text-on-surface">{fee.name}</span>
                    </div>
                    <span className="text-body-md font-bold text-primary font-mono">
                      ৳ {fee.amount.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="block text-label-md font-display text-on-surface">Payment Method (পেমেন্ট মাধ্যম)</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'bkash', label: 'bKash Merchant Direct', color: 'bg-pink-50 text-pink-700 border-pink-200' },
                  { id: 'nagad', label: 'Nagad Direct Pay', color: 'bg-orange-50 text-orange-700 border-orange-200' },
                  { id: 'cash', label: 'Cash Desk Counter', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`p-3 rounded-xl border text-center font-display text-xs font-bold transition-all ${
                      paymentMethod === m.id ? 'ring-2 ring-primary shadow-sm ' + m.color : 'border-surface-container hover:bg-surface-container-low'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trx ID Field */}
            {paymentMethod !== 'cash' && (
              <div>
                <label className="block text-label-md font-display text-on-surface mb-1">MFS Transaction ID (TrxID) *</label>
                <input
                  type="text"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  className="input-field font-mono"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Live Printable Receipt */}
        <div className="lg:col-span-5">
          <div className="card bg-white border-2 border-primary/20 shadow-lg p-6 space-y-6">
            <div className="text-center border-b border-surface-container pb-4 space-y-1">
              <h2 className="text-xl font-display font-extrabold text-primary">{tenant.name}</h2>
              <p className="text-xs font-bangla text-on-surface">{tenant.nameBn}</p>
              <span className="inline-block px-3 py-0.5 rounded-full bg-surface-container text-[11px] font-bold text-outline">
                OFFICIAL PAYMENT RECEIPT
              </span>
            </div>

            <div className="text-xs space-y-1.5 text-on-surface-variant font-mono">
              <div className="flex justify-between">
                <span>Receipt No:</span>
                <strong className="text-on-surface">RCP-2026-0081</strong>
              </div>
              <div className="flex justify-between">
                <span>Student ID:</span>
                <strong className="text-on-surface">{activeStudent.id}</strong>
              </div>
              <div className="flex justify-between">
                <span>Name:</span>
                <strong className="text-on-surface">{activeStudent.name}</strong>
              </div>
              <div className="flex justify-between">
                <span>Program / Unit:</span>
                <strong className="text-on-surface">{activeStudent.class}</strong>
              </div>
              <div className="flex justify-between">
                <span>Method:</span>
                <strong className="text-on-surface uppercase">{paymentMethod} ({trxId})</strong>
              </div>
            </div>

            <div className="border-t border-b border-surface-container py-3 space-y-2">
              {fees
                .filter((f) => f.selected)
                .map((f) => (
                  <div key={f.id} className="flex justify-between text-xs text-on-surface">
                    <span className="truncate max-w-[200px]">{f.name.split('(')[0]}</span>
                    <span className="font-mono font-bold">৳ {f.amount.toLocaleString()}</span>
                  </div>
                ))}
            </div>

            <div className="space-y-1 text-sm font-mono">
              <div className="flex justify-between text-outline">
                <span>Sub-Total:</span>
                <span>৳ {subTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-primary font-display pt-2 border-t border-dashed border-surface-container">
                <span>Net Paid:</span>
                <span>৳ {netPayable.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={handleCollect} className="btn-primary w-full text-center py-3 text-body-md">
              Collect ৳ {netPayable.toLocaleString()} & Issue SMS
            </button>

            <div className="text-center text-[10px] text-outline pt-2 border-t border-surface-container">
              Technical Partner: Mehedi IT Solution (mehediit.com) | 01788326333
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
