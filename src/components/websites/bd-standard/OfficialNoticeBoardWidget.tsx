'use client';

import React, { useState } from 'react';
import { Megaphone, FileText, Calendar, X, ChevronRight } from 'lucide-react';
import { Lang } from './types';
import { WebsiteNoticeItem } from '../WebsiteShared';
import { EditableRegion } from '../EditableRegion';

export function OfficialNoticeBoardWidget({
  notices,
  lang,
}: {
  notices: WebsiteNoticeItem[];
  lang: Lang;
}) {
  const [selected, setSelected] = useState<WebsiteNoticeItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleNotices = showAll ? notices : notices.slice(0, 5);

  return (
    <EditableRegion panel="notices" fieldId="notices" label="নোটিশ বোর্ড" position="top-right">
      <div id="notices" className="bg-white rounded-2xl border-2 border-purple-200 overflow-hidden shadow-sm">
      <div className="bg-[#6D28D9] text-white px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Megaphone className="w-5 h-5 text-[#FF8C4B]" />
          <h3 className="font-bn font-bold text-base">
            {lang === 'bn' ? 'নোটিশ বোর্ড (Official Notice Board)' : 'Official Notice Board'}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="text-xs font-bn bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-md"
        >
          {showAll ? (lang === 'bn' ? 'সংক্ষিপ্ত' : 'Compact') : lang === 'bn' ? 'সকল নোটিশ' : 'All Notices'}
        </button>
      </div>

      <div className="divide-y divide-purple-100">
        {visibleNotices.map((n) => (
          <div
            key={n.id}
            className="p-4 hover:bg-[#F8F7FC] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#F3E8FF] text-[#6D28D9] text-[11px] font-bn font-bold">
                  {n.tag || n.category || 'বিজ্ঞপ্তি'}
                </span>
                <span className="text-xs text-slate-500 font-bn inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {n.date || n.published_date || '৩০ নভেম্বর ২০২৬'}
                </span>
              </div>
              <p className="font-bn font-semibold text-sm text-[#150A29]">
                {lang === 'bn' ? n.title_bn || n.title : n.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(n)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-purple-200 text-[#6D28D9] hover:bg-[#6D28D9] hover:text-white text-xs font-bn font-semibold shrink-0 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              {lang === 'bn' ? 'বিস্তারিত / PDF' : 'View / PDF'}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-purple-200 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <span className="px-2.5 py-1 rounded-full bg-[#F3E8FF] text-[#6D28D9] text-xs font-bn font-bold">
                {selected.tag || selected.category || 'অফিশিয়াল নোটিশ'}
              </span>
              <button type="button" onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <h4 className="font-bn font-bold text-lg text-[#150A29]">{selected.title_bn || selected.title}</h4>
            <p className="text-xs text-slate-500 font-bn">
              তারিখ: {selected.date || selected.published_date || '৩০ নভেম্বর ২০২৬'}
            </p>
            <div className="p-4 rounded-xl bg-[#F8F7FC] border border-purple-100 text-sm font-bn text-slate-700 leading-relaxed">
              সংশ্লিষ্ট সকলকে জানানো যাচ্ছে যে, উক্ত নোটিশের নির্দেশনা অনুযায়ী নির্ধারিত তারিখের মধ্যে প্রয়োজনীয় কার্যক্রম সম্পন্ন করতে হবে। প্রয়োজনে প্রতিষ্ঠান অফিসে যোগাযোগ করুন।
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-semibold"
              >
                PDF / প্রিন্ট
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bn font-semibold"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </EditableRegion>
  );
}
