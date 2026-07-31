'use client';

import React, { useEffect, useState, useRef } from 'react';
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
  Tablet,
  Smartphone,
  Building2,
  Users,
  BarChart3,
  SlidersHorizontal,
  Image as ImageIcon,
  Pencil,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  PhoneCall,
  UserCheck,
  GraduationCap,
  Sparkles,
  Layers,
  HelpCircle,
  FileText,
  Save,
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
import {
  VisualEditorProvider,
  useVisualEditor,
  CustomizerPanelId,
} from '@/context/VisualEditorContext';

export default function WebsiteStudioPage() {
  return (
    <VisualEditorProvider initialEditMode={true}>
      <WebsiteStudioCustomizer />
    </VisualEditorProvider>
  );
}

function WebsiteStudioCustomizer() {
  const { edition, editionConfig } = useEdition();
  const tenantId = editionConfig.defaultTenantId;

  const {
    activePanel,
    setActivePanel,
    isEditMode,
    setEditMode,
    focusedField,
  } = useVisualEditor();

  const [selectedCategory, setSelectedCategory] = useState<WebsiteCategory>(
    edition === 'madrasa' ? 'qawmi-madrasah' : edition === 'coaching' ? 'coaching' : 'high-school'
  );
  const [selectedLayout, setSelectedLayout] = useState<1 | 2 | 3>(1);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [saving, setSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [toast, setToast] = useState('');

  // Core Identity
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
    bannerUrl: '',
  });

  // Leadership Messages
  const [messages, setMessages] = useState<WebsiteMessages>({
    chairmanNameBn: 'আলহাজ্ব মো. রেজাউল করিম চৌধুরী',
    chairmanNameEn: 'Alhaj Md. Rezaul Karim Chowdhury',
    chairmanTitleBn: 'সভাপতি, পরিচালনা পর্ষদ',
    chairmanTitleEn: 'Chairman, Governing Body',
    chairmanMsgBn: 'আধুনিক ও ডিজিটাল শিক্ষায় অগ্রণী ভূমিকা পালন করাই আমাদের লক্ষ্য।',
    chairmanMsgEn: 'Leading modern digital education is our core mission.',
    chairmanPhoto: '',
    headNameBn: 'অধ্যক্ষ প্রফেসর মো. শামসুল হক',
    headNameEn: 'Principal Prof. Md. Shamsul Haque',
    headTitleBn: 'প্রধান শিক্ষক / অধ্যক্ষ',
    headTitleEn: 'Principal & Headmaster',
    headQualBn: 'এম.এসসি (পদার্থবিজ্ঞান), বি.এড',
    headMsgBn: 'নৈতিক ও বিজ্ঞানমনস্ক সুনাগরিক গড়ে তুলতে আমরা প্রতিশ্রুতিবদ্ধ।',
    headMsgEn: 'Committed to nurturing ethical and scientifically minded citizens.',
    headPhoto: '',
  });

  // Committee Directory
  const [committee, setCommittee] = useState<CommitteeMember[]>([
    { nameBn: 'আলহাজ্ব মো. রেজাউল করিম চৌধুরী', roleBn: 'সভাপতি', phone: '০১৭১১-০০০০০১' },
    { nameBn: 'অধ্যক্ষ প্রফেসর মো. শামসুল হক', roleBn: 'সদস্য সচিব', phone: '০১৭৮৮-৩২৬৩৩৩' },
    { nameBn: 'জনাব মো. নুরুল আবছার', roleBn: 'অভিভাবক প্রতিনিধি', phone: '০১৮১৯-০০০০০২' },
  ]);

  // Teachers Directory
  const [teachers, setTeachers] = useState<TeacherProfile[]>([
    { nameBn: 'জনাব মো. কামরুল ইসলাম', designationBn: 'সহকারী প্রধান শিক্ষক', subjectBn: 'গণিত', mpo: 'MPO-10421' },
    { nameBn: 'মিসেস শামীমা আক্তার', designationBn: 'সিনিয়র শিক্ষিকা', subjectBn: 'বাংলা', mpo: 'MPO-10422' },
    { nameBn: 'জনাব তানভীর আহমেদ', designationBn: 'প্রভাষক (আইসিটি)', subjectBn: 'তথ্য ও যোগাযোগ প্রযুক্তি', mpo: 'MPO-10423' },
  ]);

  // 2026 Statistics
  const [stats, setStats] = useState<WebsiteStats>({
    totalStudents: '২,৪৫০',
    boys: '১,৩২০',
    girls: '১,১৩০',
    teachers: '৬৮',
    classrooms: '৪২',
    passRate: '৯৯.৪%',
    gpa5Count: '২১৮',
  });

  // Toggles
  const [toggles, setToggles] = useState<VisibilityToggles>({
    apaCharter: true,
    emergencyBanner: true,
    govtLinks: true,
    zakatBox: false,
    onlineAdmission: true,
    resultLookup: true,
    gallery: true,
  });

  // Custom Links
  const [customLinks, setCustomLinks] = useState<GovtLinkItem[]>([
    { labelBn: 'অনলাইন ক্লাস পোর্টাল', labelEn: 'Online Class Portal', url: 'https://eduangon.edu.bd/classes', group: 'board' },
    { labelBn: 'ডিজিটাল গ্রন্থাগার', labelEn: 'Digital E-Library', url: 'https://eduangon.edu.bd/library', group: 'board' },
  ]);

  // Notices
  const [notices, setNotices] = useState<WebsiteNoticeItem[]>([
    { id: '1', title: '২০২৬-২০২৭ শিক্ষাবর্ষে অনলাইনে একাদশ শ্রেণিতে ভর্তি বিজ্ঞপ্তি', title_bn: '২০২৬-২০২৭ শিক্ষাবর্ষে অনলাইনে একাদশ শ্রেণিতে ভর্তি বিজ্ঞপ্তি', tag: 'ভর্তি', date: '৩০ নভেম্বর ২০২৬' },
    { id: '2', title: 'বার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি', title_bn: 'বার্ষিক পরীক্ষার সময়সূচি ও প্রবেশপত্র সংগ্রহ বিজ্ঞপ্তি', tag: 'পরীক্ষা', date: '২৮ নভেম্বর ২০২৬' },
    { id: '3', title: 'শেখ রাসেল ডিজিটাল ল্যাব ও বিজ্ঞান মেলা ২০২৬ রেজিস্ট্রেশন', title_bn: 'শেখ রাসেল ডিজিটাল ল্যাব ও বিজ্ঞান মেলা ২০২৬ রেজিস্ট্রেশন', tag: 'একাডেমিক', date: '২৫ নভেম্বর ২০২৬' },
    { id: '4', title: 'অভিভাবক সমাবেশ ও প্রগতি প্রতিবেদন বিতরণ সংক্রান্ত নোটিশ', title_bn: 'অভিভাবক সমাবেশ ও প্রগতি প্রতিবেদন বিতরণ সংক্রান্ত নোটিশ', tag: 'সাধারণ', date: '২০ নভেম্বর ২০২৬' },
  ]);

  // Form input states
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeTag, setNewNoticeTag] = useState('সাধারণ');
  const [newLinkLabel, setNewLinkLabel] = useState('');
  const [newLinkUrl, setNewLinkUrl] = useState('');
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('');
  const [newMemberPhone, setNewMemberPhone] = useState('');
  const [newTeacherName, setNewTeacherName] = useState('');
  const [newTeacherRole, setNewTeacherRole] = useState('');
  const [newTeacherSub, setNewTeacherSub] = useState('');
  const [newTeacherMpo, setNewTeacherMpo] = useState('');

  // Image Picker state
  const [imagePickerTarget, setImagePickerTarget] = useState<
    'logoUrl' | 'bannerUrl' | 'chairmanPhoto' | 'headPhoto' | null
  >(null);

  // Mark dirty on changes
  const markDirty = () => setHasUnsavedChanges(true);

  // Load existing data from D1
  useEffect(() => {
    async function loadConfig() {
      try {
        const res = await fetch(`/api/website?tenantId=${tenantId}`);
        if (!res.ok) return;
        const data: any = await res.json();
        if (data?.config) {
          if (data.config.website_category) setSelectedCategory(data.config.website_category);
          if (data.config.active_layout) setSelectedLayout(data.config.active_layout);
        }
        if (data?.sections) {
          const s = data.sections;
          if (s.identity_json) setIdentity((prev) => ({ ...prev, ...s.identity_json }));
          if (s.messages_json) setMessages((prev) => ({ ...prev, ...s.messages_json }));
          if (Array.isArray(s.committee_json)) setCommittee(s.committee_json);
          if (Array.isArray(s.teachers_json)) setTeachers(s.teachers_json);
          if (s.stats_json) setStats((prev) => ({ ...prev, ...s.stats_json }));
          if (s.visibility_toggles_json) setToggles((prev) => ({ ...prev, ...s.visibility_toggles_json }));
          if (Array.isArray(s.govt_links_json)) setCustomLinks(s.govt_links_json);
        }
        if (Array.isArray(data?.notices) && data.notices.length > 0) {
          setNotices(
            data.notices.map((n: any) => ({
              id: String(n.id),
              title: n.title,
              title_bn: n.title_bn || n.title,
              tag: n.category || 'বিজ্ঞপ্তি',
              date: n.published_date || '৩০ নভেম্বর ২০২৬',
            }))
          );
        }
      } catch (e) {
        console.error('Failed to load website config:', e);
      }
    }
    loadConfig();
  }, [tenantId]);

  // Apply default category preset on switch
  const handleApplyPreset = (cat: WebsiteCategory) => {
    setSelectedCategory(cat);
    const p = DEFAULT_CATEGORY_PRESETS[cat];
    if (p) {
      setIdentity((prev) => ({
        ...prev,
        nameBn: p.nameBn ?? prev.nameBn,
        nameEn: p.nameEn ?? prev.nameEn,
        sloganBn: p.sloganBn ?? prev.sloganBn,
        sloganEn: p.sloganEn ?? prev.sloganEn,
        eiin: p.eiin ?? prev.eiin,
        instituteCode: p.instituteCode ?? prev.instituteCode,
        mpoCode: p.mpoCode ?? prev.mpoCode,
      }));
      markDirty();
    }
  };

  // 1-Click Publish to Cloudflare D1
  const handlePublish = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_sections',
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
        setHasUnsavedChanges(false);
        setToast('সফলভাবে ক্লাউডফ্লেয়ার ডি১-এ সংরক্ষিত ও প্রকাশিত হয়েছে! (Published Successfully)');
        setTimeout(() => setToast(''), 4500);
      } else {
        setToast('সংরক্ষণ ব্যর্থ হয়েছে! পুনরায় চেষ্টা করুন।');
        setTimeout(() => setToast(''), 3000);
      }
    } catch {
      setToast('ত্রুটি: ক্লাউডফ্লেয়ার সংযোগে সমস্যা হয়েছে।');
      setTimeout(() => setToast(''), 3000);
    } finally {
      setSaving(false);
    }
  };

  // Add Notice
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
    markDirty();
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
    markDirty();
    await fetch('/api/website', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete_notice', tenantId, id }),
    }).catch(() => {});
  };

  // Dynamic preview props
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

  const templateMeta = getWebsiteTemplate(selectedCategory, selectedLayout);
  const PreviewComponent = templateMeta.component;

  // List of all Customizer Panels
  const customizerPanels: {
    id: CustomizerPanelId;
    icon: any;
    titleBn: string;
    titleEn: string;
    descBn: string;
  }[] = [
    { id: 'identity', icon: Building2, titleBn: 'প্রতিষ্ঠান পরিচয় ও কোড', titleEn: 'Site Identity & Crest', descBn: 'নাম, স্লোগান, লোগো, ইআইআইএন ও ঠিকানা' },
    { id: 'header', icon: PhoneCall, titleBn: 'টপ বার ও হটলাইন', titleEn: 'Top Bar & Helpline', descBn: 'হটলাইন নম্বর, ইমেইল ও ভাষা সেটিং' },
    { id: 'ticker', icon: Megaphone, titleBn: 'স্ক্রলিং নোটিশ টিকার', titleEn: 'Scrolling Notice Ticker', descBn: 'শীর্ষে চলমান জরুরি নোটিশ প্রচার' },
    { id: 'hero', icon: Sparkles, titleBn: 'হিরো ব্যানার ও স্লাইডার', titleEn: 'Hero Showcase & Photos', descBn: 'প্রধান ব্যানার ফটো ও অ্যাকশন বাটন' },
    { id: 'messages', icon: UserCheck, titleBn: 'সভাপতি ও অধ্যক্ষের বাণী', titleEn: "Chairman & Principal Messages", descBn: 'ছবি, পদবি, শিক্ষাগত যোগ্যতা ও বাণী' },
    { id: 'committee', icon: Users, titleBn: 'পরিচালনা পর্ষদ (কমিটি)', titleEn: 'Governing Body Directory', descBn: 'সভাপতি, অভিভাবক ও শিক্ষক প্রতিনিধি' },
    { id: 'teachers', icon: GraduationCap, titleBn: 'শিক্ষক ও ওস্তাদ পরিচিতি', titleEn: 'Faculty & Ustads', descBn: 'পদবি, বিষয় ও এমপিও কোড' },
    { id: 'notices', icon: FileText, titleBn: 'অফিসিয়াল নোটিশ বোর্ড', titleEn: 'Official Notice Board', descBn: 'নতুন নোটিশ যোগ, ক্যাটাগরি ও তারিখ' },
    { id: 'stats', icon: BarChart3, titleBn: '২০২৬ পরিসংখ্যান ও ফলাফল', titleEn: '2026 Stats & Results', descBn: 'শিক্ষার্থী, শিক্ষক, পাসের হার ও জিপিএ ৫' },
    { id: 'services', icon: SlidersHorizontal, titleBn: 'অনলাইন সেবা ও ফিচার', titleEn: 'Online Services & Toggles', descBn: 'অনলাইন ভর্তি, ফলাফল, যাকাত ও চার্টার' },
    { id: 'govt-links', icon: Globe, titleBn: 'সরকারি ও শিক্ষা বোর্ড লিংক', titleEn: 'Govt & Board Links', descBn: 'মন্ত্রণালয়, মাউশি ও শিক্ষা বোর্ড' },
    { id: 'gallery', icon: ImageIcon, titleBn: 'ক্যাম্পাস ফটো গ্যালারি', titleEn: 'Campus Photo Gallery', descBn: 'বিজ্ঞানাগার, আইসিটি ল্যাব ও মাঠের ছবি' },
    { id: 'footer', icon: Layers, titleBn: 'ফুটার ও সোশ্যাল লিংক', titleEn: 'Footer & Contact', descBn: 'ক্যাম্পাস অবস্থান, অভিযোগ বক্স ও যোগাযোগ' },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-68px)] bg-slate-100 overflow-hidden font-sans">
      {/* ==================== TOP CUSTOMIZER HEADER ==================== */}
      <header className="h-16 bg-[#150A29] text-white px-4 sm:px-6 flex items-center justify-between border-b border-purple-800/60 z-30 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#6D28D9] to-[#9333EA] flex items-center justify-center text-white shadow-md">
              <Pencil className="w-4 h-4" />
            </span>
            <div>
              <h1 className="font-bn font-bold text-base text-white leading-tight flex items-center gap-2">
                এডুঅঙ্গন লাইভ থিম কাস্টমাইজার
                <span className="text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  Live Visual Editor
                </span>
              </h1>
              <p className="text-[11px] text-purple-300 hidden sm:block">
                WordPress Customizer স্টাইলে ক্লিক করে সরাসরি এডিট করুন
              </p>
            </div>
          </div>
        </div>

        {/* Center: Device Viewport Switcher */}
        <div className="hidden md:flex items-center bg-purple-950/80 p-1 rounded-xl border border-purple-700/60 shadow-inner">
          <button
            type="button"
            onClick={() => setPreviewViewport('desktop')}
            title="Desktop 100%"
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              previewViewport === 'desktop' ? 'bg-[#6D28D9] text-white shadow' : 'text-purple-300 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewViewport('tablet')}
            title="Tablet 768px"
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              previewViewport === 'tablet' ? 'bg-[#6D28D9] text-white shadow' : 'text-purple-300 hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => setPreviewViewport('mobile')}
            title="Mobile 390px"
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
              previewViewport === 'mobile' ? 'bg-[#6D28D9] text-white shadow' : 'text-purple-300 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>
        </div>

        {/* Right Controls: Pencil Toggle, Preview Link & Publish */}
        <div className="flex items-center gap-2.5">
          {/* Pencil Edit Mode Toggle */}
          <button
            type="button"
            onClick={() => setEditMode(!isEditMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bn font-bold flex items-center gap-1.5 border transition-all ${
              isEditMode
                ? 'bg-purple-900/60 text-amber-300 border-amber-400/50 shadow-sm'
                : 'bg-white/10 text-purple-200 border-white/20 hover:bg-white/20'
            }`}
            title="লাইভ প্রিভিউতে পেন্সিল এডিট শর্টকাট বোতাম দেখানো বা লুকানো"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">পেন্সিল শর্টকাট:</span>
            <span>{isEditMode ? 'চালু (ON)' : 'বন্ধ (OFF)'}</span>
          </button>

          {/* External Public View */}
          <Link
            href="/site"
            target="_blank"
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-purple-100 text-xs font-bn font-semibold flex items-center gap-1 border border-white/15 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">পাবলিক সাইট দেখুন</span>
            <ExternalLink className="w-3 h-3 ml-0.5" />
          </Link>

          {/* Publish Button */}
          <button
            type="button"
            onClick={handlePublish}
            disabled={saving}
            className="relative px-4 py-2 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] hover:from-[#5B21B6] hover:to-[#6D28D9] text-white text-xs font-bn font-bold shadow-lg hover:shadow-purple-500/25 flex items-center gap-2 transition-all active:scale-95 disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-emerald-300" />}
            <span>সংরক্ষণ ও প্রকাশ করুন</span>
            {hasUnsavedChanges && (
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-white animate-pulse" title="অসংরক্ষিত পরিবর্তন রয়েছে" />
            )}
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="bg-[#6D28D9] text-white text-xs font-bn font-bold py-2 px-4 text-center shadow-md animate-fade-in flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* ==================== WORKSPACE SPLIT (LEFT CUSTOMIZER + RIGHT PREVIEW) ==================== */}
      <div className="flex-1 flex overflow-hidden">
        {/* ==================== LEFT WORDPRESS-STYLE CUSTOMIZER PANEL ==================== */}
        <aside className="w-full md:w-[380px] lg:w-[410px] xl:w-[430px] bg-white border-r border-purple-200/80 flex flex-col shrink-0 z-20 shadow-xl overflow-hidden">
          {/* Panel Top Breadcrumb Bar */}
          <div className="p-3.5 bg-[#F8F7FC] border-b border-purple-100 flex items-center justify-between">
            {activePanel === 'overview' ? (
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#6D28D9]" />
                <span className="font-bn font-bold text-sm text-[#150A29]">
                  কাস্টমাইজেশন মেনু (All Sections)
                </span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setActivePanel('overview')}
                className="inline-flex items-center gap-1.5 text-xs font-bn font-bold text-[#6D28D9] hover:text-[#5B21B6] px-2.5 py-1 rounded-lg hover:bg-purple-100/60 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>সকল সেকশনে ফিরে যান (Back)</span>
              </button>
            )}

            <div className="text-[11px] font-mono text-slate-500">
              {activePanel === 'overview' ? '13 Sections' : `Panel: ${activePanel}`}
            </div>
          </div>

          {/* Panel Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* VIEW 1: OVERVIEW LIST (WORDPRESS CUSTOMIZER STYLE) */}
            {activePanel === 'overview' && (
              <div className="space-y-3">
                {/* Category Preset & Layout Selector Card */}
                <div className="p-3.5 rounded-2xl bg-[#F3E8FF]/60 border border-purple-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bn font-bold text-xs text-[#6D28D9] uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      প্রতিষ্ঠান টাইপ ও লেআউট
                    </span>
                    <span className="text-[10px] font-bn text-slate-500">২১টি বিডি টেমপ্লেট</span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">
                      ক্যাটাগরি প্রিসেট:
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => handleApplyPreset(e.target.value as WebsiteCategory)}
                      className="w-full px-3 py-2 rounded-xl border border-purple-200 bg-white text-xs font-bn font-medium focus:ring-2 focus:ring-[#6D28D9] outline-none"
                    >
                      {WEBSITE_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.labelBn} ({c.label})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">
                      লেআউট স্টাইল (Layout Variant):
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => {
                            setSelectedLayout(num as 1 | 2 | 3);
                            markDirty();
                          }}
                          className={`py-1.5 rounded-xl text-xs font-bn font-bold border transition-all ${
                            selectedLayout === num
                              ? 'bg-[#6D28D9] text-white border-[#6D28D9] shadow-sm'
                              : 'bg-white text-slate-700 border-purple-200 hover:bg-purple-50'
                          }`}
                        >
                          লেআউট {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section Cards List */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bn font-semibold text-slate-500 px-1">
                    সম্পাদনা করতে সেকশন নির্বাচন করুন অথবা প্রিভিউতে পেন্সিলে ক্লিক করুন:
                  </p>
                  {customizerPanels.map((panel) => {
                    const IconComp = panel.icon;
                    return (
                      <button
                        key={panel.id}
                        type="button"
                        onClick={() => setActivePanel(panel.id)}
                        className="w-full p-3 rounded-2xl border border-purple-100 hover:border-purple-300 hover:bg-[#F8F7FC] text-left flex items-center justify-between transition-all group shadow-sm bg-white"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#F3E8FF] text-[#6D28D9] flex items-center justify-center shrink-0 group-hover:bg-[#6D28D9] group-hover:text-white transition-colors">
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bn font-bold text-xs text-[#150A29] group-hover:text-[#6D28D9] transition-colors">
                              {panel.titleBn}
                            </h4>
                            <p className="text-[10px] text-slate-500 font-bn line-clamp-1">
                              {panel.descBn}
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* VIEW 2: INDIVIDUAL PANEL EDITORS */}

            {/* 1. IDENTITY PANEL */}
            {activePanel === 'identity' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  🏛️ প্রতিষ্ঠানের নাম, স্লোগান, সরকারি কোড এবং লোগো পরিবর্তন করুন।
                </div>

                <div>
                  <label className="block text-xs font-bn font-bold text-slate-700 mb-1">
                    লোগো / প্রতীক (Logo / Crest):
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center overflow-hidden shrink-0">
                      {identity.logoUrl ? (
                        <img src={identity.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                      ) : (
                        <Building2 className="w-6 h-6 text-[#6D28D9]" />
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('logoUrl')}
                      className="px-3 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-semibold hover:bg-[#5B21B6] transition-colors"
                    >
                      গ্যালারি থেকে বেছে নিন
                    </button>
                    {identity.logoUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setIdentity({ ...identity, logoUrl: '' });
                          markDirty();
                        }}
                        className="text-xs text-rose-600 font-bn hover:underline"
                      >
                        রিমুভ
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bn font-bold text-slate-700 mb-1">
                    প্রতিষ্ঠানের পূর্ণ নাম (বাংলা):
                  </label>
                  <input
                    id="field-nameBn"
                    type="text"
                    value={identity.nameBn}
                    onChange={(e) => {
                      setIdentity({ ...identity, nameBn: e.target.value });
                      markDirty();
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn font-medium focus:ring-2 focus:ring-[#6D28D9] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Institution Name (English):
                  </label>
                  <input
                    id="field-nameEn"
                    type="text"
                    value={identity.nameEn}
                    onChange={(e) => {
                      setIdentity({ ...identity, nameEn: e.target.value });
                      markDirty();
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-medium focus:ring-2 focus:ring-[#6D28D9] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bn font-bold text-slate-700 mb-1">
                    প্রতিষ্ঠানের স্লোগান (বাংলা):
                  </label>
                  <input
                    id="field-sloganBn"
                    type="text"
                    value={identity.sloganBn}
                    onChange={(e) => {
                      setIdentity({ ...identity, sloganBn: e.target.value });
                      markDirty();
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn focus:ring-2 focus:ring-[#6D28D9] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">EIIN কোড:</label>
                    <input
                      id="field-eiin"
                      type="text"
                      value={identity.eiin}
                      onChange={(e) => {
                        setIdentity({ ...identity, eiin: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-mono font-bold focus:ring-2 focus:ring-[#6D28D9] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">প্রতিষ্ঠার সন:</label>
                    <input
                      id="field-established"
                      type="text"
                      value={identity.established}
                      onChange={(e) => {
                        setIdentity({ ...identity, established: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn focus:ring-2 focus:ring-[#6D28D9] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">বোর্ড / সেন্টার কোড:</label>
                    <input
                      id="field-instituteCode"
                      type="text"
                      value={identity.instituteCode}
                      onChange={(e) => {
                        setIdentity({ ...identity, instituteCode: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn focus:ring-2 focus:ring-[#6D28D9] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">এমপিও / শাখা কোড:</label>
                    <input
                      id="field-mpoCode"
                      type="text"
                      value={identity.mpoCode || ''}
                      onChange={(e) => {
                        setIdentity({ ...identity, mpoCode: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn focus:ring-2 focus:ring-[#6D28D9] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bn font-bold text-slate-700 mb-1">ঠিকানা (বাংলা):</label>
                  <input
                    id="field-upazilaDistrictBn"
                    type="text"
                    value={identity.upazilaDistrictBn}
                    onChange={(e) => {
                      setIdentity({ ...identity, upazilaDistrictBn: e.target.value });
                      markDirty();
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn focus:ring-2 focus:ring-[#6D28D9] outline-none"
                  />
                </div>
              </div>
            )}

            {/* 2. HEADER & HOTLINE PANEL */}
            {activePanel === 'header' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  📞 শীর্ষ ইউটিলিটি বার, হেল্পলাইন হটলাইন নম্বর ও ইমেইল ঠিকানা।
                </div>

                <div>
                  <label className="block text-xs font-bn font-bold text-slate-700 mb-1">
                    হটলাইন / মোবাইল নম্বর:
                  </label>
                  <input
                    id="field-hotline"
                    type="text"
                    value={identity.hotline}
                    onChange={(e) => {
                      setIdentity({ ...identity, hotline: e.target.value });
                      markDirty();
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn font-bold focus:ring-2 focus:ring-[#6D28D9] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Official Email Address:
                  </label>
                  <input
                    id="field-email"
                    type="email"
                    value={identity.email}
                    onChange={(e) => {
                      setIdentity({ ...identity, email: e.target.value });
                      markDirty();
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-mono focus:ring-2 focus:ring-[#6D28D9] outline-none"
                  />
                </div>
              </div>
            )}

            {/* 3. TICKER PANEL */}
            {activePanel === 'ticker' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  📢 ওয়েবসাইটের হেডারের নিচে চলমান স্ক্রলিং নোটিশ টিকার বার্তা।
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bn font-bold text-slate-700">বর্তমান নোটিশ তালিকা থেকে টিকারে প্রদর্শিত:</p>
                  {notices.map((n) => (
                    <div key={n.id} className="p-2.5 rounded-xl bg-purple-50/50 border border-purple-100 flex items-center justify-between gap-2 text-xs font-bn">
                      <span className="truncate">{n.title_bn || n.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#6D28D9] text-white shrink-0">{n.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. HERO PANEL */}
            {activePanel === 'hero' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  🎨 ক্যাম্পাসের প্রধান হিরো ব্যানার, স্লাইডার ফটো ও অ্যাকশন বাটন।
                </div>

                <div>
                  <label className="block text-xs font-bn font-bold text-slate-700 mb-1">
                    ক্যাম্পাস ব্যানার ফটো:
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('bannerUrl')}
                      className="px-4 py-2 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-semibold hover:bg-[#5B21B6] transition-colors flex items-center gap-1.5"
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      স্থানীয় ক্যাম্পাস ফটো লাইব্রেরি থেকে নির্বাচন করুন
                    </button>
                  </div>
                  {identity.bannerUrl && (
                    <div className="mt-2 rounded-xl overflow-hidden border border-purple-200 h-28">
                      <img src={identity.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 5. MESSAGES PANEL */}
            {activePanel === 'messages' && (
              <div className="space-y-5 animate-fade-in">
                {/* Chairman */}
                <div className="p-3.5 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-3">
                  <h4 className="font-bn font-bold text-xs text-[#6D28D9] flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4" />
                    সভাপতির বাণী সেকশন
                  </h4>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">সভাপতির নাম (বাংলা):</label>
                    <input
                      id="field-chairmanNameBn"
                      type="text"
                      value={messages.chairmanNameBn}
                      onChange={(e) => {
                        setMessages({ ...messages, chairmanNameBn: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">সভাপতির পদবি:</label>
                    <input
                      id="field-chairmanTitleBn"
                      type="text"
                      value={messages.chairmanTitleBn}
                      onChange={(e) => {
                        setMessages({ ...messages, chairmanTitleBn: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">সভাপতির ছবি:</label>
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('chairmanPhoto')}
                      className="px-3 py-1.5 rounded-xl bg-[#6D28D9] text-white text-xs font-bn"
                    >
                      ছবি নির্বাচন করুন
                    </button>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">সভাপতির বাণী (বাণী টেক্সট):</label>
                    <textarea
                      id="field-chairmanMsg"
                      rows={3}
                      value={messages.chairmanMsgBn}
                      onChange={(e) => {
                        setMessages({ ...messages, chairmanMsgBn: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn leading-relaxed"
                    />
                  </div>
                </div>

                {/* Principal / Head */}
                <div className="p-3.5 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-3">
                  <h4 className="font-bn font-bold text-xs text-[#5B21B6] flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4" />
                    প্রধান শিক্ষক / অধ্যক্ষ / মুহতামিমের বাণী
                  </h4>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">প্রতিষ্ঠান প্রধানের নাম:</label>
                    <input
                      id="field-headNameBn"
                      type="text"
                      value={messages.headNameBn}
                      onChange={(e) => {
                        setMessages({ ...messages, headNameBn: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">পদবি ও শিক্ষাগত যোগ্যতা:</label>
                    <input
                      id="field-headQualBn"
                      type="text"
                      value={messages.headQualBn}
                      onChange={(e) => {
                        setMessages({ ...messages, headQualBn: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">প্রধানের ছবি:</label>
                    <button
                      type="button"
                      onClick={() => setImagePickerTarget('headPhoto')}
                      className="px-3 py-1.5 rounded-xl bg-[#5B21B6] text-white text-xs font-bn"
                    >
                      ছবি নির্বাচন করুন
                    </button>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bn font-semibold text-slate-700 mb-1">বাণী টেক্সট:</label>
                    <textarea
                      id="field-headMsg"
                      rows={3}
                      value={messages.headMsgBn}
                      onChange={(e) => {
                        setMessages({ ...messages, headMsgBn: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 6. COMMITTEE PANEL */}
            {activePanel === 'committee' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  👥 পরিচালনা পর্ষদ / গভর্নিং বডি সদস্য তালিকা পরিচালনা করুন।
                </div>

                <div className="space-y-2">
                  {committee.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between text-xs font-bn">
                      <div>
                        <p className="font-bold text-[#150A29]">{m.nameBn}</p>
                        <p className="text-[11px] text-[#6D28D9]">{m.roleBn} • {m.phone}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCommittee(committee.filter((_, i) => i !== idx));
                          markDirty();
                        }}
                        className="text-rose-500 hover:text-rose-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl border border-purple-200 bg-white space-y-2">
                  <h5 className="font-bn font-bold text-xs text-slate-700">নতুন সদস্য যোগ করুন:</h5>
                  <input
                    type="text"
                    placeholder="সদস্যের নাম"
                    value={newMemberName}
                    onChange={(e) => setNewMemberName(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bn"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="পদবি (উদা: অভিভাবক প্রতিনিধি)"
                      value={newMemberRole}
                      onChange={(e) => setNewMemberRole(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bn"
                    />
                    <input
                      type="text"
                      placeholder="মোবাইল নম্বর"
                      value={newMemberPhone}
                      onChange={(e) => setNewMemberPhone(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-mono"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!newMemberName.trim()) return;
                      setCommittee([...committee, { nameBn: newMemberName.trim(), roleBn: newMemberRole.trim() || 'সদস্য', phone: newMemberPhone.trim() }]);
                      setNewMemberName('');
                      setNewMemberRole('');
                      setNewMemberPhone('');
                      markDirty();
                    }}
                    className="w-full py-1.5 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-bold"
                  >
                    সদস্য যোগ করুন
                  </button>
                </div>
              </div>
            )}

            {/* 7. TEACHERS PANEL */}
            {activePanel === 'teachers' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  👨‍🏫 শিক্ষক ও কর্মকর্তা ডিরেক্টরি ব্যবস্থাপনা করুন।
                </div>

                <div className="space-y-2">
                  {teachers.map((t, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between text-xs font-bn">
                      <div>
                        <p className="font-bold text-[#150A29]">{t.nameBn}</p>
                        <p className="text-[11px] text-slate-600">{t.designationBn} • {t.subjectBn} ({t.mpo})</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTeachers(teachers.filter((_, i) => i !== idx));
                          markDirty();
                        }}
                        className="text-rose-500 hover:text-rose-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl border border-purple-200 bg-white space-y-2">
                  <h5 className="font-bn font-bold text-xs text-slate-700">নতুন শিক্ষক যোগ করুন:</h5>
                  <input
                    type="text"
                    placeholder="শিক্ষকের নাম"
                    value={newTeacherName}
                    onChange={(e) => setNewTeacherName(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bn"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="পদবি (উদা: সিনিয়র শিক্ষক)"
                      value={newTeacherRole}
                      onChange={(e) => setNewTeacherRole(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bn"
                    />
                    <input
                      type="text"
                      placeholder="বিষয় (উদা: বিজ্ঞান)"
                      value={newTeacherSub}
                      onChange={(e) => setNewTeacherSub(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bn"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="এমপিও ইনডেক্স (উদা: MPO-1042)"
                    value={newTeacherMpo}
                    onChange={(e) => setNewTeacherMpo(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newTeacherName.trim()) return;
                      setTeachers([...teachers, { nameBn: newTeacherName.trim(), designationBn: newTeacherRole.trim() || 'শিক্ষক', subjectBn: newTeacherSub.trim() || 'সাধারণ', mpo: newTeacherMpo.trim() || 'MPO' }]);
                      setNewTeacherName('');
                      setNewTeacherRole('');
                      setNewTeacherSub('');
                      setNewTeacherMpo('');
                      markDirty();
                    }}
                    className="w-full py-1.5 rounded-xl bg-[#5B21B6] text-white text-xs font-bn font-bold"
                  >
                    শিক্ষক যোগ করুন
                  </button>
                </div>
              </div>
            )}

            {/* 8. NOTICES PANEL */}
            {activePanel === 'notices' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  📋 প্রাতিষ্ঠানিক নোটিশ বোর্ডে নতুন নোটিশ প্রকাশ করুন বা মুছুন।
                </div>

                <form onSubmit={handleAddNotice} className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-2.5">
                  <h4 className="font-bn font-bold text-xs text-[#6D28D9]">নতুন নোটিশ প্রকাশ:</h4>
                  <input
                    type="text"
                    placeholder="নোটিশের শিরোনাম লিখুন..."
                    value={newNoticeTitle}
                    onChange={(e) => setNewNoticeTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-purple-200 text-xs font-bn"
                  />
                  <div className="flex gap-2">
                    <select
                      value={newNoticeTag}
                      onChange={(e) => setNewNoticeTag(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn bg-white"
                    >
                      <option value="ভর্তি">ভর্তি (Admission)</option>
                      <option value="পরীক্ষা">পরীক্ষা (Exam)</option>
                      <option value="একাডেমিক">একাডেমিক (Academic)</option>
                      <option value="সাধারণ">সাধারণ (General)</option>
                      <option value="লিল্লাহ">লিল্লাহ / যাকাত</option>
                    </select>
                    <button
                      type="submit"
                      className="flex-1 py-1.5 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-bold hover:bg-[#5B21B6]"
                    >
                      নোটিশ যোগ করুন
                    </button>
                  </div>
                </form>

                <div className="space-y-2">
                  <h5 className="font-bn font-bold text-xs text-slate-700">প্রকাশিত নোটিশ তালিকা:</h5>
                  {notices.map((n) => (
                    <div key={n.id} className="p-2.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between text-xs font-bn">
                      <div className="space-y-0.5 max-w-[260px]">
                        <span className="px-2 py-0.5 rounded bg-purple-100 text-[#6D28D9] text-[10px] font-bold">{n.tag}</span>
                        <p className="font-semibold text-[#150A29] line-clamp-2">{n.title_bn || n.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteNotice(n.id)}
                        className="text-rose-500 hover:text-rose-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. STATS PANEL */}
            {activePanel === 'stats' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  📊 ২০২৬ সালের শিক্ষার্থী, শিক্ষক ও পরীক্ষার সাফল্য পরিসংখ্যান।
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">মোট শিক্ষার্থী:</label>
                    <input
                      id="field-totalStudents"
                      type="text"
                      value={stats.totalStudents}
                      onChange={(e) => {
                        setStats({ ...stats, totalStudents: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">শিক্ষক সংখ্যা:</label>
                    <input
                      id="field-teachersCount"
                      type="text"
                      value={stats.teachers}
                      onChange={(e) => {
                        setStats({ ...stats, teachers: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">শ্রেণিকক্ষ / ল্যাব:</label>
                    <input
                      id="field-classrooms"
                      type="text"
                      value={stats.classrooms}
                      onChange={(e) => {
                        setStats({ ...stats, classrooms: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">পাসের হার:</label>
                    <input
                      id="field-passRate"
                      type="text"
                      value={stats.passRate}
                      onChange={(e) => {
                        setStats({ ...stats, passRate: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn font-bold"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bn font-bold text-slate-700 mb-1">জিপিএ ৫.০০ / মুমতাজ সংখ্যা:</label>
                    <input
                      id="field-gpa5Count"
                      type="text"
                      value={stats.gpa5Count}
                      onChange={(e) => {
                        setStats({ ...stats, gpa5Count: e.target.value });
                        markDirty();
                      }}
                      className="w-full px-3 py-1.5 rounded-xl border border-purple-200 text-xs font-bn font-bold"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 10. SERVICES & TOGGLES PANEL */}
            {activePanel === 'services' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  ⚡ ওয়েবসাইটের অনলাইন ইন্টারঅ্যাক্টিভ সেবা ও ফিচার টগলসমূহ।
                </div>

                <div className="space-y-2.5">
                  {[
                    { key: 'onlineAdmission', label: 'অনলাইন ভর্তি আবেদন ফর্ম (Cloudflare D1)' },
                    { key: 'resultLookup', label: 'পরীক্ষা ও ওএমআর ফলাফল অনুসন্ধান উইজেট' },
                    { key: 'apaCharter', label: 'বার্ষিক কর্মসম্পাদন চুক্তি (APA) ও সিটিজেন চার্টার' },
                    { key: 'emergencyBanner', label: 'জাতীয় জরুরি হটলাইন (৩৩৩, ৯৯৯, ১০৯, ১০৬)' },
                    { key: 'govtLinks', label: 'সরকারি ও শিক্ষা বোর্ড অফিসিয়াল লিংক সাইডবার' },
                    { key: 'zakatBox', label: 'যাকাত, সদকা ও লিল্লাহ বোর্ডিং বিকাশ ডোনেশন বক্স' },
                    { key: 'gallery', label: 'ক্যাম্পাস ফটো গ্যালারি সেকশন' },
                  ].map((t) => (
                    <label
                      key={t.key}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7FC] border border-purple-100 cursor-pointer hover:bg-purple-50"
                    >
                      <span className="font-bn text-xs text-slate-800 font-medium">{t.label}</span>
                      <input
                        type="checkbox"
                        checked={Boolean(toggles[t.key as keyof VisibilityToggles])}
                        onChange={(e) => {
                          setToggles({ ...toggles, [t.key]: e.target.checked });
                          markDirty();
                        }}
                        className="w-4 h-4 rounded text-[#6D28D9] focus:ring-[#6D28D9]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* 11. GOVT LINKS PANEL */}
            {activePanel === 'govt-links' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  🔗 মন্ত্রণালয়, মাউশি এবং শিক্ষা বোর্ডের অফিসিয়াল ওয়েব লিংক।
                </div>

                <div className="space-y-2">
                  <h5 className="font-bn font-bold text-xs text-slate-700">কাস্টম লিংকসমূহ:</h5>
                  {customLinks.map((l, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#F8F7FC] border border-purple-100 flex items-center justify-between text-xs font-bn">
                      <div>
                        <p className="font-bold text-[#150A29]">{l.labelBn}</p>
                        <p className="text-[11px] text-slate-500 font-mono">{l.url}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setCustomLinks(customLinks.filter((_, i) => i !== idx));
                          markDirty();
                        }}
                        className="text-rose-500 hover:text-rose-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl border border-purple-200 bg-white space-y-2">
                  <h5 className="font-bn font-bold text-xs text-slate-700">নতুন লিংক যোগ করুন:</h5>
                  <input
                    type="text"
                    placeholder="লিংকের শিরোনাম (বাংলা)"
                    value={newLinkLabel}
                    onChange={(e) => setNewLinkLabel(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-bn"
                  />
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={newLinkUrl}
                    onChange={(e) => setNewLinkUrl(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-purple-200 text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newLinkLabel.trim() || !newLinkUrl.trim()) return;
                      setCustomLinks([...customLinks, { labelBn: newLinkLabel.trim(), labelEn: newLinkLabel.trim(), url: newLinkUrl.trim(), group: 'board' }]);
                      setNewLinkLabel('');
                      setNewLinkUrl('');
                      markDirty();
                    }}
                    className="w-full py-1.5 rounded-xl bg-[#6D28D9] text-white text-xs font-bn font-bold"
                  >
                    লিংক যোগ করুন
                  </button>
                </div>
              </div>
            )}

            {/* 12. GALLERY PANEL */}
            {activePanel === 'gallery' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  🖼️ স্থানীয় গ্যালারি থেকে উচ্চমানের ক্যাম্পাস ও ক্লাসরুম ফটো প্রদর্শিত।
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {LOCAL_WEBSITE_IMAGES.filter((img) => img.category === 'gallery').map((img) => (
                    <div key={img.url} className="rounded-xl overflow-hidden border border-purple-200 bg-[#F8F7FC]">
                      <img src={img.url} alt={img.label} className="w-full h-20 object-cover" />
                      <p className="p-1.5 text-[10px] font-bn font-semibold text-slate-700 truncate">{img.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 13. FOOTER PANEL */}
            {activePanel === 'footer' && (
              <div className="space-y-4 animate-fade-in">
                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-xs text-purple-900 font-bn">
                  📍 ফুটার তথ্য ও কারিগরি সহায়তার তথ্য।
                </div>
                <div className="p-3 rounded-xl bg-purple-100/50 border border-purple-200 text-xs font-bn text-purple-950 space-y-1">
                  <p className="font-bold">কারিগরি পার্টনার ব্র্যান্ডিং (লক করা):</p>
                  <p className="text-[11px] text-purple-800">
                    কারিগরি সহায়তায়: এডুঅঙ্গন (EduAngon) | Technical Partner: Mehedi IT Solution (mehediit.com) | WhatsApp: 01788326333
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* ==================== RIGHT LIVE PREVIEW CANVAS ==================== */}
        <main className="flex-1 bg-slate-200/90 overflow-y-auto p-3 sm:p-6 flex flex-col items-center">
          {/* Viewport Frame */}
          <div
            className={`transition-all duration-300 w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-700/80 bg-white ${
              previewViewport === 'mobile'
                ? 'max-w-[390px] min-h-[844px]'
                : previewViewport === 'tablet'
                ? 'max-w-[768px] min-h-[1024px]'
                : 'max-w-full'
            }`}
          >
            {/* Browser / Device Mockup Bar */}
            <div className="bg-slate-800 text-slate-300 px-4 py-2 flex items-center justify-between text-xs border-b border-slate-700">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <div className="font-mono text-[11px] bg-slate-900 px-4 py-0.5 rounded-md text-slate-400 truncate max-w-[280px]">
                https://eduangon.mehedi-it-solution.workers.dev/site
              </div>
              <div className="text-[10px] font-semibold text-purple-300">
                {previewViewport.toUpperCase()}
              </div>
            </div>

            {/* Live Rendered Template with Pencil Overlay Badges */}
            <div className="relative">
              <PreviewComponent
                config={liveConfigObj}
                notices={notices}
                sections={liveSectionsObj}
              />
            </div>
          </div>
        </main>
      </div>

      {/* ==================== LOCAL SOUTH ASIAN PHOTO PICKER MODAL ==================== */}
      {imagePickerTarget && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-purple-200 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-purple-100 pb-3">
              <div>
                <h3 className="font-bn font-bold text-lg text-[#150A29]">
                  দক্ষিণ এশীয় স্থানীয় ফটো গ্যালারি (South Asian Institutional Photos)
                </h3>
                <p className="text-xs text-slate-500 font-bn">
                  ১০০% স্থানীয়ভাবে সংরক্ষিত ছবি — ক্লাউডফ্লেয়ারে কোনো ভাঙা ইমেজ লিংক হবে না
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImagePickerTarget(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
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
                    markDirty();
                    setImagePickerTarget(null);
                  }}
                  className="group rounded-xl overflow-hidden border border-purple-100 hover:border-[#6D28D9] text-left bg-[#F8F7FC] hover:shadow-md transition-all cursor-pointer"
                >
                  <img src={img.url} alt={img.label} className="w-full h-24 object-cover group-hover:scale-105 transition-transform" />
                  <div className="p-2">
                    <p className="text-[11px] font-bn font-bold text-slate-800 truncate">{img.label}</p>
                    <span className="text-[9px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded bg-purple-100 text-[#6D28D9]">
                      {img.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
