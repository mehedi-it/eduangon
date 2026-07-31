'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Globe,
  Rocket,
  CheckCircle2,
  Eye,
  SlidersHorizontal,
  ExternalLink,
  Megaphone,
  Plus,
  Loader2,
  Save,
  Palette,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';
import {
  WEBSITE_CATEGORIES,
  WEBSITE_TEMPLATES,
  WebsiteCategory,
} from '@/lib/website-templates';

export default function WebsiteStudioPage() {
  const { edition, editionConfig } = useEdition();
  const tenantId = editionConfig.defaultTenantId;

  const [selectedCategory, setSelectedCategory] = useState<WebsiteCategory>(
    edition === 'madrasa' ? 'qawmi-madrasah' : edition === 'coaching' ? 'coaching' : 'high-school'
  );
  const [activeCategory, setActiveCategory] = useState<WebsiteCategory>('high-school');
  const [activeLayout, setActiveLayout] = useState<number>(1);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [showEditor, setShowEditor] = useState(false);

  const [form, setForm] = useState({
    institution_name: editionConfig.defaultInstitutionName,
    institution_name_bn: editionConfig.defaultInstitutionNameBn,
    eiin_code: '108421',
    board_code: 'Dhaka Board (1204)',
    head_name: 'Prof. Md. Shamsul Haque',
    head_title: editionConfig.terminology.headOfInstitute,
    head_message:
      'Committed to academic excellence, moral discipline, and digital transparency for every learner.',
    hotline: '+880 1788-326333',
    email: 'info@eduangon.edu.bd',
    address: 'House 12, Road 04, Dhanmondi, Dhaka-1205',
  });

  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeBn, setNewNoticeBn] = useState('');
  const [notices, setNotices] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch(`/api/website?tenantId=${encodeURIComponent(tenantId)}`)
      .then((r) => r.json())
      .then((data: any) => {
        if (!mounted || !data?.config) return;
        const c = data.config;
        setActiveCategory(c.website_category as WebsiteCategory);
        setSelectedCategory(c.website_category as WebsiteCategory);
        setActiveLayout(Number(c.active_layout || 1));
        setForm({
          institution_name: c.institution_name || editionConfig.defaultInstitutionName,
          institution_name_bn: c.institution_name_bn || editionConfig.defaultInstitutionNameBn,
          eiin_code: c.eiin_code || '108421',
          board_code: c.board_code || '',
          head_name: c.head_name || '',
          head_title: c.head_title || editionConfig.terminology.headOfInstitute,
          head_message: c.head_message || '',
          hotline: c.hotline || '+880 1788-326333',
          email: c.email || '',
          address: c.address || '',
        });
        setNotices(data.notices || []);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [tenantId, editionConfig]);

  const templatesForCategory = WEBSITE_TEMPLATES.filter((t) => t.category === selectedCategory);

  const handleActivateAndPublish = async (category: WebsiteCategory, layout: number) => {
    setSaving(true);
    setToast('');
    try {
      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_config',
          tenantId,
          website_category: category,
          active_layout: layout,
          ...form,
        }),
      });
      if (res.ok) {
        setActiveCategory(category);
        setActiveLayout(layout);
        setToast(`Published ${category} (Layout 0${layout}) live to /site!`);
        setTimeout(() => setToast(''), 4000);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle.trim()) return;
    setSaving(true);
    try {
      const res = await fetch('/api/website', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_notice',
          tenantId,
          title: newNoticeTitle.trim(),
          title_bn: newNoticeBn.trim() || newNoticeTitle.trim(),
          category: 'general',
          is_pinned: true,
        }),
      });
      if (res.ok) {
        setNotices((prev) => [
          { id: Date.now().toString(), title: newNoticeTitle.trim(), title_bn: newNoticeBn.trim(), date: '2026-07-31' },
          ...prev,
        ]);
        setNewNoticeTitle('');
        setNewNoticeBn('');
        setToast('Notice published to live public website!');
        setTimeout(() => setToast(''), 4000);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 p-6 lg:p-10 max-w-[1440px] mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h1 className="text-headline-lg font-display text-[#150A29]">
              Institution Public Website &amp; Theme Studio
            </h1>
            <span className="badge-primary">21 Live Templates</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <Globe className="w-4 h-4 text-[#6D28D9]" />
            <span>Active Public Portal:</span>
            <Link href="/site" target="_blank" className="text-[#6D28D9] font-semibold hover:underline inline-flex items-center gap-1">
              /site ({activeCategory} • Layout 0{activeLayout}) <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowEditor(!showEditor)}
            className="btn-secondary"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {showEditor ? 'Hide Content Editor' : 'Customize Content & Notices'}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleActivateAndPublish(selectedCategory, activeLayout)}
            className="btn-primary"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
            Publish Live Website
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Institution Category Filter Pills */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
        {WEBSITE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-[#6D28D9] text-white shadow-sm'
                  : 'bg-white border border-purple-100 text-slate-600 hover:bg-[#F3E8FF] hover:text-[#6D28D9]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 3 Layout Preview Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {templatesForCategory.map((tpl) => {
          const isActive = activeCategory === tpl.category && activeLayout === tpl.layoutNumber;
          return (
            <div
              key={tpl.id}
              className={`bg-white rounded-2xl p-6 shadow-sm relative flex flex-col justify-between transition-all ${
                isActive ? 'ring-2 ring-[#6D28D9] shadow-md' : 'border border-purple-100 hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase font-mono text-[#6D28D9] font-bold tracking-wider">
                  Layout 0{tpl.layoutNumber}
                </span>
                {isActive ? (
                  <span className="bg-[#6D28D9] text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active Theme
                  </span>
                ) : (
                  <span className="bg-[#F3E8FF] text-[#6D28D9] px-3 py-1 rounded-full text-xs font-semibold">
                    Available
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#150A29]">{tpl.title}</h3>
                <p className="font-bn text-xs text-[#6D28D9] font-medium mt-0.5">{tpl.banglaTitle}</p>
                <p className="text-sm text-slate-600 mt-2 mb-5">{tpl.description}</p>

                {/* Wireframe Thumbnail */}
                <div className="w-full h-40 rounded-xl bg-[#F8F7FC] border border-purple-100 p-3 flex flex-col gap-2 mb-6">
                  <div className="h-6 w-full bg-[#6D28D9]/15 rounded flex items-center justify-between px-2">
                    <div className="w-16 h-2 bg-[#6D28D9]/50 rounded" />
                    <div className="flex gap-1">
                      <div className="w-2.5 h-2.5 bg-[#6D28D9]/40 rounded-full" />
                      <div className="w-2.5 h-2.5 bg-[#FF8C4B] rounded-full" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 flex-1">
                    <div className="col-span-2 bg-white border border-purple-100 rounded p-2 flex flex-col justify-between">
                      <div className="w-20 h-2.5 bg-[#6D28D9]/30 rounded" />
                      <div className="w-full h-12 bg-[#F3E8FF] rounded" />
                    </div>
                    <div className="bg-white border border-purple-100 rounded p-2 flex flex-col gap-1.5">
                      <div className="w-10 h-2 bg-[#FF8C4B]/60 rounded" />
                      <div className="w-full h-2 bg-slate-200 rounded" />
                      <div className="w-full h-2 bg-slate-200 rounded" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href={`/site/${tpl.category}/${tpl.layoutNumber}`}
                  target="_blank"
                  className="py-2.5 px-3 rounded-xl border border-purple-200 text-[#6D28D9] hover:bg-[#F3E8FF] text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-4 h-4" /> Live Preview
                </Link>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleActivateAndPublish(tpl.category, tpl.layoutNumber)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#6D28D9] hover:bg-[#7C3AED] text-white'
                  }`}
                >
                  <Palette className="w-4 h-4" />
                  {isActive ? 'Published' : 'Activate'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content & Notice Editor */}
      {showEditor && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#150A29]">Institution Branding &amp; Contact</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Institution Name (EN)</label>
                <input
                  type="text"
                  value={form.institution_name}
                  onChange={(e) => setForm({ ...form, institution_name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">প্রতিষ্ঠানের নাম (বাংলা)</label>
                <input
                  type="text"
                  value={form.institution_name_bn}
                  onChange={(e) => setForm({ ...form, institution_name_bn: e.target.value })}
                  className="input-field font-bn"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">EIIN / Center Code</label>
                <input
                  type="text"
                  value={form.eiin_code}
                  onChange={(e) => setForm({ ...form, eiin_code: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Board / Befaq Code</label>
                <input
                  type="text"
                  value={form.board_code}
                  onChange={(e) => setForm({ ...form, board_code: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Head Name (Principal / Muhtamim)</label>
                <input
                  type="text"
                  value={form.head_name}
                  onChange={(e) => setForm({ ...form, head_name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Hotline Phone</label>
                <input
                  type="text"
                  value={form.hotline}
                  onChange={(e) => setForm({ ...form, hotline: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Head Message</label>
              <textarea
                rows={3}
                value={form.head_message}
                onChange={(e) => setForm({ ...form, head_message: e.target.value })}
                className="input-field"
              />
            </div>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleActivateAndPublish(activeCategory, activeLayout)}
              className="btn-primary"
            >
              <Save className="w-4 h-4" /> Save &amp; Sync to Cloudflare D1
            </button>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-purple-100 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#150A29] flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-[#6D28D9]" /> Publish Website Notice
            </h2>
            <form onSubmit={handleAddNotice} className="space-y-3">
              <input
                type="text"
                required
                value={newNoticeTitle}
                onChange={(e) => setNewNoticeTitle(e.target.value)}
                placeholder="Notice Title (English)"
                className="input-field"
              />
              <input
                type="text"
                value={newNoticeBn}
                onChange={(e) => setNewNoticeBn(e.target.value)}
                placeholder="নোটিশ শিরোনাম (বাংলা)"
                className="input-field font-bn"
              />
              <button type="submit" disabled={saving} className="btn-primary w-full">
                <Plus className="w-4 h-4" /> Add Notice to Live Portal
              </button>
            </form>
            <div className="space-y-2 pt-2 max-h-48 overflow-y-auto">
              {notices.map((n) => (
                <div key={n.id} className="p-3 rounded-xl bg-[#F8F7FC] border border-purple-100 text-xs">
                  <p className="font-semibold text-[#150A29]">{n.title}</p>
                  <p className="text-slate-500 mt-0.5">{n.date || n.published_date || '2026-07-31'}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Technical Partner Bar */}
      <div className="pt-4 border-t border-purple-100 text-center text-xs text-slate-500 font-bn">
        Powered by EduAngon (এডুঅঙ্গন) | Technical Partner: Mehedi IT Solution (mehediit.com) | WhatsApp Support: 01788326333
      </div>
    </div>
  );
}
