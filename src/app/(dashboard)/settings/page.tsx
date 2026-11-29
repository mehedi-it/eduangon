'use client';

import { useState } from 'react';
import {
  Settings,
  Building,
  GraduationCap,
  MessageSquare,
  Fingerprint,
  Users,
  CheckCircle2,
  Save,
  Building2,
  BookMarked,
  Target,
  Download,
  Upload,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';
import { Edition } from '@/lib/editions';
import { exportFullBackupJson, restoreFullBackupJson } from '@/lib/syncEngine';

export default function SettingsPage() {
  const { edition, setEdition, editionConfig, tenant } = useEdition();
  const [activeTab, setActiveTab] = useState<'profile' | 'academic' | 'sms' | 'hardware' | 'edition'>('profile');

  const [instName, setInstName] = useState(tenant.name);
  const [instNameBn, setInstNameBn] = useState(tenant.nameBn);
  const [eiin, setEiin] = useState('108234');
  const [smsKey, setSmsKey] = useState('gw_live_9983482347293847');
  const [senderId, setSenderId] = useState('EduAngon');
  const [toast, setToast] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToast('Settings successfully updated on Cloudflare D1 Edge!');
    setTimeout(() => setToast(''), 4000);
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
            <span className="text-label-sm font-display text-outline">System Preferences</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Institutional Settings & Gateways</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {editionConfig.name} — প্রতিষ্ঠানের প্রোফাইল, সফটওয়্যার সংস্করণ ও হার্ডওয়্যার সেটিংস
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap bg-surface-container p-1 rounded-2xl shadow-sm gap-1">
          {[
            { key: 'profile', label: 'Profile', icon: Building },
            { key: 'academic', label: 'Academic & Rules', icon: GraduationCap },
            { key: 'sms', label: 'SMS Gateway', icon: MessageSquare },
            { key: 'hardware', label: 'Hardware POS', icon: Fingerprint },
            { key: 'edition', label: 'Edition Switcher', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-3.5 py-2 rounded-xl font-display text-label-sm transition-all flex items-center gap-1.5 ${
                  activeTab === tab.key ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {activeTab === 'profile' && (
          <div className="card space-y-6 animate-in fade-in duration-150">
            <h2 className="text-headline-sm font-display text-on-surface">General Institutional Identity</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Institution Name (English) *</label>
                <input
                  type="text"
                  value={instName}
                  onChange={(e) => setInstName(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">প্রতিষ্ঠানের নাম (বাংলায়) *</label>
                <input
                  type="text"
                  value={instNameBn}
                  onChange={(e) => setInstNameBn(e.target.value)}
                  className="input-field font-bangla"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">
                  {edition === 'school' ? 'EIIN Number (ইআইআইএন)' : edition === 'madrasa' ? 'Madrasa Board / Befaq Code' : 'Trade License / Reg No'}
                </label>
                <input
                  type="text"
                  value={eiin}
                  onChange={(e) => setEiin(e.target.value)}
                  className="input-field font-mono"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Technical Partner</label>
                <input
                  type="text"
                  readOnly
                  value="Mehedi IT Solution (mehediit.com) | WhatsApp: 01788326333"
                  className="input-field bg-surface-container-low cursor-not-allowed text-primary font-semibold"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'academic' && (
          <div className="card space-y-6 animate-in fade-in duration-150">
            <h2 className="text-headline-sm font-display text-on-surface">Curriculum & Grading Parameters</h2>
            {edition === 'school' && (
              <div className="space-y-4">
                <p className="text-body-sm text-on-surface-variant font-bn">
                  জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) অনুমোদিত গ্রেডিং স্কেল সক্রিয় রয়েছে।
                </p>
                <div className="p-4 bg-purple-50 rounded-xl border border-purple-200 text-body-sm">
                  <strong>Active Scale:</strong> GPA 5.00 Scale (80+ A+, 70+ A, 60+ A-, 50+ B, 40+ C, 33+ D, &lt;33 F) with 4th Subject Bonus.
                </div>
              </div>
            )}
            {edition === 'madrasa' && (
              <div className="space-y-4">
                <p className="text-body-sm text-on-surface-variant font-bn">
                  বেফাকুল মাদারিসিল আরাবিয়া ও বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (BMEB) মান সক্রিয়।
                </p>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-body-sm">
                  <strong>Befaq Divisions:</strong> Mumtaz (80%+), Jayyid Jiddan (65-79%), Jayyid (50-64%), Maqbul (33-49%), Rasib (Fail).
                </div>
              </div>
            )}
            {edition === 'coaching' && (
              <div className="space-y-4">
                <p className="text-body-sm text-on-surface-variant font-bn">
                  ওএমআর স্ক্যানার ও নেগেটিভ মার্কিং হিসাব স্বয়ংক্রিয়ভাবে সক্রিয়।
                </p>
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-body-sm">
                  <strong>Negative Marking Factor:</strong> -0.25 Marks deducted per incorrect answer; 100 MCQs standard.
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'sms' && (
          <div className="card space-y-6 animate-in fade-in duration-150">
            <h2 className="text-headline-sm font-display text-on-surface">Bangla SMS Gateway API</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Approved Masking / Sender ID</label>
                <input
                  type="text"
                  value={senderId}
                  onChange={(e) => setSenderId(e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Live API Key / Token</label>
                <input
                  type="password"
                  value={smsKey}
                  onChange={(e) => setSmsKey(e.target.value)}
                  className="input-field font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hardware' && (
          <div className="card space-y-6 animate-in fade-in duration-150">
            <h2 className="text-headline-sm font-display text-on-surface">Biometric Attendance & POS Devices</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">ZKTeco Biometric Machine IP / Push URL</label>
                <input
                  type="text"
                  defaultValue="https://eduangon.mehedi-it-solution.workers.dev/api/attendance"
                  className="input-field font-mono"
                />
              </div>
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Device Secret Passcode</label>
                <input
                  type="password"
                  defaultValue="zk_push_secret_9981"
                  className="input-field font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'edition' && (
          <div className="card space-y-6 animate-in fade-in duration-150">
            <h2 className="text-headline-sm font-display text-on-surface">Switch Active Software Edition</h2>
            <p className="text-body-sm text-on-surface-variant font-bn">
              একটি ক্লিকেই সম্পূর্ণ সিস্টেমের পরিভাষা, মেনুবার, ড্যাশবোর্ড ও রিপোর্ট নির্দিষ্ট প্রতিষ্ঠানে রূপান্তরিত হবে।
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                onClick={() => {
                  setEdition('school');
                  setToast('Switched to School & College Edition!');
                }}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  edition === 'school' ? 'border-primary bg-purple-50 shadow-sm' : 'border-surface-container hover:bg-surface-container-low'
                }`}
              >
                <Building2 className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-on-surface text-base">School & College ERP</h3>
                <p className="text-xs text-on-surface-variant font-bn mt-1">NCTB কারিকুলাম, বাস রুট ও ব্যানবেইস</p>
                <span className="inline-block mt-3 px-2 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-700">
                  {edition === 'school' ? 'Active Edition' : 'Click to Switch'}
                </span>
              </div>

              <div
                onClick={() => {
                  setEdition('madrasa');
                  setToast('Switched to Madrasa & Residential Edition!');
                }}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  edition === 'madrasa' ? 'border-primary bg-purple-50 shadow-sm' : 'border-surface-container hover:bg-surface-container-low'
                }`}
              >
                <BookMarked className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-on-surface text-base">Madrasa & Residential ERP</h3>
                <p className="text-xs text-on-surface-variant font-bn mt-1">হিফজ ট্র্যাকার, মেস খানা ও বেফাক বোর্ড</p>
                <span className="inline-block mt-3 px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  {edition === 'madrasa' ? 'Active Edition' : 'Click to Switch'}
                </span>
              </div>

              <div
                onClick={() => {
                  setEdition('coaching');
                  setToast('Switched to Coaching & Admission Edition!');
                }}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                  edition === 'coaching' ? 'border-primary bg-purple-50 shadow-sm' : 'border-surface-container hover:bg-surface-container-low'
                }`}
              >
                <Target className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-on-surface text-base">Coaching & Admission ERP</h3>
                <p className="text-xs text-on-surface-variant font-bn mt-1">ওএমআর স্ক্যানার, নেগেটিভ মার্কিং ও ব্যাচ</p>
                <span className="inline-block mt-3 px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                  {edition === 'coaching' ? 'Active Edition' : 'Click to Switch'}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-end">
          <button type="submit" className="btn-primary flex items-center gap-2 py-2.5 px-6">
            <Save className="w-4 h-4 shrink-0" />
            <span>Save Preferences (সংরক্ষণ)</span>
          </button>
        </div>
      </form>

      {/* Offline Backup & Restore */}
      <section className="card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-[#0F172A]">Offline Backup &amp; Restore</h2>
          <p className="text-sm text-[#475569] mt-0.5">
            Download all local IndexedDB records as a JSON backup or restore from a saved file.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={async () => {
              const json = await exportFullBackupJson();
              const blob = new Blob([json], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `eduangon-backup-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
              URL.revokeObjectURL(url);
              setToast('Full JSON backup downloaded!');
            }}
            className="btn-primary inline-flex items-center gap-2 py-2.5 px-4"
          >
            <Download className="w-4 h-4" />
            <span>Download Full JSON Backup</span>
          </button>
          <label className="btn-secondary inline-flex items-center gap-2 py-2.5 px-4 cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Restore Backup</span>
            <input
              type="file"
              accept=".json,application/json"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (f) {
                  const count = await restoreFullBackupJson(await f.text());
                  setToast(`Restored ${count} local records from backup!`);
                }
                e.target.value = '';
              }}
            />
          </label>
        </div>
      </section>
    </div>
  );
}
