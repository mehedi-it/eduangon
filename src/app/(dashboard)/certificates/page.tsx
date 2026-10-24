'use client';

import { useState } from 'react';
import { FileCheck, Download, Printer, Search, Award, ShieldAlert, CheckCircle2, User, Building, QrCode } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface CertificateRecord {
  id: string;
  certNo: string;
  studentName: string;
  studentNameBn: string;
  studentId: string;
  class: string;
  type: 'transfer' | 'testimonial' | 'character';
  issueDate: string;
  gpa?: string;
  status: 'issued' | 'draft';
}

const sampleCertificates: CertificateRecord[] = [
  {
    id: 'cert-01',
    certNo: 'TC-2026-0891',
    studentName: 'Ahsan Habib Sifat',
    studentNameBn: 'আহসান হাবিব সিফাত',
    studentId: 'SCH-2026-102',
    class: 'Class 10 (Science)',
    type: 'transfer',
    issueDate: '2026-07-15',
    status: 'issued',
  },
  {
    id: 'cert-02',
    certNo: 'TEST-2026-0412',
    studentName: 'Nusrat Jahan Tanha',
    studentNameBn: 'নুসরাত জাহান তানহা',
    studentId: 'SCH-2026-101',
    class: 'Class 10 (Science)',
    type: 'testimonial',
    issueDate: '2026-07-20',
    gpa: '5.00 (Golden A+)',
    status: 'issued',
  },
  {
    id: 'cert-03',
    certNo: 'CHAR-2026-0156',
    studentName: 'Mahir Faisal',
    studentNameBn: 'মাহির ফয়সাল',
    studentId: 'SCH-2026-108',
    class: 'Class 9 (Commerce)',
    type: 'character',
    issueDate: '2026-07-25',
    status: 'issued',
  },
];

export default function CertificatesPage() {
  const { tenant } = useEdition();
  const [selectedCert, setSelectedCert] = useState<CertificateRecord>(sampleCertificates[1]);
  const [certType, setCertType] = useState<'all' | 'transfer' | 'testimonial' | 'character'>('all');
  const [search, setSearch] = useState('');

  const filteredCerts = sampleCertificates.filter((c) => {
    const matchesType = certType === 'all' || c.type === certType;
    const matchesSearch = c.studentName.toLowerCase().includes(search.toLowerCase()) ||
                          c.studentNameBn.includes(search) ||
                          c.certNo.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-label-sm font-semibold bg-purple-100 text-purple-700">
              School & College Edition
            </span>
            <span className="text-body-sm text-on-surface-variant">Govt Academic Compliance</span>
          </div>
          <h1 className="text-headline-md font-display text-on-surface">
            Certificates & BANBEIS / EMIS Export <span className="font-bangla font-normal text-on-surface-variant text-title-lg">(প্রশংসাপত্র ও ব্যানবেইস রিপোর্ট)</span>
          </h1>
          <p className="text-body-sm text-on-surface-variant font-bn mt-1">
            অনুমোদিত ট্রান্সফার সার্টিফিকেট (TC), চারিত্রিক সনদপত্র, এবং শিক্ষা মন্ত্রণালয় ব্যানবেইস ও মাউশি ইএমআইএস ডেটা এক্সপোর্ট।
          </p>
        </div>

        {/* EMIS Export Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => alert('BANBEIS Annual Survey CSV report generated and downloaded.')}
            className="btn-secondary flex items-center gap-2"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>BANBEIS Excel/CSV</span>
          </button>
          <button
            onClick={() => window.print()}
            className="btn-primary flex items-center gap-2"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>Print Certificate (প্রিন্ট)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Certificate Selector & List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="card space-y-4">
            <h2 className="text-title-md font-display font-bold text-on-surface">
              Issue & Manage Certificates <span className="font-bangla font-normal text-body-sm text-on-surface-variant">(সনদপত্র তালিকা)</span>
            </h2>

            {/* Filter Tabs */}
            <div className="flex gap-1.5 p-1 bg-surface-container-low rounded-xl">
              {(['all', 'testimonial', 'transfer', 'character'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setCertType(t)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-[12px] font-display capitalize transition-colors ${
                    certType === t ? 'bg-primary text-white font-bold' : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {t === 'all' ? 'All' : t === 'testimonial' ? 'প্রশংসাপত্র' : t === 'transfer' ? 'ছাড়পত্র (TC)' : 'চারিত্রিক'}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-2 bg-surface-container-low px-3 py-2 rounded-xl border border-surface-container">
              <Search className="w-4 h-4 text-outline shrink-0" />
              <input
                type="text"
                placeholder="Search certificate no or student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent border-none outline-none text-body-sm text-on-surface w-full placeholder:text-outline"
              />
            </div>

            {/* Certificate List Items */}
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {filteredCerts.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    selectedCert.id === cert.id
                      ? 'border-primary bg-purple-50/70 shadow-sm'
                      : 'border-surface-container hover:bg-surface-container-low'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-label-sm font-bold text-primary">{cert.certNo}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-medium capitalize">
                      {cert.type === 'testimonial' ? 'প্রশংসাপত্র' : cert.type === 'transfer' ? 'TC (ছাড়পত্র)' : 'চারিত্রিক'}
                    </span>
                  </div>
                  <h4 className="text-body-md font-semibold text-on-surface mt-1">{cert.studentName}</h4>
                  <p className="text-body-xs font-bangla text-on-surface-variant">{cert.studentNameBn} • {cert.class}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-surface-container/60 text-[11px] text-on-surface-variant">
                    <span>ID: {cert.studentId}</span>
                    <span>Date: {cert.issueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live Certificate Printable Preview */}
        <div className="lg:col-span-7">
          <div className="card bg-white border-2 border-primary/20 shadow-lg p-8 relative overflow-hidden print:m-0 print:border-none print:shadow-none space-y-6">
            {/* Watermark / Background Crest */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <Award className="w-96 h-96 text-primary" />
            </div>

            {/* Certificate Header */}
            <div className="text-center space-y-2 border-b-2 border-primary/40 pb-5">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-white mb-1 shadow-sm">
                <Building className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-primary tracking-wide">
                {tenant.name}
              </h2>
              <p className="text-lg font-bangla font-semibold text-on-surface">
                {tenant.nameBn}
              </p>
              <p className="text-xs text-on-surface-variant">
                EIIN: 108234 • MPO Code: 1082 • Established: 1994 • Ministry of Education Approved
              </p>
              <div className="pt-2">
                <span className="inline-block px-5 py-1.5 rounded-full bg-primary text-white text-sm font-display font-bold uppercase tracking-widest shadow-sm">
                  {selectedCert.type === 'testimonial'
                    ? 'Testimonial (প্রশংসাপত্র)'
                    : selectedCert.type === 'transfer'
                    ? 'Transfer Certificate (ছাড়পত্র)'
                    : 'Character Certificate (চারিত্রিক সনদ)'}
                </span>
              </div>
            </div>

            {/* Certificate Body */}
            <div className="space-y-5 text-on-surface text-body-md font-serif leading-relaxed px-2 sm:px-6">
              <div className="flex justify-between items-center text-xs text-outline font-sans">
                <span>Certificate No: <strong className="text-on-surface">{selectedCert.certNo}</strong></span>
                <span>Issue Date: <strong className="text-on-surface">{selectedCert.issueDate}</strong></span>
              </div>

              <p className="font-bangla leading-loose text-[15px]">
                এই মর্মে প্রত্যয়ন করা যাচ্ছে যে, <strong className="text-primary font-bold font-sans">{selectedCert.studentName}</strong> (বাংলায়: <strong className="font-bold">{selectedCert.studentNameBn}</strong>), স্টুডেন্ট আইডি: <strong className="font-sans font-bold">{selectedCert.studentId}</strong>, অত্র প্রতিষ্ঠানের <strong className="font-bold">{selectedCert.class}</strong> শ্রেণির নিয়মিত শিক্ষার্থী হিসেবে শিক্ষা কার্যক্রম সফলতার সাথে সম্পন্ন করেছে।
              </p>

              {selectedCert.gpa && (
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-center font-display">
                  <span className="text-body-sm text-primary font-bold">Academic Result: </span>
                  <span className="text-title-md text-primary font-extrabold">{selectedCert.gpa}</span>
                </div>
              )}

              <p className="font-bangla leading-loose text-[15px]">
                আমাদের জানামতে সে কোন রাষ্ট্র বা শৃঙ্খলাবিরোধী কাজে লিপ্ত ছিল না। তার চরিত্র প্রশংসনীয় এবং ভবিষ্যৎ জীবনের সর্বাঙ্গীন সাফল্য ও উজ্জ্বল ভবিষ্যৎ কামনা করি।
              </p>
            </div>

            {/* Official Signatures & Verification QR */}
            <div className="pt-8 mt-6 border-t border-surface-container flex items-end justify-between px-4">
              <div className="text-center space-y-1">
                <div className="w-24 h-8 border-b border-dashed border-outline-variant mx-auto" />
                <span className="text-xs font-bangla block text-on-surface-variant">প্রস্তুতকারক (অফিস সহকারী)</span>
                <span className="text-[10px] text-outline">Office Assistant</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 p-1 bg-surface-container-low border border-surface-container rounded-lg flex items-center justify-center">
                  <QrCode className="w-14 h-14 text-on-surface" />
                </div>
                <span className="text-[9px] text-outline mt-1 font-mono">EMIS VERIFIED</span>
              </div>

              <div className="text-center space-y-1">
                <div className="w-32 h-8 border-b-2 border-primary mx-auto" />
                <span className="text-xs font-bangla font-bold block text-primary">অধ্যক্ষ / প্রধান শিক্ষক</span>
                <span className="text-[10px] font-semibold text-on-surface">Head of Institution</span>
              </div>
            </div>

            {/* Mehedi IT Solution Compliance Seal */}
            <div className="text-center text-[11px] text-outline pt-4 border-t border-surface-container/50">
              Technical Partner: <strong className="text-primary">Mehedi IT Solution (mehediit.com)</strong> • BANBEIS EMIS Compatible System
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
