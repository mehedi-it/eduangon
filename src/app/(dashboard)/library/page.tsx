'use client';

import { useState } from 'react';
import { Library, BookOpen, Search, CheckCircle2, QrCode, Plus, ShieldCheck, Package } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function LibraryPage() {
  const { edition, editionConfig } = useEdition();

  const schoolItems = [
    { id: 'LIB-SCH-101', title: 'Higher Secondary Physics (1st Paper)', titleBn: 'উচ্চ মাধ্যমিক পদার্থবিজ্ঞান ১ম পত্র', author: 'Dr. Shahjahan Tapan', category: 'Physics', available: 24, total: 30, shelf: 'Shelf P-02' },
    { id: 'LIB-SCH-102', title: 'Higher Secondary Chemistry (1st Paper)', titleBn: 'উচ্চ মাধ্যমিক রসায়ন ১ম পত্র', author: 'Dr. Soroj Kanti Singha', category: 'Chemistry', available: 18, total: 25, shelf: 'Shelf C-04' },
    { id: 'LIB-SCH-103', title: 'Science Lab: Compound Microscope Model X-40', titleBn: 'যৌগিক অণুবীক্ষণ যন্ত্র', author: 'Olympus Optics', category: 'Biology Lab', available: 12, total: 15, shelf: 'Lab Cabinet 1' },
    { id: 'LIB-SCH-104', title: 'Higher Mathematics for Class 9-10', titleBn: 'উচ্চতর গণিত ৯ম-১০ম শ্রেণি', author: 'NCTB National Curriculum', category: 'Mathematics', available: 35, total: 40, shelf: 'Shelf M-01' },
  ];

  const madrasaItems = [
    { id: 'LIB-MAD-101', title: 'Tafseer Ibn Katheer (10 Volumes Set)', titleBn: 'তাফসীরে ইবনে কাসীর (পূর্ণাঙ্গ সেট)', author: 'Allama Ibn Katheer (Rh)', category: 'Tafseer', available: 4, total: 6, shelf: 'Kutubkhana A-02' },
    { id: 'LIB-MAD-102', title: 'Sahih Al-Bukhari (Sultani Edition)', titleBn: 'সহীহ আল-বুখারী (সুলতানি সংস্করণ)', author: 'Imam Bukhari (Rh)', category: 'Hadith Sharif', available: 8, total: 10, shelf: 'Kutubkhana A-05' },
    { id: 'LIB-MAD-103', title: 'Al-Hidayah (Fiqh Hanafi Masterwork)', titleBn: 'আল-হিদায়া (হানাফী ফিকহ মূলগ্রন্থ)', author: 'Imam Al-Marghinani', category: 'Fiqh', available: 5, total: 8, shelf: 'Kutubkhana F-01' },
    { id: 'LIB-MAD-104', title: 'Mishkatul Masabeeh (Arabic-Bangla)', titleBn: 'মিশকাতুল মাসাবীহ (তাহকীককৃত)', author: 'Imam Al-Khatib At-Tabrizi', category: 'Hadith Studies', available: 15, total: 20, shelf: 'Kutubkhana H-03' },
  ];

  const coachingItems = [
    { id: 'SHT-COA-101', title: 'Medical Biology Sheet 08: Human Physiology', titleBn: 'মানব শারীরতত্ত্ব লেকচার শিট ০৮', author: 'Dr. Tanvir (DMC)', category: 'Lecture Sheet', available: 142, total: 500, shelf: 'Stock Bin A-1' },
    { id: 'SHT-COA-102', title: 'Chemistry Special: Organic Reaction Mechanisms', titleBn: 'জৈব রসায়ন বিক্রিয়া স্পেশাল শিট', author: 'Engr. Shuvo (BUET)', category: 'Lecture Sheet', available: 85, total: 500, shelf: 'Stock Bin B-2' },
    { id: 'SHT-COA-103', title: 'Past 10 Years Medical Question Bank Analysis', titleBn: 'মেডিকেল বিগত ১০ বছরের প্রশ্ন ব্যাংক', author: 'Apex Faculty Panel', category: 'Question Bank', available: 210, total: 600, shelf: 'Stock Bin Q-1' },
    { id: 'SHT-COA-104', title: 'Physics Formula Pocket Digest 2026', titleBn: 'পদার্থবিজ্ঞান সূত্র ডাইজেস্ট', author: 'Apex Physics Cell', category: 'Quick Review', available: 95, total: 400, shelf: 'Stock Bin P-3' },
  ];

  const items = edition === 'school' ? schoolItems : edition === 'coaching' ? coachingItems : madrasaItems;
  const [search, setSearch] = useState('');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [toast, setToast] = useState('');

  const filteredItems = items.filter(
    (i) => i.title.toLowerCase().includes(search.toLowerCase()) || i.titleBn.includes(search)
  );

  const handleBarcodeIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeInput) return;
    setToast(`Barcode Verified! Handed over to student ${barcodeInput}. Duplicate distribution locked.`);
    setBarcodeInput('');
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
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">Inventory & Distribution Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'school' && 'Central Library & Science Lab Stock'}
            {edition === 'madrasa' && 'Kitab Library & Islamic Archive (কুতুবখানা)'}
            {edition === 'coaching' && 'Lecture Sheet & Question Bank Inventory'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {edition === 'school' && 'পাঠ্যবই, রেফারেন্স গ্রন্থ ও ব্যবহারিক বিজ্ঞান ল্যাব সরঞ্জামাদি ইনভেন্টরি'}
            {edition === 'madrasa' && 'কুরআন, হাদিস, ফিকহ কিতাব বিতরণ ও কুতুবখানা ইনভেন্টরি'}
            {edition === 'coaching' && 'বারকোড স্ক্যানের মাধ্যমে লেকচার শিট বিতরণ ও ডুপ্লিকেট বিতরণ রোধকরণ'}
          </p>
        </div>

        {edition === 'coaching' && (
          <form onSubmit={handleBarcodeIssue} className="flex items-center gap-2">
            <div className="relative">
              <QrCode className="w-4 h-4 absolute left-3 top-3 text-outline" />
              <input
                type="text"
                placeholder="Scan Student ID Barcode..."
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                className="input-field pl-9 py-2 text-body-sm font-mono w-60"
              />
            </div>
            <button type="submit" className="btn-primary py-2 px-3 text-body-sm">
              Issue Sheet
            </button>
          </form>
        )}
      </div>

      {/* Search & Stock Info */}
      <div className="card flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-3 text-outline" />
          <input
            type="text"
            placeholder={`Search ${edition === 'coaching' ? 'lecture sheet title...' : 'book or item...'}`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="badge-neutral">Total Titles: {items.length}</span>
          <span className="badge-primary">
            Total Copies: {items.reduce((acc, i) => acc + i.total, 0)}
          </span>
        </div>
      </div>

      {/* Item Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <div key={item.id} className="card flex flex-col justify-between hover:shadow-card-hover transition-all">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-primary font-mono">{item.id}</span>
                  <h3 className="text-body-md font-bold text-on-surface mt-0.5">{item.title}</h3>
                  <p className="text-body-xs font-bangla text-on-surface-variant">{item.titleBn}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-surface-container text-on-surface shrink-0">
                  {item.category}
                </span>
              </div>

              <div className="bg-surface-container-low p-3 rounded-xl flex items-center justify-between text-body-xs text-on-surface-variant">
                <span>By / Author: <strong>{item.author}</strong></span>
                <span>Location: <strong className="font-mono">{item.shelf}</strong></span>
              </div>

              {/* Stock Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-body-xs font-medium">
                  <span className="text-on-surface-variant">Available Stock</span>
                  <span className="text-primary font-bold">
                    {item.available} / {item.total} Copies
                  </span>
                </div>
                <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-primary h-full rounded-full"
                    style={{ width: `${(item.available / item.total) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between">
              <span className="text-xs text-outline">
                {item.available > 0 ? 'In Stock (মজুদ আছে)' : 'Stock Out'}
              </span>
              <button
                onClick={() => alert(`Issued 1 copy of ${item.title}`)}
                className="btn-primary py-1.5 px-3 text-body-xs"
              >
                {edition === 'coaching' ? 'Issue Copy' : 'Borrow Book'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
