'use client';

import { useState } from 'react';
import { Wallet, CheckCircle2, Download, Send, User, Award, ArrowUpRight } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function HrPayrollPage() {
  const { edition, editionConfig, tenant } = useEdition();

  const schoolStaff = [
    { id: 'STF-SCH-01', name: 'Md. Rafiqul Islam', nameBn: 'মো. রফিকুল ইসলাম', designation: 'Senior Teacher (Bangla)', type: 'MPO Registered', basic: 29000, allowances: 8500, deductions: 1500, status: 'Paid' },
    { id: 'STF-SCH-02', name: 'Tanvir Ahmed', nameBn: 'তানভীর আহমেদ', designation: 'Assistant Teacher (English)', type: 'MPO Registered', basic: 24000, allowances: 7200, deductions: 1200, status: 'Paid' },
    { id: 'STF-SCH-03', name: 'Farhana Khanom', nameBn: 'ফারহানা খানম', designation: 'Lecturer (Chemistry)', type: 'Non-MPO Permanent', basic: 26000, allowances: 6500, deductions: 1000, status: 'Pending' },
    { id: 'STF-SCH-04', name: 'Ziaur Rahman', nameBn: 'জিয়াউর রহমান', designation: 'Teacher (Mathematics)', type: 'Non-MPO Permanent', basic: 25000, allowances: 6000, deductions: 1000, status: 'Pending' },
  ];

  const madrasaStaff = [
    { id: 'STF-MAD-01', name: 'Maulana Abdur Rahman', nameBn: 'মাওলানা আব্দুর রহমান', designation: 'Shaikhul Hadith (মুহতামিম)', type: 'Permanent Asatiza', basic: 35000, allowances: 5000, deductions: 1000, status: 'Paid' },
    { id: 'STF-MAD-02', name: 'Qari Zakir Hossain', nameBn: 'ক্বারী জাকির হোসেন', designation: 'Head Qari (Hifz Halqah)', type: 'Permanent Asatiza', basic: 28000, allowances: 4000, deductions: 500, status: 'Paid' },
    { id: 'STF-MAD-03', name: 'Mufti Mahmud Hasan', nameBn: 'মুফতী মাহমুদ হাসান', designation: 'Senior Ustad (Fiqh & Dars)', type: 'Permanent Asatiza', basic: 30000, allowances: 4500, deductions: 800, status: 'Pending' },
    { id: 'STF-MAD-04', name: 'Qari Habibullah', nameBn: 'ক্বারী হাবিবুল্লাহ', designation: 'Night Warden & Hifz Ustad', type: 'Residential Warden', basic: 22000, allowances: 4000, deductions: 500, status: 'Pending' },
  ];

  const coachingStaff = [
    { id: 'STF-COA-01', name: 'Dr. Tanvir Ahmed (DMC)', nameBn: 'ডা. তানভীর আহমেদ', designation: 'Guest Faculty (Biology)', type: 'Per-Lecture & Script', basic: 0, allowances: 36000, deductions: 1800, status: 'Paid', detail: '24 Classes @ ৳1500' },
    { id: 'STF-COA-02', name: 'Engr. Shuvo (BUET)', nameBn: 'প্রকৌশলী শুভ', designation: 'Guest Faculty (Physics)', type: 'Per-Lecture & Script', basic: 0, allowances: 32000, deductions: 1600, status: 'Paid', detail: '20 Classes @ ৳1600' },
    { id: 'STF-COA-03', name: 'Dr. Naimur (SSMC)', nameBn: 'ডা. নাঈমুর রহমান', designation: 'Senior Mentor (Chemistry)', type: 'Per-Lecture & Script', basic: 0, allowances: 28500, deductions: 1400, status: 'Pending', detail: '19 Classes @ ৳1500' },
    { id: 'STF-COA-04', name: 'Kazi Shafiqul Islam', nameBn: 'কাজী শফিকুল ইসলাম', designation: 'Branch Manager & Admission Head', type: 'Full-Time Staff', basic: 35000, allowances: 7500, deductions: 1500, status: 'Pending', detail: 'Full-time Monthly' },
  ];

  const [staff, setStaff] = useState(edition === 'school' ? schoolStaff : edition === 'coaching' ? coachingStaff : madrasaStaff);
  const [selectedMonth] = useState('November 2026');
  const [toast, setToast] = useState('');

  const calculateNet = (s: any) => s.basic + s.allowances - s.deductions;
  const totalPayroll = staff.reduce((sum, s) => sum + calculateNet(s), 0);

  const handleDisburse = (id: string) => {
    setStaff(prev => prev.map(s => s.id === id ? { ...s, status: 'Paid' } : s));
    setToast(`Payment disbursed for staff ID ${id}! Advice slip and SMS queued.`);
    setTimeout(() => setToast(''), 4000);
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
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">Salary Month: {selectedMonth}</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'school' && 'Staff & MPO / Non-MPO Payroll Engine'}
            {edition === 'madrasa' && 'Asatiza Kiram Hadya & Staff Allowance'}
            {edition === 'coaching' && 'Faculty Lecture Honorarium & Payroll'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {edition === 'school' && 'সরকারি এমপিও ও নন-এমপিও শিক্ষক কর্মচারীদের মাসিক বেতন বিবরণী ও পে-স্লিপ'}
            {edition === 'madrasa' && 'আসাতেজায়ে কিরামের হাদিয়া, খোরাকি ভাতা ও কর্মকর্তা বেতন প্রদান'}
            {edition === 'coaching' && 'অতিথি শিক্ষক ক্লাস-ভিত্তিক লেকচার সম্মানী, খাতা মূল্যায়ন ও পে-রোল'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => alert('Bank Advice Statement exported successfully.')}
            className="btn-secondary flex items-center gap-2"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Export Bank Advice</span>
          </button>
          <button
            onClick={() => {
              setStaff(prev => prev.map(s => ({ ...s, status: 'Paid' })));
              setToast('All salaries & honorariums disbursed! Bank advice dispatched.');
              setTimeout(() => setToast(''), 4000);
            }}
            className="btn-primary flex items-center gap-2"
          >
            <Wallet className="w-4 h-4 shrink-0" />
            <span>1-Click Disburse All</span>
          </button>
        </div>
      </div>

      {/* Summary KPI Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card">
          <span className="text-label-sm text-outline uppercase">Total Monthly Disbursal</span>
          <p className="text-headline-md font-display font-bold text-primary mt-1">
            ৳ {totalPayroll.toLocaleString()}
          </p>
          <span className="text-body-xs text-emerald-600 font-bn">অনুমোদিত বাজেট সীমার মধ্যে</span>
        </div>
        <div className="card">
          <span className="text-label-sm text-outline uppercase">Disbursed Count</span>
          <p className="text-headline-md font-display font-bold text-on-surface mt-1">
            {staff.filter(s => s.status === 'Paid').length} / {staff.length}
          </p>
          <span className="text-body-xs text-on-surface-variant font-bn">কর্মকর্তা ও শিক্ষকমণ্ডলী</span>
        </div>
        <div className="card">
          <span className="text-label-sm text-outline uppercase">Pending Payment</span>
          <p className="text-headline-md font-display font-bold text-amber-700 mt-1">
            ৳ {staff.filter(s => s.status === 'Pending').reduce((sum, s) => sum + calculateNet(s), 0).toLocaleString()}
          </p>
          <span className="text-body-xs text-on-surface-variant font-bn">পরবর্তী অনুমোদন সাপেক্ষে</span>
        </div>
      </div>

      {/* Staff Payroll Table */}
      <div className="card space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-4">Employee / Faculty</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Basic / Base</th>
                <th className="py-3 px-4 text-right">Allowances</th>
                <th className="py-3 px-4 text-right">Deductions</th>
                <th className="py-3 px-4 text-right">Net Payable</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {staff.map((s: any) => {
                const net = calculateNet(s);
                return (
                  <tr key={s.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-on-surface">{s.name}</div>
                      <div className="text-body-xs text-on-surface-variant font-bangla">{s.nameBn} • {s.designation}</div>
                      {s.detail && <div className="text-[11px] text-primary font-mono mt-0.5">{s.detail}</div>}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-surface-container text-on-surface">
                        {s.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono">৳ {s.basic.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-right font-mono text-emerald-700">+৳ {s.allowances.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-right font-mono text-red-600">-৳ {s.deductions.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-primary text-base">
                      ৳ {net.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        s.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {s.status === 'Pending' ? (
                        <button
                          onClick={() => handleDisburse(s.id)}
                          className="btn-primary py-1.5 px-3 text-body-xs"
                        >
                          Disburse
                        </button>
                      ) : (
                        <span className="text-body-xs text-outline font-medium">Disbursed ✓</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
