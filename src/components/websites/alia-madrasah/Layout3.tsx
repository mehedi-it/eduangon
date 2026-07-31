'use client';

import React from 'react';
import {
  BookOpen,
  Calendar,
  Download,
  ShieldCheck,
  CreditCard,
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

export default function AliaMadrasahLayout3({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Darunnazat Siddiqia Kamil Madrasah';
  const instNameBn = config.institution_name_bn || 'দারুন্নাজাত সিদ্দিকিয়া কামিল মাদরাসা';

  const navLinks = [
    { label: 'Admission', href: '#admission' },
    { label: 'Results', href: '#results' },
    { label: 'Admit Card', href: '#admit-card' },
    { label: 'bKash Fee', href: '#payment' },
    { label: 'Routines', href: '#routines' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-base sm:text-lg text-[#150A29] block leading-tight">{instName}</span>
              <span className="font-bn text-xs text-[#6D28D9]">{instNameBn} — স্টুডেন্ট পোর্টাল</span>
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
            <a href="#payment" className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-pink-600 text-white text-xs font-semibold items-center gap-1.5">
              <CreditCard className="w-4 h-4" /> Pay Mahana
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Pay Fee" ctaHref="#payment" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#5300b7] to-[#7C3AED] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-300" /> BMEB Self-Service Student &amp; Guardian Portal
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl">
            Instant Academic Services &amp; Verification
          </h1>
          <p className="font-bn text-sm sm:text-base text-purple-100 max-w-2xl mx-auto">
            ইবতেদায়ি, দাখিল ও আলিম শ্রেণির অনলাইন ভর্তি, ফলাফল, প্রবেশপত্র ও মাসিক বেতন সেবা।
          </p>
        </div>
      </section>

      {/* Interactive Widgets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <OnlineAdmissionWidget tenantId={config.tenant_id} title="Online Admission & Quota" classLabel="Marhala / Class (Ebtedayi–Alim)" />
        <BkashDonationWidget
          tenantId={config.tenant_id}
          mode="tuition"
          title="bKash Madrasah Fee & Mahana"
          titleBn="বিকাশে মাদরাসা বেতন ও পরীক্ষার ফি"
        />
        <ResultLookupWidget tenantId={config.tenant_id} title="Dakhil / Alim / Internal Result" />
        <AdmitCardWidget tenantId={config.tenant_id} />
      </section>

      {/* Class Routine Downloads */}
      <section id="routines" className="bg-white border-t border-purple-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#6D28D9]" />
            <div>
              <h2 className="font-bold text-lg text-[#150A29]">Class Routine Downloads (Ebtedayi, Dakhil &amp; Alim)</h2>
              <p className="text-xs text-slate-500">Updated 2026 Academic Year &amp; 1448 Hijri Schedule</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Download Routine PDF
          </button>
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
