'use client';

import React from 'react';
import {
  Landmark,
  ShieldCheck,
  Users,
  Calendar,
  CreditCard,
  Download,
  PhoneCall,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  OnlineAdmissionWidget,
  ResultLookupWidget,
  AdmitCardWidget,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function CollegeLayout3({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Govt. Model Degree & HSC College';
  const instNameBn = config.institution_name_bn || 'সরকারি কলেজ ও ডিগ্রি বিশ্ববিদ্যালয়';

  const navLinks = [
    { label: 'XI Admission', href: '#admission' },
    { label: 'Seat Capacity', href: '#seats' },
    { label: 'Results', href: '#results' },
    { label: 'Admit Card', href: '#admit-card' },
    { label: 'bKash Fee', href: '#payment' },
  ];

  const quotas = [
    { group: 'HSC Science (Morning & Day)', seats: 450, minGpa: 'GPA 4.50' },
    { group: 'HSC Business Studies', seats: 300, minGpa: 'GPA 3.50' },
    { group: 'HSC Humanities', seats: 250, minGpa: 'GPA 3.00' },
    { group: 'NU Honours (4 Departments)', seats: 400, minGpa: 'NU Merit List' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <Landmark className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-base sm:text-lg text-[#150A29] leading-tight">
                {instName}
              </h1>
              <p className="font-bn text-xs text-[#6D28D9]">{instNameBn} | ডিজিটাল একাদশ ভর্তি পোর্টাল</p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href="#admission" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold">
              XI Admission Apply
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="XI Admission" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#5300b7] to-[#7C3AED] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-300" /> EIIN: {config.eiin_code} • XI Class &amp; NU Portal
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl">
            Online Academic &amp; Admission Portal
          </h2>
          <p className="font-bn text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            একাদশ শ্রেণি ডিজিটাল ভর্তি, সিট ক্যাপাসিটি, রুটিন, প্রবেশপত্র এবং বিকাশে কলেজ ফি পরিশোধ।
          </p>
        </div>
      </section>

      {/* Seat Capacity & Quota */}
      <section id="seats" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-2xl border border-purple-100 p-6 sm:p-8 shadow-sm">
          <h3 className="font-display font-bold text-xl text-[#150A29] flex items-center gap-2 mb-5">
            <Users className="w-5 h-5 text-[#6D28D9]" /> Seat Capacity &amp; Quota (2026–2027)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quotas.map((q) => (
              <div key={q.group} className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100">
                <p className="font-bold text-sm text-[#150A29]">{q.group}</p>
                <p className="text-2xl font-black text-[#6D28D9] mt-2">{q.seats} Seats</p>
                <p className="text-xs text-slate-600 mt-1">Min Requirement: {q.minGpa}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Portals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} title="Digital XI / Honours Admission" classLabel="Group / Department" />
        <BkashDonationWidget
          tenantId={config.tenant_id}
          mode="tuition"
          title="bKash College Admission & Tuition Fee"
          titleBn="বিকাশে ভর্তি ও মাসিক ফি পরিশোধ"
        />
        <ResultLookupWidget tenantId={config.tenant_id} title="In-Course & Board Result Lookup" />
        <AdmitCardWidget tenantId={config.tenant_id} />
      </section>

      {/* Routine & Contact */}
      <section className="bg-white border-t border-purple-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#6D28D9]" />
            <div>
              <p className="font-bold text-sm text-[#150A29]">Class Routine &amp; Academic Calendar 2026</p>
              <p className="text-xs text-slate-500">Updated for HSC 1st/2nd Year &amp; NU Honours</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Download Routine PDF
            </button>
            <span className="text-xs font-semibold text-[#6D28D9] flex items-center gap-1">
              <PhoneCall className="w-4 h-4" /> {config.hotline}
            </span>
          </div>
        </div>
      </section>

      <EduAngonFooter
        institutionName={instName}
        institutionNameBn={instNameBn}
        address={config.address}
        hotline={config.hotline}
        email={config.email}
      />
    </div>
  );
}
