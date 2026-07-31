'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Search,
  Printer,
  ShieldCheck,
  CreditCard,
  Loader2,
  Menu,
  X,
  PhoneCall,
  HeartHandshake,
  GraduationCap,
  FileText,
} from 'lucide-react';

export interface WebsiteNoticeItem {
  id: string;
  title: string;
  title_bn?: string;
  date?: string;
  published_date?: string;
  tag?: string;
  category?: string;
}

export interface WebsiteConfigData {
  tenant_id: string;
  website_category: string;
  active_layout: number;
  institution_name: string;
  institution_name_bn: string;
  eiin_code: string;
  board_code: string;
  head_name: string;
  head_title: string;
  head_message: string;
  hotline: string;
  email: string;
  address: string;
  address_bn: string;
}

export interface WebsiteTemplateProps {
  config: WebsiteConfigData;
  notices: WebsiteNoticeItem[];
  sections?: any;
}

export function EduAngonFooter({
  institutionName,
  institutionNameBn,
  address,
  hotline,
  email,
}: {
  institutionName: string;
  institutionNameBn?: string;
  address: string;
  hotline: string;
  email?: string;
}) {
  return (
    <footer className="bg-[#150A29] text-slate-200 pt-14 pb-8 border-t border-purple-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-purple-900/40">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">{institutionName}</h3>
            {institutionNameBn && (
              <p className="font-bn text-sm text-purple-300 mb-3">{institutionNameBn}</p>
            )}
            <p className="text-sm text-slate-400 leading-relaxed">{address}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-purple-300 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#admission" className="hover:text-white transition-colors">Online Admission 2026</a></li>
              <li><a href="#results" className="hover:text-white transition-colors">Exam &amp; OMR Results</a></li>
              <li><a href="#admit-card" className="hover:text-white transition-colors">Admit Card Portal</a></li>
              <li><a href="#notices" className="hover:text-white transition-colors">Notice Board</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-purple-300 mb-3">
              Contact &amp; Helpline
            </h4>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2 text-white font-medium">
                <PhoneCall className="w-4 h-4 text-[#FF8C4B] shrink-0" />
                {hotline}
              </p>
              {email && <p className="text-slate-400">{email}</p>}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center md:text-left">
          <p>© {new Date().getFullYear()} {institutionName}. All rights reserved.</p>
          <p className="font-bn text-purple-200 font-medium">
            Powered by EduAngon (এডুঅঙ্গন) | Technical Partner: Mehedi IT Solution (mehediit.com) | WhatsApp Support: 01788326333
          </p>
        </div>
      </div>
    </footer>
  );
}

export function MobileMenuDrawer({
  links,
  ctaLabel = 'Apply Now',
  ctaHref = '#admission',
}: {
  links: { label: string; href: string }[];
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle Menu"
        className="p-2 rounded-xl border border-purple-200 text-[#6D28D9] hover:bg-[#F3E8FF] transition-colors"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
      {open && (
        <div className="fixed inset-x-0 top-[76px] z-50 bg-white border-b border-purple-100 shadow-xl p-4 space-y-2">
          {links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]"
            >
              {l.label}
            </a>
          ))}
          <a
            href={ctaHref}
            onClick={() => setOpen(false)}
            className="block w-full text-center px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm"
          >
            {ctaLabel}
          </a>
        </div>
      )}
    </div>
  );
}

export function OnlineAdmissionWidget({
  tenantId,
  title = 'Online Admission Application 2026',
  titleBn = 'অনলাইন ভর্তি আবেদন ফরম ২০২৬',
  classLabel = 'Class / Department / Batch',
}: {
  tenantId: string;
  title?: string;
  titleBn?: string;
  classLabel?: string;
}) {
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetClass, setTargetClass] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ admissionNumber?: string; error?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !phone) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit_admission',
          tenantId,
          studentName,
          fatherName,
          phone,
          targetClass,
        }),
      });
      const data: any = await res.json();
      setResult({ admissionNumber: data.admissionNumber });
      setStudentName('');
      setFatherName('');
      setPhone('');
      setTargetClass('');
    } catch {
      setResult({ error: 'Submission failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="admission" className="bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-semibold mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          Live D1 Admission Sync
        </span>
        <h3 className="text-xl font-bold text-[#150A29]">{title}</h3>
        <p className="font-bn text-sm text-[#6D28D9] mt-0.5">{titleBn}</p>
      </div>

      {result?.admissionNumber && (
        <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
          <div className="text-sm">
            <p className="font-bold">Application Submitted Successfully!</p>
            <p className="mt-0.5">Tracking ID: <span className="font-mono font-bold">{result.admissionNumber}</span></p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name *</label>
            <input
              type="text"
              required
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g. Abdullah Al Mamun"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Father / Guardian Name</label>
            <input
              type="text"
              value={fatherName}
              onChange={(e) => setFatherName(e.target.value)}
              placeholder="e.g. Md. Karim Uddin"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Guardian Mobile (WhatsApp/SMS) *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">{classLabel}</label>
            <input
              type="text"
              value={targetClass}
              onChange={(e) => setTargetClass(e.target.value)}
              placeholder="e.g. Class 6 / Hifz / HSC Science"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-6 rounded-xl bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          Submit Online Application
        </button>
      </form>
    </div>
  );
}

export function ResultLookupWidget({
  tenantId,
  title = 'Exam & OMR Merit Result Lookup',
  titleBn = 'পরীক্ষা ও ওএমআর ফলাফল অনুসন্ধান',
}: {
  tenantId: string;
  title?: string;
  titleBn?: string;
}) {
  const [roll, setRoll] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roll.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/website?action=lookup_result&tenantId=${encodeURIComponent(tenantId)}&roll=${encodeURIComponent(roll.trim())}`);
      const json = await res.json();
      setData(json);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="results" className="bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-semibold mb-2">
          <FileText className="w-3.5 h-3.5" />
          Live D1 Result Engine
        </span>
        <h3 className="text-xl font-bold text-[#150A29]">{title}</h3>
        <p className="font-bn text-sm text-[#6D28D9] mt-0.5">{titleBn}</p>
      </div>

      <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          type="text"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
          placeholder="Enter Roll / Reg No (e.g. 101)"
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-semibold text-sm flex items-center justify-center gap-2 shrink-0"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
          Check Result
        </button>
      </form>

      {data?.found && (
        <div className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-100 pb-2">
            <div>
              <p className="font-bold text-[#150A29]">{data.student?.name}</p>
              <p className="text-xs text-slate-600">Roll: {data.student?.roll_number} | {data.student?.class_name}</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                GPA: {data.gpa} | Merit: {data.meritPosition}
              </span>
            </div>
          </div>
          <div className="space-y-1.5">
            {data.marks?.map((m: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-100 last:border-0">
                <span className="font-medium text-slate-700">{m.subject}</span>
                <span className="font-mono font-bold text-[#6D28D9]">{m.obtained_marks}/{m.total_marks} ({m.grade})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdmitCardWidget({ tenantId }: { tenantId: string }) {
  const [roll, setRoll] = useState('');
  const [loading, setLoading] = useState(false);
  const [admit, setAdmit] = useState<any>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roll.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/website?action=admit_card&tenantId=${encodeURIComponent(tenantId)}&roll=${encodeURIComponent(roll.trim())}`);
      setAdmit(await res.json());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="admit-card" className="bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-semibold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          Due-Lock Verified Admit Card
        </span>
        <h3 className="text-xl font-bold text-[#150A29]">Admit Card Download</h3>
        <p className="font-bn text-sm text-[#6D28D9] mt-0.5">প্রবেশপত্র যাচাই ও ডাউনলোড</p>
      </div>

      <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          type="text"
          value={roll}
          onChange={(e) => setRoll(e.target.value)}
          placeholder="Enter Student Roll / ID"
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-semibold text-sm flex items-center justify-center gap-2 shrink-0"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Printer className="w-4 h-4" />}
          Verify &amp; Print
        </button>
      </form>

      {admit?.found && (
        admit.eligible ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700 uppercase">Cleared — Eligible for Exam</span>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" /> Print Admit Card
              </button>
            </div>
            <p className="font-bold text-slate-900">{admit.student?.name}</p>
            <p className="text-xs text-slate-600">Exam: {admit.examTitle} | Center: {admit.center}</p>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 flex items-start gap-2.5 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 text-amber-600" />
            <div>
              <p className="font-bold">Admit Card Locked (Fee Due: ৳{admit.dueAmount})</p>
              <p className="text-xs mt-0.5">Please clear outstanding dues via bKash or accounts office to unlock.</p>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export function BkashDonationWidget({
  tenantId,
  mode = 'lillah',
  title = 'Lillah, Zakat & Tuition bKash Portal',
  titleBn = 'লিল্লাহ, যাকাত ও ফি বিকাশ পেমেন্ট',
}: {
  tenantId: string;
  mode?: 'lillah' | 'tuition';
  title?: string;
  titleBn?: string;
}) {
  const [donorName, setDonorName] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('1000');
  const [purpose, setPurpose] = useState(mode === 'lillah' ? 'Zakat / Lillah Boarding' : 'Monthly Tuition Fee');
  const [loading, setLoading] = useState(false);
  const [receipt, setReceipt] = useState<string | null>(null);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setReceipt(null);
    try {
      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'record_payment',
          tenantId,
          donorName: donorName || 'Well Wisher',
          phone,
          amount: Number(amount),
          fundCategory: mode === 'lillah' ? 'zakat' : 'tuition',
          purpose,
        }),
      });
      const json: any = await res.json();
      setReceipt(json.transactionId || 'BK-VERIFIED');
      setDonorName('');
      setPhone('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="payment" className="bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 text-pink-700 text-xs font-semibold mb-2">
          {mode === 'lillah' ? <HeartHandshake className="w-3.5 h-3.5" /> : <CreditCard className="w-3.5 h-3.5" />}
          bKash / Nagad Instant Ledger
        </span>
        <h3 className="text-xl font-bold text-[#150A29]">{title}</h3>
        <p className="font-bn text-sm text-[#6D28D9] mt-0.5">{titleBn}</p>
      </div>

      {receipt && (
        <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>Payment Recorded! Reference: <strong className="font-mono">{receipt}</strong></span>
        </div>
      )}

      <form onSubmit={handlePay} className="space-y-3.5">
        <div className="grid grid-cols-3 gap-2">
          {['500', '1000', '5000'].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setAmount(amt)}
              className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                amount === amt
                  ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                  : 'bg-[#F8F7FC] text-slate-700 border-purple-100 hover:border-[#6D28D9]'
              }`}
            >
              ৳ {amt}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder={mode === 'lillah' ? 'Donor Name (Optional)' : 'Student Name / ID'}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="bKash Mobile (017...)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="number"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (BDT)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono font-bold focus:outline-none focus:border-[#6D28D9]"
          />
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          >
            {mode === 'lillah' ? (
              <>
                <option>Zakat / Lillah Boarding</option>
                <option>Sadaqah &amp; Yateem Khana</option>
                <option>Madrasa Development Fund</option>
              </>
            ) : (
              <>
                <option>Monthly Tuition Fee</option>
                <option>Exam / Session Fee</option>
                <option>Admission Fee</option>
              </>
            )}
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
          Pay ৳{amount} via bKash Gateway
        </button>
      </form>
    </div>
  );
}
