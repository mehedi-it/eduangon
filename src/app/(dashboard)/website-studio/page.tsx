'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Globe,
  Rocket,
  CheckCircle2,
  ExternalLink,
  Megaphone,
  Plus,
  Trash2,
  Loader2,
  Monitor,
  Smartphone,
  Building2,
  Users,
  BarChart3,
  SlidersHorizontal,
  Image as ImageIcon,
} from 'lucide-react';
import { LOCAL_WEBSITE_IMAGES } from '@/lib/website-images';
import { useEdition } from '@/context/EditionContext';
import {
  WEBSITE_CATEGORIES,
  getWebsiteTemplate,
  WebsiteCategory,
} from '@/lib/website-templates';
import {
  DEFAULT_CATEGORY_PRESETS,
  resolveWebsiteData,
  WebsiteIdentity,
  WebsiteMessages,
  CommitteeMember,
  TeacherProfile,
  WebsiteStats,
  VisibilityToggles,
  GovtLinkItem,
} from '@/components/websites/bd-standard/types';
import { WebsiteNoticeItem } from '@/components/websites/WebsiteShared';

type EditorTab = 'identity' | 'messages' | 'notices' | 'stats' | 'toggles';

export default function WebsiteStudioPage() {
  const { edition, editionConfig } = useEdition();
  const tenantId = editionConfig.defaultTenantId;

  const [selectedCategory, setSelectedCategory] = useState<WebsiteCategory>(
    edition === 'madrasa' ? 'qawmi-madrasah' : edition === 'coaching' ? 'coaching' : 'high-school'
  );
  const [selectedLayout, setSelectedLayout] = useState<1 | 2 | 3>(1);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState<EditorTab>('identity');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  const [identity, setIdentity] = useState<WebsiteIdentity>({
    nameBn: 'চট্টগ্রাম মিউনিসিপ্যাল মডেল স্কুল এন্ড কলেজ',
    nameEn: 'Chattogram Municipal Model School & College',
    sloganBn: 'শিক্ষা, শৃঙ্খলা ও নৈতিকতার আলোকবর্তিকা',
    sloganEn: 'Beacon of Education, Discipline & Morality',
    established: '১৮৮০ খ্রি.',
    upazilaDistrictBn: 'চকবাজার, চট্টগ্রাম',
    upazilaDistrictEn: 'Chawkbazar, Chattogram',
    eiin: '১০৪২৮৫',
    instituteCode: 'বোর্ড কোড: ৪২১৫',
    mpoCode: 'এমপিও: ২৩০৪১২০',
    hotline: '০৩১-২৮৬৩০৫৫ / ০১৭৮৮-৩২৬৩৩৩',
    email: 'info@cmms.edu.bd',
    logoUrl: '',
  });

  const [messages, setMessages] = useState<WebsiteMessages>({
    chairmanNameBn: 'আলহাজ্ব মো. রেজাউল করিম চৌধুরী',
    chairmanNameEn: 'Alhaj Md. Rezaul Karim Chowdhury',
    chairmanTitleBn: 'সভাপতি, পরিচালনা পর্ষদ',
    chairmanTitleEn: 'Chairman, Governing Body',
    chairmanMsgBn: 'আধুনিক ও ডিজিটাল শিক্ষায় অগ্রণী ভূমিকা পালন করাই আমাদের লক্ষ্য।',
    chairmanMsgEn: 'Leading modern digital education is our core mission.',
    headNameBn: 'অধ্যক্ষ প্রফেসর মো. শামসুল হক',
    headNameEn: 'Principal Prof. Md. Shamsul Haque',
    headTitleBn: 'প্রধান শিক্ষক / অধ্যক্ষ',
    headTitleEn: 'Principal & Headmaster',
    headQualBn: 'এম.এসসি (পদার্থবিজ্ঞান), বি.এড',
    headMsgBn: 'নৈতিক ও বিজ্ঞানমনস্ক সুনাগরিক গড়ে তুলতে আমরা প্রতিশ্রুতিবদ্ধ।',
    headMsgEn: 'Committed to nurturing ethical and scientifically minded citizens.',
  });

  const [committee, setCommittee] = useState<CommitteeMember[]>([
    { nameBn: 'আলহাজ্ব মো. রেজাউল করিম চৌধুরী', roleBn: 'সভাপতি', phone: '০১৭১১-০০০০০১' },
    { nameBn: 'অধ্যক্ষ প্রফেসর মো. শামসুল হক', roleBn: 'সদস্য সচিব', phone: '০১৭৮৮-৩২৬৩৩৩' },
  ]);

  const [teachers, setTeachers] = useState<TeacherProfile[]>([
    { nameBn: 'জনাব মো. কামরুল ইসলাম', designationBn: 'সহকারী প্রধান শিক্ষক', subjectBn: 'গণিত', mpo: 'MPO-10421' },
    { nameBn: 'মিসেস শামীমা আক্তার', designationBn: 'সিনিয়র শিক্ষিকা', subjectBn: 'বাংলা', mpo: 'MPO-10422' },
  ]);

  const [stats, setStats] = useState<WebsiteStats>({
    totalStudents: '২,৪৫০',
    boys: '১,৩২০',
    girls: '১,১৩০',
    teachers: '৬৮',
    classrooms: '৪২',
    passRate: '৯৯.৪%',
    gpa5Count: '২১৮',
  });

  const [toggles, setToggles] = useState<VisibilityToggles>({
    apaCharter: true,
    emergencyBanner: true,
    govtLinks: true,
    zakatBox: false,
    onlineAdmission: true,
    resultLookup: true,
    gallery: true,
  });

  const [customLinks, setCustomLinks] = useState<GovtLinkItem[]>([]);
  const [notices, setNotices] = useState<WebsiteNoticeItem[]>([
    {
      id: 'n1',
      title: 'বার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ ২০২৬',
      title_bn: 'বার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ ২০২৬',
      date: '৩০ নভেম্বর ২০২৬',
      tag: 'পরীক্ষা',
    },
  ]);

  // Quick Add States
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeTag, setNewNoticeTag] = useState('ভর্তি');
  const [newCommName, setNewCommName] = useState('');
  const [newCommRole, setNewCommRole] = useState('');
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherDesig, setNewTeacherDesig] = useState('');
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [imagePickerTarget, setImagePickerTarget] = useState<
    null | 'logoUrl' | 'bannerUrl' | 'chairmanPhoto' | 'headPhoto'
  >(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/website?tenantId=${encodeURIComponent(tenantId)}`)
      .then((r) => r.json())
      .then((res: any) => {
        if (!active || !res?.config) return;
        const resolved = resolveWebsiteData(res.config, res.notices || [], res.sections);
        setSelectedCategory((res.config.website_category as WebsiteCategory) || 'high-school');
        setSelectedLayout((Number(res.config.active_layout || 1) as 1 | 2 | 3) || 1);
        setIdentity(resolved.identity);
        setMessages(resolved.messages);
        setCommittee(resolved.committee);
        setTeachers(resolved.teachers);
        setStats(resolved.stats);
        setToggles(resolved.toggles);
        setNotices(resolved.notices);
        setCustomLinks(resolved.customLinks);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [tenantId]);

  const handleCategorySwitch = (cat: WebsiteCategory) => {
    setSelectedCategory(cat);
    const preset = DEFAULT_CATEGORY_PRESETS[cat];
    if (preset) {
      setIdentity((prev) => ({
        ...prev,
        ...preset,
      }));
    }
  };

  const handleSaveAndPublish = async () => {
    setSaving(true);
    setToast('');
    try {
      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_config',
          tenantId,
          website_category: selectedCategory,
          active_layout: selectedLayout,
          institution_name: identity.nameEn,
          institution_name_bn: identity.nameBn,
          eiin_code: identity.eiin,
          board_code: identity.instituteCode,
          head_name: messages.headNameBn,
          head_title: messages.headTitleBn,
          head_message: messages.headMsgBn,
          hotline: identity.hotline,
          email: identity.email,
          address: identity.upazilaDistrictEn,
          address_bn: identity.upazilaDistrictBn,
          identity_json: identity,
          messages_json: messages,
          committee_json: committee,
          teachers_json: teachers,
          stats_json: stats,
          govt_links_json: customLinks,
          visibility_toggles_json: toggles,
        }),
      });
      if (res.ok) {
        setToast('সফলভাবে সংরক্ষিত ও প্রকাশিত হয়েছে! (Saved & Published to Cloudflare D1)');
        setTimeout(() => setToast(''), 4000);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;
    const item: WebsiteNoticeItem = {
      id: `n-${Date.now()}`,
      title: newNoticeTitle.trim(),
      title_bn: newNoticeTitle.trim(),
      tag: newNoticeTag,
      date: '৩০ নভেম্বর ২০২৬',
    };
    setNotices((prev) => [item, ...prev]);
    setNewNoticeTitle('');
    await fetch('/api/website', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'add_notice',
        tenantId,
        title: item.title,
        title_bn: item.title_bn,
        category: newNoticeTag,
        is_pinned: true,
      }),
    }).catch(() => {});
  };

  const handleDeleteNotice = async (id: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
    await fetch('/api/website', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete_notice', tenantId, id }),
    }).catch(() => {});
  };

  const activeTemplate = getWebsiteTemplate(selectedCategory, selectedLayout);
  const PreviewComponent = activeTemplate.component;

  const liveConfigObj = {
    tenant_id: tenantId,
    website_category: selectedCategory,
    active_layout: selectedLayout,
    institution_name: identity.nameEn,
    institution_name_bn: identity.nameBn,
    eiin_code: identity.eiin,
    board_code: identity.instituteCode,
    head_name: messages.headNameBn,
    head_title: messages.headTitleBn,
    head_message: messages.headMsgBn,
    hotline: identity.hotline,
    email: identity.email,
    address: identity.upazilaDistrictEn,
    address_bn: identity.upazilaDistrictBn,
  };

  const liveSectionsObj = {
    identity_json: identity,
    messages_json: messages,
    committee_json: committee,
    teachers_json: teachers,
    stats_json: stats,
    govt_links_json: customLinks,
    visibility_toggles_json: toggles,
  };

  return (
    <div className="space-y-6 p-4 lg:p-8 max-w-[1600px] mx-auto">
      {/* Top Studio Header */}
      <div className="bg-white rounded-2xl border border-purple-200 p-5 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-bn font-bold text-xl sm:text-2xl text-[#150A29]">
              পাবলিক ওয়েবসাইট ভিজ্যুয়াল এডিটর ও থিম স্টুডিও
            </h1>
            <span className="badge-primary">BD Govt / CCC Standard</span>
          </div>
          <p className="text-xs text-slate-600 mt-1 flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#6D28D9]" />
            <span>Live Public URL:</span>
            <Link href="/site" target="_blank" className="text-[#6D28D9] font-semibold hover:underline inline-flex items-center gap-1">
              /site <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Category Selector */}
          <select
            value={selectedCategory}
            onChange={(e) => handleCategorySwitch(e.target.value as WebsiteCategory)}
            className="px-3 py-2 rounded-xl border border-purple-200 text-xs font-semibold bg-[#F8F7FC] text-[#150A29]"
          >
            {WEBSITE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          {/* Layout 1/2/3 Selector */}
          <div className="inline-flex rounded-xl border border-purple-200 p-1 bg-[#F8F7FC]">
            {([1, 2, 3] as const).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setSelectedLayout(num)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                  selectedLayout === num ? 'bg-[#6D28D9] text-white' : 'text-slate-600 hover:text-[#6D28D9]'
                }`}
              >
                Layout {num}
              </button>
            ))}
          </div>

          {/* Desktop / Mobile Preview Switcher */}
          <div className="inline-flex rounded-xl border border-purple-200 p-1 bg-[#F8F7FC]">
            <button
              type="button"
              onClick={() => setPreviewMode('desktop')}
              className={`p-1.5 rounded-lg ${previewMode === 'desktop' ? 'bg-[#6D28D9] text-white' : 'text-slate-600'}`}
              title="Desktop 1440px"
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('mobile')}
              className={`p-1.5 rounded-lg ${previewMode === 'mobile' ? 'bg-[#6D28D9] text-white' : 'text-slate-600'}`}
              title="Mobile 390px"
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleSaveAndPublish}
            className="btn-primary font-bn text-xs sm:text-sm"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
            Save &amp; Publish Live Website
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bn text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Split-Screen Editor (Left 5 cols) + Live Interactive Preview (Right 7 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Editor Panel */}
        <div className="xl:col-span-5 bg-white rounded-2xl border border-purple-200 shadow-sm overflow-hidden">
          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-purple-100 bg-[#F8F7FC] p-2 gap-1">
            {[
              { id: 'identity', icon: Building2, label: 'পরিচিতি' },
              { id: 'messages', icon: Users, label: 'বাণী ও পর্ষদ' },
              { id: 'notices', icon: Megaphone, label: 'নোটিশ' },
              { id: 'stats', icon: BarChart3, label: 'পরিসংখ্যান' },
              { id: 'toggles', icon: SlidersHorizontal, label: 'সেকশন ও লিংক' },
            ].map((tab) => {
              const IconComp = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as EditorTab)}
                  className={`px-3 py-2 rounded-xl text-xs font-bn font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                    activeTab === tab.id ? 'bg-[#6D28D9] text-white' : 'text-slate-600 hover:bg-purple-100'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 space-y-4 max-h-[760px] overflow-y-auto">
            {activeTab === 'identity' && (
              <div className="space-y-3 font-bn">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">প্রতিষ্ঠানের নাম (বাংলা)</label>
                  <input
                    type="text"
                    value={identity.nameBn}
                    onChange={(e) => setIdentity({ ...identity, nameBn: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Institution Name (English)</label>
                  <input
                    type="text"
                    value={identity.nameEn}
                    onChange={(e) => setIdentity({ ...identity, nameEn: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">EIIN নম্বর</label>
                    <input
                      type="text"
                      value={identity.eiin}
                      onChange={(e) => setIdentity({ ...identity, eiin: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">স্থাপিত (Est.)</label>
                    <input
                      type="text"
                      value={identity.established}
                      onChange={(e) => setIdentity({ ...identity, established: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">বোর্ড / বেফাক কোড</label>
                    <input
                      type="text"
                      value={identity.instituteCode}
                      onChange={(e) => setIdentity({ ...identity, instituteCode: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">এমপিও কোড</label>
                    <input
                      type="text"
                      value={identity.mpoCode}
                      onChange={(e) => setIdentity({ ...identity, mpoCode: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">ঠিকানা (বাংলা)</label>
                  <input
                    type="text"
                    value={identity.upazilaDistrictBn}
                    onChange={(e) => setIdentity({ ...identity, upazilaDistrictBn: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">হটলাইন</label>
                    <input
                      type="text"
                      value={identity.hotline}
                      onChange={(e) => setIdentity({ ...identity, hotline: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">ইমেইল</label>
                    <input
                      type="text"
                      value={identity.email}
                      onChange={(e) => setIdentity({ ...identity, email: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">লোগো / ক্রেস্ট URL (Optional)</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={identity.logoUrl || ''}
                      onChange={(e) => setIdentity({ ...identity, logoUrl: e.target.value })}
                      placeholder="/images/websites/..."
                      className="input-field text-sm flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('logoUrl')}
                      className="px-3 py-2 rounded-xl bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <ImageIcon className="w-3.5 h-3.5" /> গ্যালারি
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">হিরো ব্যানার ছবি</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={identity.bannerUrl || ''}
                      onChange={(e) => setIdentity({ ...identity, bannerUrl: e.target.value })}
                      placeholder="/images/websites/hero/..."
                      className="input-field text-sm flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('bannerUrl')}
                      className="px-3 py-2 rounded-xl bg-[#F3E8FF] text-[#6D28D9] text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <ImageIcon className="w-3.5 h-3.5" /> গ্যালারি
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-4 font-bn">
                <div className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-[#6D28D9]">সভাপতির বাণী (Chairman)</p>
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('chairmanPhoto')}
                      className="text-[11px] font-bold text-[#6D28D9] underline"
                    >
                      ছবি পরিবর্তন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={messages.chairmanNameBn}
                    onChange={(e) => setMessages({ ...messages, chairmanNameBn: e.target.value })}
                    placeholder="সভাপতির নাম"
                    className="input-field text-sm"
                  />
                  <textarea
                    rows={2}
                    value={messages.chairmanMsgBn}
                    onChange={(e) => setMessages({ ...messages, chairmanMsgBn: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8F7FC] border border-purple-100 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-[#6D28D9]">প্রধান শিক্ষক / অধ্যক্ষ / মুহতামিমের বাণী</p>
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('headPhoto')}
                      className="text-[11px] font-bold text-[#6D28D9] underline"
                    >
                      ছবি পরিবর্তন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={messages.headNameBn}
                    onChange={(e) => setMessages({ ...messages, headNameBn: e.target.value })}
                    placeholder="প্রতিষ্ঠান প্রধানের নাম"
                    className="input-field text-sm"
                  />
                  <textarea
                    rows={2}
                    value={messages.headMsgBn}
                    onChange={(e) => setMessages({ ...messages, headMsgBn: e.target.value })}
                    className="input-field text-sm"
                  />
                </div>

                {/* Governing Body CRUD */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#150A29]">পরিচালনা পর্ষদ সদস্য যোগ করুন</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCommName}
                      onChange={(e) => setNewCommName(e.target.value)}
                      placeholder="নাম"
                      className="input-field text-xs flex-1"
                    />
                    <input
                      type="text"
                      value={newCommRole}
                      onChange={(e) => setNewCommRole(e.target.value)}
                      placeholder="পদবী"
                      className="input-field text-xs w-28"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newCommName.trim()) return;
                        setCommittee([...committee, { nameBn: newCommName.trim(), roleBn: newCommRole.trim() || 'সদস্য', phone: '০১৭০০-০০০০০০' }]);
                        setNewCommName('');
                        setNewCommRole('');
                      }}
                      className="px-3 py-2 rounded-xl bg-[#6D28D9] text-white text-xs"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {committee.map((c, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50">
                      <span>{c.nameBn} ({c.roleBn})</span>
                      <button type="button" onClick={() => setCommittee(committee.filter((_, i) => i !== idx))} className="text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Teachers CRUD */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#150A29]">শিক্ষক / ওস্তাদ যোগ করুন</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newTeacherName}
                      onChange={(e) => setNewTeacherName(e.target.value)}
                      placeholder="শিক্ষকের নাম"
                      className="input-field text-xs flex-1"
                    />
                    <input
                      type="text"
                      value={newTeacherDesig}
                      onChange={(e) => setNewTeacherDesig(e.target.value)}
                      placeholder="পদবী/বিষয়"
                      className="input-field text-xs w-28"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newTeacherName.trim()) return;
                        setTeachers([...teachers, { nameBn: newTeacherName.trim(), designationBn: newTeacherDesig.trim() || 'শিক্ষক', subjectBn: 'সাধারণ', mpo: 'MPO' }]);
                        setNewTeacherName('');
                        setNewTeacherDesig('');
                      }}
                      className="px-3 py-2 rounded-xl bg-[#6D28D9] text-white text-xs"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {teachers.map((t, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-50">
                      <span>{t.nameBn} — {t.designationBn}</span>
                      <button type="button" onClick={() => setTeachers(teachers.filter((_, i) => i !== idx))} className="text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notices' && (
              <div className="space-y-4 font-bn">
                <form onSubmit={handleAddNotice} className="space-y-2.5">
                  <label className="block text-xs font-bold text-slate-600">নতুন নোটিশ প্রকাশ করুন</label>
                  <input
                    type="text"
                    required
                    value={newNoticeTitle}
                    onChange={(e) => setNewNoticeTitle(e.target.value)}
                    placeholder="নোটিশের শিরোনাম লিখুন..."
                    className="input-field text-sm"
                  />
                  <div className="flex gap-2">
                    <select
                      value={newNoticeTag}
                      onChange={(e) => setNewNoticeTag(e.target.value)}
                      className="input-field text-xs flex-1"
                    >
                      <option value="ভর্তি">ভর্তি বিজ্ঞপ্তি</option>
                      <option value="পরীক্ষা">পরীক্ষা</option>
                      <option value="বোর্ড বিজ্ঞপ্তি">বোর্ড বিজ্ঞপ্তি</option>
                      <option value="উপবৃত্তি">উপবৃত্তি</option>
                      <option value="ছুটি">ছুটি</option>
                    </select>
                    <button type="submit" className="btn-primary text-xs px-4">
                      <Plus className="w-4 h-4" /> যোগ করুন
                    </button>
                  </div>
                </form>
                <div className="space-y-2">
                  {notices.map((n) => (
                    <div key={n.id} className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-[#6D28D9]">[{n.tag || 'বিজ্ঞপ্তি'}] </span>
                        <span className="font-semibold text-[#150A29]">{n.title_bn || n.title}</span>
                      </div>
                      <button type="button" onClick={() => handleDeleteNotice(n.id)} className="text-red-500 shrink-0">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'stats' && (
              <div className="grid grid-cols-2 gap-3 font-bn">
                {[
                  { key: 'totalStudents', label: 'মোট শিক্ষার্থী' },
                  { key: 'teachers', label: 'মোট শিক্ষক' },
                  { key: 'classrooms', label: 'শ্রেণিকক্ষ ও ল্যাব' },
                  { key: 'passRate', label: '২০২৬ পাসের হার' },
                  { key: 'gpa5Count', label: 'জিপিএ ৫.০০ / মুমতাজ' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{f.label}</label>
                    <input
                      type="text"
                      value={(stats as any)[f.key]}
                      onChange={(e) => setStats({ ...stats, [f.key]: e.target.value })}
                      className="input-field text-sm"
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'toggles' && (
              <div className="space-y-4 font-bn">
                <div className="space-y-2">
                  {[
                    { key: 'apaCharter', label: 'এপিএ (APA) ও সিটিজেন চার্টার' },
                    { key: 'emergencyBanner', label: 'জরুরি হটলাইন (৯৯৯ / ৩৩৩ / ১০৯)' },
                    { key: 'govtLinks', label: 'সরকারি ও শিক্ষা বোর্ড লিংকসমূহ' },
                    { key: 'zakatBox', label: 'লিল্লাহ ও যাকাত বিকাশ অনুদান বক্স' },
                    { key: 'onlineAdmission', label: 'অনলাইন ভর্তি আবেদন ফরম' },
                    { key: 'resultLookup', label: 'পরীক্ষা ও ওএমআর ফলাফল অনুসন্ধান' },
                    { key: 'gallery', label: 'ফটো ও ক্যাম্পাস গ্যালারি' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7FC] border border-purple-100 text-xs font-semibold cursor-pointer">
                      <span>{item.label}</span>
                      <input
                        type="checkbox"
                        checked={(toggles as any)[item.key]}
                        onChange={(e) => setToggles({ ...toggles, [item.key]: e.target.checked })}
                        className="w-4 h-4 accent-[#6D28D9]"
                      />
                    </label>
                  ))}
                </div>

                <div className="pt-2 border-t border-purple-100 space-y-2">
                  <p className="text-xs font-bold text-[#150A29]">কাস্টম সরকারি/বোর্ড লিংক যোগ করুন</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newLinkLabel}
                      onChange={(e) => setNewLinkLabel(e.target.value)}
                      placeholder="লিংকের নাম"
                      className="input-field text-xs flex-1"
                    />
                    <input
                      type="url"
                      value={newLinkUrl}
                      onChange={(e) => setNewLinkUrl(e.target.value)}
                      placeholder="https://..."
                      className="input-field text-xs flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newLinkLabel.trim() || !newLinkUrl.trim()) return;
                        setCustomLinks([...customLinks, { labelBn: newLinkLabel.trim(), labelEn: newLinkLabel.trim(), url: newLinkUrl.trim(), group: 'board' }]);
                        setNewLinkLabel('');
                        setNewLinkUrl('');
                      }}
                      className="px-3 py-2 rounded-xl bg-[#6D28D9] text-white text-xs"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Live Interactive Preview */}
        <div className="xl:col-span-7 bg-slate-200/70 rounded-2xl p-3 sm:p-4 border border-purple-200">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-600 px-1">
            <span className="font-semibold">
              Live Interactive Preview ({previewMode === 'desktop' ? 'Desktop 1440px' : 'Mobile 390px'})
            </span>
            <Link
              href={`/site/${selectedCategory}/${selectedLayout}`}
              target="_blank"
              className="text-[#6D28D9] font-semibold hover:underline inline-flex items-center gap-1"
            >
              Open Fullscreen <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div
            className={`bg-white rounded-xl overflow-hidden shadow-lg border border-purple-200 max-h-[760px] overflow-y-auto transition-all ${
              previewMode === 'mobile' ? 'max-w-[390px] mx-auto ring-4 ring-slate-800' : 'w-full'
            }`}
          >
            <PreviewComponent config={liveConfigObj} notices={notices} sections={liveSectionsObj} />
          </div>
        </div>
      </div>

      {/* Local South Asian Image Picker Modal */}
      {imagePickerTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-purple-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-bn font-bold text-lg text-[#150A29]">
                স্থানীয় ফটো গ্যালারি থেকে ছবি নির্বাচন করুন (South Asian Institutional Photos)
              </h3>
              <button
                type="button"
                onClick={() => setImagePickerTarget(null)}
                className="px-3 py-1 rounded-lg bg-slate-100 text-xs font-bold"
              >
                বন্ধ করুন
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {LOCAL_WEBSITE_IMAGES.map((img) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => {
                    if (imagePickerTarget === 'logoUrl') setIdentity({ ...identity, logoUrl: img.url });
                    if (imagePickerTarget === 'bannerUrl') setIdentity({ ...identity, bannerUrl: img.url });
                    if (imagePickerTarget === 'chairmanPhoto') setMessages({ ...messages, chairmanPhoto: img.url });
                    if (imagePickerTarget === 'headPhoto') setMessages({ ...messages, headPhoto: img.url });
                    setImagePickerTarget(null);
                  }}
                  className="group rounded-xl overflow-hidden border border-purple-100 hover:border-[#6D28D9] text-left bg-[#F8F7FC]"
                >
                  <img src={img.url} alt={img.label} className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                  <p className="p-2 text-[11px] font-medium text-slate-700 truncate">{img.label}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Footer */}
      <div className="pt-4 border-t border-purple-100 text-center text-xs text-slate-600 font-bn">
        কারিগরি সহায়তায়: এডুঅঙ্গন (EduAngon) | Technical Partner: Mehedi IT Solution (mehediit.com) | WhatsApp Support: 01788326333
      </div>
    </div>
  );
}
