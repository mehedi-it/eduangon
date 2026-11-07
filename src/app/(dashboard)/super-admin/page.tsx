'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Users,
  Wallet,
  Zap,
  Search,
  ExternalLink,
  Plus,
  RefreshCw,
  CheckCircle2,
  BookMarked,
  Target,
  ArrowRight,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';
import { Edition } from '@/lib/editions';

const stats = [
  { label: 'Active Institutions', labelBn: 'সক্রিয় প্রতিষ্ঠান', val: '48', change: '+4 this month', icon: Building2, color: 'bg-primary-fixed text-primary-dark' },
  { label: 'Total Active Students', labelBn: 'মোট সক্রিয় শিক্ষার্থী', val: '32,450', change: '+1,820', icon: Users, color: 'bg-purple-100 text-primary' },
  { label: 'Gross Fee Volume', labelBn: 'মোট সংগৃহীত ফি ভলিউম', val: '৳ 1.84 Cr', change: 'This session', icon: Wallet, color: 'bg-emerald-100 text-emerald-800' },
  { label: 'Cloudflare Edge Health', labelBn: 'সার্ভারলেস এজ হেলথ', val: '99.99%', change: 'Latency: 12ms', icon: Zap, color: 'bg-amber-100 text-amber-800' },
];

interface TenantItem {
  id: string;
  name: string;
  nameBn: string;
  type: Edition;
  typeLabel: string;
  students: number;
  status: string;
  mrr: string;
  location: string;
}

const institutes: TenantItem[] = [
  { id: 'INS-01', name: 'Darul Uloom Islamia Madrasa & Yateemkhana', nameBn: 'দারুল উলূম ইসলামিয়া মাদ্রাসা ও এতিমখানা', type: 'madrasa', typeLabel: 'Madrasa & Residential', students: 1450, status: 'Active', mrr: '৳ 35,000', location: 'Dhaka' },
  { id: 'INS-02', name: 'Agrani Model High School & College', nameBn: 'অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ', type: 'school', typeLabel: 'School & College', students: 2800, status: 'Active', mrr: '৳ 45,000', location: 'Chittagong' },
  { id: 'INS-03', name: 'Apex Medical & University Admission Coaching', nameBn: 'অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং', type: 'coaching', typeLabel: 'Coaching Center', students: 850, status: 'Active', mrr: '৳ 28,000', location: 'Rajshahi' },
  { id: 'INS-04', name: 'Al-Hera International Hifz Academy', nameBn: 'আল-হেরা ইন্টারন্যাশনাল হিফজ একাডেমি', type: 'madrasa', typeLabel: 'Madrasa + Hifz', students: 420, status: 'Active', mrr: '৳ 22,000', location: 'Sylhet' },
  { id: 'INS-05', name: 'Shaheed Ziaur Rahman Ideal College', nameBn: 'শহীদ জিয়াউর রহমান আদর্শ কলেজ', type: 'school', typeLabel: 'School & College', students: 1650, status: 'Active', mrr: '৳ 38,000', location: 'Khulna' },
];

export default function SuperAdminPage() {
  const router = useRouter();
  const { edition, setEdition } = useEdition();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = institutes.filter(inst => {
    const matchesFilter = filter === 'All' || inst.type.toLowerCase() === filter.toLowerCase();
    const matchesSearch = inst.name.toLowerCase().includes(search.toLowerCase()) || inst.nameBn.includes(search);
    return matchesFilter && matchesSearch;
  });

  const handleLaunchTenant = (instType: Edition) => {
    setEdition(instType);
    router.push('/dashboard');
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-label-sm font-display text-outline uppercase tracking-wider">Super Admin Master Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">Mehedi IT Multi-Tenant Cluster</h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            এডুঅঙ্গন মাল্টি-স্ট্রিম সেন্ট্রাল এডমিন কনসোল • Serverless Edge Architecture
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <RefreshCw className="w-4 h-4 shrink-0" />
            <span>Edge D1 Replicate</span>
          </button>
          <a href="/setup" className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4 shrink-0" />
            <span>Add New Tenant</span>
          </a>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="kpi-card group">
              <div className="flex items-center justify-between mb-4">
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}>
                  <Icon className="w-6 h-6 shrink-0" />
                </span>
                <span className="badge-neutral">{s.change}</span>
              </div>
              <p className="text-headline-lg font-display text-on-surface">{s.val}</p>
              <p className="text-label-md text-on-surface-variant mt-1">{s.label}</p>
              <p className="text-body-sm text-outline font-bn">{s.labelBn}</p>
            </div>
          );
        })}
      </div>

      {/* Tenant Directory */}
      <div className="card space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-headline-sm font-display text-on-surface">Registered Educational Tenants</h2>
            <p className="text-body-sm text-on-surface-variant font-bn">অনবোর্ডকৃত প্রতিষ্ঠান ও সফটওয়্যার সংস্করণ</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 shrink-0 absolute left-3 top-2.5 text-outline" />
              <input
                type="text"
                placeholder="Search tenant..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-9 py-2 text-label-md w-56"
              />
            </div>
            <div className="flex bg-surface-container rounded-xl p-1">
              {['All', 'Madrasa', 'School', 'Coaching'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-label-sm font-display transition-all ${
                    filter === tab ? 'bg-primary text-on-primary shadow-sm font-bold' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tenants Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-surface-container bg-surface-container-low text-label-sm text-outline uppercase font-semibold">
                <th className="py-3 px-4">Tenant / Institution</th>
                <th className="py-3 px-4">Edition / Profile</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Students</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60 text-body-sm">
              {filtered.map((inst) => {
                const isCurrent = edition === inst.type;
                return (
                  <tr key={inst.id} className="hover:bg-surface-container-low/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-on-surface flex items-center gap-2">
                        <span>{inst.name}</span>
                        {isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-primary">
                            Active in Session
                          </span>
                        )}
                      </div>
                      <div className="text-body-xs font-bangla text-on-surface-variant mt-0.5">{inst.nameBn}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="badge-primary capitalize">{inst.type} Edition</span>
                    </td>
                    <td className="py-3.5 px-4 text-on-surface font-medium">{inst.location}</td>
                    <td className="py-3.5 px-4 font-mono font-semibold">{inst.students.toLocaleString()}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{inst.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleLaunchTenant(inst.type)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-body-xs font-semibold transition-all ${
                          isCurrent
                            ? 'bg-purple-100 text-primary hover:bg-purple-200'
                            : 'btn-primary py-1.5 px-3'
                        }`}
                      >
                        <span>{isCurrent ? 'Current Workspace' : 'Switch & Open'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
