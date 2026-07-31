'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Globe } from 'lucide-react';
import { getWebsiteTemplate, WEBSITE_CATEGORIES } from '@/lib/website-templates';
import { WebsiteConfigData, WebsiteNoticeItem } from '@/components/websites/WebsiteShared';

export default function SiteCategoryLayoutPage() {
  const params = useParams();
  const categoryParam = String(params?.category || 'high-school');
  const layoutParam = String(params?.layout || '1');

  const template = getWebsiteTemplate(categoryParam, layoutParam);
  const TemplateComponent = template.component;

  const catMeta = WEBSITE_CATEGORIES.find((c) => c.id === template.category);
  const defaultTenantId =
    catMeta?.edition === 'madrasa'
      ? 'tenant-madrasa-01'
      : catMeta?.edition === 'coaching'
        ? 'tenant-coaching-01'
        : 'tenant-school-01';

  const [config, setConfig] = useState<WebsiteConfigData>({
    tenant_id: defaultTenantId,
    website_category: template.category,
    active_layout: template.layoutNumber,
    institution_name:
      catMeta?.edition === 'madrasa'
        ? 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana'
        : catMeta?.edition === 'coaching'
          ? 'Apex Medical & University Admission Coaching'
          : 'Agrani Model High School & College',
    institution_name_bn:
      catMeta?.edition === 'madrasa'
        ? 'জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা'
        : catMeta?.edition === 'coaching'
          ? 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং'
          : 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ',
    eiin_code: catMeta?.edition === 'coaching' ? 'COACH-104' : catMeta?.edition === 'madrasa' ? '412090' : '108421',
    board_code:
      catMeta?.edition === 'madrasa'
        ? 'Befaq Code: 4120'
        : catMeta?.edition === 'coaching'
          ? 'Center Code: 104'
          : 'Dhaka Board (1204)',
    head_name:
      catMeta?.edition === 'madrasa'
        ? 'Maulana Mufti Abdur Rahman'
        : catMeta?.edition === 'coaching'
          ? 'Dr. Tanvir Ahmed'
          : 'Prof. Md. Shamsul Haque',
    head_title:
      catMeta?.edition === 'madrasa'
        ? 'Muhtamim'
        : catMeta?.edition === 'coaching'
          ? 'Executive Director'
          : 'Principal',
    head_message:
      'Committed to academic excellence, moral integrity, and digital transparency for every learner.',
    hotline: '+880 1788-326333',
    email: 'info@eduangon.edu.bd',
    address: 'House 12, Road 04, Dhanmondi, Dhaka-1205',
    address_bn: 'বাড়ি ১২, রোড ০৪, ধানমন্ডি, ঢাকা-১২০৫',
  });

  const [notices, setNotices] = useState<WebsiteNoticeItem[]>([
    { id: '1', title: '2026 Academic Admission & Circular Published', date: '2026-07-30', tag: 'Notice' },
    { id: '2', title: 'Examination Routine & Admit Card Portal Live', date: '2026-07-28', tag: 'Exam' },
  ]);

  useEffect(() => {
    let active = true;
    fetch(`/api/website?tenantId=${encodeURIComponent(defaultTenantId)}`)
      .then((r) => r.json())
      .then((data: any) => {
        if (!active || !data) return;
        if (data.config) setConfig(data.config);
        if (Array.isArray(data.notices) && data.notices.length > 0) {
          setNotices(data.notices);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [defaultTenantId]);

  return (
    <div className="min-h-screen">
      {/* Subtle Preview Bar */}
      <div className="bg-[#150A29] text-white text-xs py-2 px-4 border-b border-purple-800 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#FF8C4B]" />
            <span className="font-semibold">{catMeta?.label}</span>
            <span className="text-purple-300">• Layout 0{template.layoutNumber}</span>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((n) => (
              <Link
                key={n}
                href={`/site/${template.category}/${n}`}
                className={`px-2 py-0.5 rounded font-mono font-bold ${
                  template.layoutNumber === n ? 'bg-[#7C3AED] text-white' : 'bg-purple-950 text-purple-200'
                }`}
              >
                L{n}
              </Link>
            ))}
            <Link
              href="/website-studio"
              className="ml-2 px-3 py-1 rounded-lg bg-[#6D28D9] hover:bg-[#7C3AED] text-white font-semibold inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" /> Studio
            </Link>
          </div>
        </div>
      </div>

      <TemplateComponent config={config} notices={notices} />
    </div>
  );
}
