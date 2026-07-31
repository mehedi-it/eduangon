'use client';

import React, { useState } from 'react';
import { Landmark, Megaphone, X, FileText, MapPin } from 'lucide-react';
import { Lang, WebsiteIdentity } from './types';
import { WebsiteNoticeItem } from '../WebsiteShared';
import { EditableRegion } from '../EditableRegion';

export function OfficialGovtBannerHeader({
  identity,
  notices,
  lang,
}: {
  identity: WebsiteIdentity;
  notices: WebsiteNoticeItem[];
  lang: Lang;
}) {
  const [activeTickerNotice, setActiveTickerNotice] = useState<WebsiteNoticeItem | null>(null);

  return (
    <>
      {/* Official Masthead */}
      <EditableRegion panel="identity" fieldId="nameBn" label="প্রতিষ্ঠানের পরিচয় ও লোগো" position="top-right">
        <header className="w-full bg-gradient-to-r from-[#4C1D95] via-[#6D28D9] to-[#5B21B6] text-white border-b-4 border-[#FF8C4B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white text-[#6D28D9] flex items-center justify-center shadow-lg border-2 border-purple-200 shrink-0 overflow-hidden">
                {identity.logoUrl ? (
                  <img src={identity.logoUrl} alt={identity.nameEn} className="w-full h-full object-cover" />
                ) : (
                  <Landmark className="w-9 h-9" />
                )}
              </div>
              <div className="space-y-1">
                <h1 className="font-bn font-bold text-xl sm:text-2xl lg:text-3xl leading-tight text-white">
                  {lang === 'bn' ? identity.nameBn : identity.nameEn}
                </h1>
                <p className="text-xs sm:text-sm text-purple-100 font-medium">
                  {lang === 'bn' ? identity.nameEn : identity.nameBn}
                </p>
                <p className="font-bn text-xs text-amber-200">
                  {lang === 'bn' ? identity.sloganBn : identity.sloganEn}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 text-[12px] font-bn">
                  <span className="inline-flex items-center gap-1 bg-white/15 px-2.5 py-0.5 rounded-md border border-white/20">
                    <MapPin className="w-3 h-3 text-[#FF8C4B]" />
                    {lang === 'bn' ? identity.upazilaDistrictBn : identity.upazilaDistrictEn}
                  </span>
                  <span className="bg-white/15 px-2.5 py-0.5 rounded-md border border-white/20">
                    {lang === 'bn' ? `স্থাপিত: ${identity.established}` : `Est: ${identity.established}`}
                  </span>
                  <span className="bg-white/15 px-2.5 py-0.5 rounded-md border border-white/20">
                    EIIN: {identity.eiin}
                  </span>
                  <span className="bg-white/15 px-2.5 py-0.5 rounded-md border border-white/20">
                    {identity.instituteCode}
                  </span>
                  {identity.mpoCode && (
                    <span className="bg-white/15 px-2.5 py-0.5 rounded-md border border-white/20">
                      {identity.mpoCode}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="hidden xl:flex flex-col items-end text-right text-xs text-purple-100 space-y-1 bg-white/10 px-4 py-3 rounded-xl border border-white/15">
              <span className="font-bn font-bold text-amber-200">
                {lang === 'bn' ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার ও শিক্ষা বোর্ড অনুমোদিত' : 'Govt. & Education Board Affiliated Portal'}
              </span>
              <span>{identity.email}</span>
            </div>
          </div>
        </header>
      </EditableRegion>

      {/* Scrolling Notice Ticker (সর্বশেষ নোটিশ টিকার) */}
      <EditableRegion panel="ticker" fieldId="ticker" label="নোটিশ টিকার" position="top-right">
        <div className="w-full bg-[#F3E8FF] border-b border-purple-200 py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-[#6D28D9] text-white font-bn text-xs font-bold px-3 py-1 rounded-md shrink-0">
              <Megaphone className="w-3.5 h-3.5" />
              {lang === 'bn' ? 'সর্বশেষ নোটিশ:' : 'Latest Notice:'}
            </span>
            <div className="flex-1 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-6">
              {notices.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActiveTickerNotice(n)}
                  className="font-bn text-sm font-semibold text-[#150A29] hover:text-[#6D28D9] inline-flex items-center gap-2 shrink-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF8C4B]" />
                  {lang === 'bn' ? n.title_bn || n.title : n.title}
                  <span className="text-[11px] bg-white px-2 py-0.5 rounded border border-purple-200 text-[#6D28D9]">
                    PDF
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </EditableRegion>

      {/* Clickable PDF Preview Modal */}
      {activeTickerNotice && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-purple-200 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 text-[#6D28D9]">
                <FileText className="w-5 h-5" />
                <span className="font-bn font-bold text-sm">
                  {lang === 'bn' ? 'অফিশিয়াল নোটিশ বিজ্ঞপ্তি' : 'Official Notice Circular'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTickerNotice(null)}
                className="p-1 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <h3 className="font-bn font-bold text-lg text-[#150A29]">
              {activeTickerNotice.title_bn || activeTickerNotice.title}
            </h3>
            <p className="text-xs text-slate-500 font-bn">
              প্রকাশের তারিখ: {activeTickerNotice.date || activeTickerNotice.published_date || '৩০ নভেম্বর ২০২৬'} | ক্যাটাগরি: {activeTickerNotice.tag || activeTickerNotice.category || 'সাধারণ'}
            </p>
            <div className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 text-sm font-bn text-slate-700 leading-relaxed">
              সংশ্লিষ্ট সকল শিক্ষার্থী, অভিভাবক ও শিক্ষকদের অবগতির জন্য জানানো যাচ্ছে যে, অত্র প্রতিষ্ঠানের উল্লিখিত বিজ্ঞপ্তি অনুযায়ী যথাসময়ে প্রয়োজনীয় কার্যক্রম সম্পন্ন করার জন্য অনুরোধ করা হলো।
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-semibold font-bn"
              >
                প্রিন্ট / PDF সংরক্ষণ
              </button>
              <button
                type="button"
                onClick={() => setActiveTickerNotice(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold font-bn"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
