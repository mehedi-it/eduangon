'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Globe, ArrowLeft, Eye } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';
import {
  WEBSITE_CATEGORIES,
  getWebsiteTemplate,
  WebsiteCategory,
} from '@/lib/website-templates';
import { WebsiteConfigData, WebsiteNoticeItem } from '@/components/websites/WebsiteShared';

export default function PublicSitePage() {
  const { editionConfig } = useEdition();
  const tenantId = editionConfig.defaultTenantId;

  const [category, setCategory] = useState<WebsiteCategory>('high-school');
  const [layoutNum, setLayoutNum] = useState<number>(1);
  const [config, setConfig] = useState<WebsiteConfigData>({
    tenant_id: tenantId,
    website_category: 'high-school',
    active_layout: 1,
    institution_name: editionConfig.defaultInstitutionName,
    institution_name_bn: editionConfig.defaultInstitutionNameBn,
    eiin_code: '108421',
    board_code: 'Dhaka Board (1204)',
    head_name: 'Prof. Md. Shamsul Haque',
    head_title: editionConfig.terminology.headOfInstitute,
    head_message:
      'Committed to academic excellence, moral discipline, and digital transparency for every student.',
    hotline: '+880 1788-326333',
    email: 'info@eduangon.edu.bd',
    address: 'House 12, Road 04, Dhanmondi, Dhaka-1205',
    address_bn: 'বাড়ি ১২, রোড ০৪, ধানমন্ডি, ঢাকা-১২০৫',
  });
  const [notices, setNotices] = useState<WebsiteNoticeItem[]>([
    { id: '1', title: '২০২৬-২০২৭ শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন চলছে', title_bn: '২০২৬-২০২৭ শিক্ষাবর্ষে অনলাইন ভর্তি আবেদন চলছে', date: '৩০ নভেম্বর ২০২৬', tag: 'ভর্তি' },
    { id: '2', title: 'বার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি', title_bn: 'বার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি', date: '২৮ নভেম্বর ২০২৬', tag: 'পরীক্ষা' },
  ]);
  const [sections, setSections] = useState<any>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/website?tenantId=${encodeURIComponent(tenantId)}`)
      .then((r) => r.json())
      .then((data: any) => {
        if (!active || !data?.config) return;
        setConfig(data.config);
        if (data.sections) setSections(data.sections);
        setCategory(data.config.website_category as WebsiteCategory);
        setLayoutNum(Number(data.config.active_layout || 1));
        if (Array.isArray(data.notices) && data.notices.length > 0) {
          setNotices(data.notices);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [tenantId]);

  const template = getWebsiteTemplate(category, layoutNum);
  const TemplateComponent = template.component;

  return (
    <div className="min-h-screen">
      {/* Floating Live Preview & Switcher Bar */}
      <div className="bg-[#150A29] text-white text-xs py-2 px-4 border-b border-purple-800 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#FF8C4B]" />
            <span className="font-semibold">Live Website Preview:</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as WebsiteCategory)}
              className="bg-purple-950 border border-purple-700 rounded-lg px-2 py-1 text-xs text-white"
            >
              {WEBSITE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setLayoutNum(num)}
                  className={`px-2 py-1 rounded-md font-mono font-bold ${
                    layoutNum === num ? 'bg-[#7C3AED] text-white' : 'bg-purple-950 text-purple-200'
                  }`}
                >
                  L{num}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/site/${category}/${layoutNum}`}
              className="text-purple-200 hover:text-white inline-flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" /> Direct Link
            </Link>
            <Link
              href="/website-studio"
              className="px-3 py-1 rounded-lg bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-semibold inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Theme Studio
            </Link>
          </div>
        </div>
      </div>

      <TemplateComponent config={config} notices={notices} sections={sections} />
    </div>
  );
}
