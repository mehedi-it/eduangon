'use client';

import { useState } from 'react';
import {
  GraduationCap,
  Fingerprint,
  Receipt,
  Building2,
  TrendingUp,
  TrendingDown,
  Ticket,
  AlertTriangle,
  DoorOpen,
  Send,
  UserPlus,
  BookOpen,
  Bell,
  Bus,
  FileCheck,
  Bed,
  ScanLine,
  UtensilsCrossed,
  HeartHandshake,
  Users,
  Trophy,
  Package,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function DashboardPage() {
  const { edition, editionConfig, tenant } = useEdition();
  const [chartHover, setChartHover] = useState<number | null>(null);

  /* ── School Data ───────────────────────────────────────────────────────── */
  const schoolKpis = [
    { icon: GraduationCap, label: 'Total Students', labelBn: 'মোট শিক্ষার্থী', value: '1,850', change: '+8%', up: true, accent: 'bg-primary-fixed text-primary-dark' },
    { icon: Fingerprint, label: 'Biometric Attendance', labelBn: 'বায়োমেট্রিক উপস্থিতি', value: '96.4%', change: '+1.8%', up: true, accent: 'bg-emerald-50 text-emerald-700' },
    { icon: Receipt, label: 'Tuition Fee Collection', labelBn: 'মাসিক বেতন আদায়', value: '৳ 14,80,000', change: '+11%', up: true, accent: 'bg-amber-50 text-amber-700' },
    { icon: Bus, label: "Today's Proxy Classes", labelBn: 'প্রক্সি শিক্ষক সমন্বয়', value: '3 Classes', change: 'Covered', up: true, accent: 'bg-blue-50 text-blue-700' },
  ];

  const schoolChartData = [
    { month: 'Jan', monthBn: 'জানু', val1: 1420000, val2: 240000 },
    { month: 'Feb', monthBn: 'ফেব', val1: 1380000, val2: 250000 },
    { month: 'Mar', monthBn: 'মার্চ', val1: 1490000, val2: 260000 },
    { month: 'Apr', monthBn: 'এপ্রি', val1: 1530000, val2: 270000 },
    { month: 'May', monthBn: 'মে', val1: 1460000, val2: 255000 },
    { month: 'Jun', monthBn: 'জুন', val1: 1480000, val2: 265000 },
  ];

  const schoolQuickActions = [
    { icon: Ticket, label: 'Generate Admit Cards', labelBn: 'প্রবেশপত্র তৈরি', href: '/admit-cards', color: 'bg-primary text-on-primary' },
    { icon: FileCheck, label: 'Transfer Certificate (TC)', labelBn: 'ছাড়পত্র ও প্রশংসাপত্র', href: '/certificates', color: 'bg-emerald-700 text-white' },
    { icon: Bus, label: 'Manage Bus Routes', labelBn: 'পরিবহন ও বাস রুট', href: '/transport', color: 'bg-blue-700 text-white' },
    { icon: Send, label: 'Fee Defaulter SMS', labelBn: 'বকেয়া ফি এসএমএস', href: '/fee-collection', color: 'bg-amber-600 text-white' },
  ];

  const schoolRecentActivities = [
    { icon: UserPlus, text: 'New admission: Tanjim Ahmed (Class 9 Science - Roll 24)', time: '5 min ago' },
    { icon: Receipt, text: 'Tuition ৳3,500 collected — Receipt #SCH-8821', time: '18 min ago' },
    { icon: Fingerprint, text: 'Gate punch alert: 12 students late arrival after 8:00 AM', time: '1 hr ago' },
    { icon: FileCheck, text: 'Transfer Certificate #TC-2026-0891 issued for Sifat', time: '2 hr ago' },
    { icon: Bell, text: 'Monthly absentee SMS sent to 28 guardians', time: '3 hr ago' },
  ];

  /* ── Madrasa Data ──────────────────────────────────────────────────────── */
  const madrasaKpis = [
    { icon: GraduationCap, label: 'Total Talaba', labelBn: 'মোট তালাবা', value: '1,450', change: '+12%', up: true, accent: 'bg-primary-fixed text-primary-dark' },
    { icon: Fingerprint, label: 'Jamaat Attendance', labelBn: 'বায়োমেট্রিক উপস্থিতি', value: '98.2%', change: '+2.1%', up: true, accent: 'bg-emerald-50 text-emerald-700' },
    { icon: Receipt, label: 'Mahana & Fee', labelBn: 'ফি ও খোরাকি আদায়', value: '৳ 8,45,000', change: '+8%', up: true, accent: 'bg-amber-50 text-amber-700' },
    { icon: Bed, label: 'Residential Boarders', labelBn: 'আবাসিক ছাত্র ও খানা', value: '620 জন', change: '+5%', up: true, accent: 'bg-blue-50 text-blue-700' },
  ];

  const madrasaChartData = [
    { month: 'Jan', monthBn: 'জানু', val1: 720000, val2: 180000 },
    { month: 'Feb', monthBn: 'ফেব', val1: 680000, val2: 210000 },
    { month: 'Mar', monthBn: 'মার্চ', val1: 790000, val2: 160000 },
    { month: 'Apr', monthBn: 'এপ্রি', val1: 830000, val2: 230000 },
    { month: 'May', monthBn: 'মে', val1: 760000, val2: 195000 },
    { month: 'Jun', monthBn: 'জুন', val1: 845000, val2: 245000 },
  ];

  const madrasaQuickActions = [
    { icon: AlertTriangle, label: 'Hifz Stagnation Alerts', labelBn: 'হিফয স্থবিরতা সতর্কতা', href: '/hifz', color: 'bg-error text-on-error' },
    { icon: DoorOpen, label: 'Leave / Gate Passes', labelBn: 'ছুটি / গেট পাস', href: '/out-pass', color: 'bg-primary text-on-primary' },
    { icon: Bed, label: 'Hujra & Bed Allotment', labelBn: 'আবাসিক হুজরা ও বেড', href: '/dormitory', color: 'bg-emerald-700 text-white' },
    { icon: HeartHandshake, label: 'Lillah / Zakat Receipt', labelBn: 'লিল্লাহ ও যাকাত রসিদ', href: '/lillah-fund', color: 'bg-amber-600 text-white' },
  ];

  const madrasaRecentActivities = [
    { icon: BookOpen, text: 'Hifz progress: Abdullah Al Mahmud passed Sabaq (Juz 15)', time: '10 min ago' },
    { icon: UtensilsCrossed, text: 'Daily Bazar logged: ৳6,900 for Lunch meal (115 boarders)', time: '35 min ago' },
    { icon: DoorOpen, text: 'Hostel Out-Pass approved for Tawhidul Islam (Home visit)', time: '1 hr ago' },
    { icon: HeartHandshake, text: 'Zakat received: ৳25,000 from Alhaj Nurul Islam', time: '2 hr ago' },
    { icon: Bell, text: 'SMS blast sent to 42 fee defaulters via GreenWeb gateway', time: '3 hr ago' },
  ];

  /* ── Coaching Data ─────────────────────────────────────────────────────── */
  const coachingKpis = [
    { icon: Users, label: 'Active Course Enrollees', labelBn: 'সক্রিয় ব্যাচ শিক্ষার্থী', value: '980', change: '+15%', up: true, accent: 'bg-primary-fixed text-primary-dark' },
    { icon: ScanLine, label: "Today's OMR Scanned", labelBn: 'ওএমআর শিট মূল্যায়ন', value: '348 শিট', change: '100% Acc.', up: true, accent: 'bg-emerald-50 text-emerald-700' },
    { icon: Receipt, label: 'Course Fee Revenue', labelBn: 'কোর্স কিস্তি আদায়', value: '৳ 22,60,000', change: '+14%', up: true, accent: 'bg-amber-50 text-amber-700' },
    { icon: Trophy, label: 'Batch Seat Occupancy', labelBn: 'রুম ও ব্যাচ পূর্ণতা', value: '88.5%', change: '+4.2%', up: true, accent: 'bg-blue-50 text-blue-700' },
  ];

  const coachingChartData = [
    { month: 'Jan', monthBn: 'জানু', val1: 1850000, val2: 520000 },
    { month: 'Feb', monthBn: 'ফেব', val1: 1950000, val2: 540000 },
    { month: 'Mar', monthBn: 'মার্চ', val1: 2100000, val2: 580000 },
    { month: 'Apr', monthBn: 'এপ্রি', val1: 2350000, val2: 610000 },
    { month: 'May', monthBn: 'মে', val1: 2180000, val2: 590000 },
    { month: 'Jun', monthBn: 'জুন', val1: 2260000, val2: 630000 },
  ];

  const coachingQuickActions = [
    { icon: ScanLine, label: 'Scan OMR Answer Sheets', labelBn: 'ওএমআর শিট স্ক্যান', href: '/omr-scanner', color: 'bg-primary text-on-primary' },
    { icon: Send, label: '1-Click OMR SMS Blast', labelBn: 'ফলাফল এসএমএস প্রেরণ', href: '/omr-scanner', color: 'bg-emerald-700 text-white' },
    { icon: Users, label: 'Batch Scheduling & Clash', labelBn: 'ব্যাচ ও টাইম-স্লট', href: '/coaching', color: 'bg-blue-700 text-white' },
    { icon: Package, label: 'Lecture Sheet Stock', labelBn: 'লেকচার শিট ইনভেন্টরি', href: '/library', color: 'bg-amber-600 text-white' },
  ];

  const coachingRecentActivities = [
    { icon: ScanLine, text: 'OMR Evaluation finished: Medical Model Test 05 (Farhana Rank 1, 90.75)', time: '2 min ago' },
    { icon: Send, text: 'Automated SMS sent to 348 students with negative marking scores', time: '12 min ago' },
    { icon: Receipt, text: 'Course installment ৳18,500 collected via bKash POS', time: '40 min ago' },
    { icon: Users, text: 'Walk-in Admission: 4 students enrolled into DMC VIP Morning Batch', time: '1 hr ago' },
    { icon: Package, text: 'Lecture Sheet #08 (Organic Chemistry) stock refilled (500 copies)', time: '2 hr ago' },
  ];

  // Active Edition Variables
  const kpis = edition === 'school' ? schoolKpis : edition === 'coaching' ? coachingKpis : madrasaKpis;
  const chartData = edition === 'school' ? schoolChartData : edition === 'coaching' ? coachingChartData : madrasaChartData;
  const quickActions = edition === 'school' ? schoolQuickActions : edition === 'coaching' ? coachingQuickActions : madrasaQuickActions;
  const recentActivities = edition === 'school' ? schoolRecentActivities : edition === 'coaching' ? coachingRecentActivities : madrasaRecentActivities;

  const maxVal = Math.max(...chartData.map((d) => d.val1));

  const chartLegend1 = edition === 'school' ? 'Tuition Fee (বেতন)' : edition === 'coaching' ? 'Course Revenue (কোর্স ফি)' : 'Fee / Mahana (মাহানা)';
  const chartLegend2 = edition === 'school' ? 'Transport Fee (পরিবহন)' : edition === 'coaching' ? 'Faculty Payout (সম্মানী)' : 'Lillah / Zakat (লিল্লাহ)';

  return (
    <div className="space-y-6 sm:space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto w-full">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-label-sm font-semibold bg-purple-100 text-primary">
              {editionConfig.badge}
            </span>
            <span className="text-body-sm text-on-surface-variant font-display">{tenant.name}</span>
          </div>
          <h1 className="text-2xl sm:text-headline-lg font-display text-on-surface">
            {editionConfig.name} <span className="font-bangla font-normal text-on-surface-variant text-xl">({editionConfig.nameBn})</span>
          </h1>
          <p className="text-body-sm sm:text-body-md text-on-surface-variant font-bangla mt-1">
            {tenant.nameBn} — {editionConfig.taglineBn}
          </p>
        </div>
      </div>

      {/* ── KPI Cards ──────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {kpis.map((k) => {
          const Icon = k.icon;
          const TrendIcon = k.up ? TrendingUp : TrendingDown;
          return (
            <div key={k.label} className="kpi-card group">
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${k.accent} shrink-0`}
                >
                  <Icon className="w-6 h-6" />
                </span>
                <span
                  className={`badge text-label-sm ${
                    k.up ? 'bg-emerald-50 text-emerald-700' : 'bg-error-container text-on-error-container'
                  }`}
                >
                  <TrendIcon className="w-4 h-4 mr-1 shrink-0" />
                  {k.change}
                </span>
              </div>
              <p className="text-2xl sm:text-headline-lg font-display text-on-surface">{k.value}</p>
              <p className="text-label-md text-on-surface-variant mt-1">{k.label}</p>
              <p className="text-body-sm text-outline font-bangla">{k.labelBn}</p>
            </div>
          );
        })}
      </div>

      {/* ── Chart + Quick Actions ──────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Monthly Financial Trends Chart */}
        <div className="card lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
              <div>
                <h2 className="text-headline-sm font-display text-on-surface">
                  Monthly Financial Inflow <span className="font-bangla font-normal text-body-md text-on-surface-variant">(মাসিক আর্থিক বিবরণী)</span>
                </h2>
                <p className="text-body-sm text-outline font-bangla">
                  {chartLegend1} বনাম {chartLegend2}
                </p>
              </div>
              <div className="flex items-center gap-4 text-label-sm">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-primary inline-block" />
                  {chartLegend1}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-secondary inline-block" />
                  {chartLegend2}
                </span>
              </div>
            </div>

            {/* Custom Bar Visualization */}
            <div className="flex items-end justify-between gap-3 sm:gap-6 h-52 sm:h-60 pt-4 px-2">
              {chartData.map((d, i) => {
                const feeH = (d.val1 / maxVal) * 100;
                const lillahH = (d.val2 / maxVal) * 100;
                const isHovered = chartHover === i;
                return (
                  <div
                    key={d.month}
                    className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
                    onMouseEnter={() => setChartHover(i)}
                    onMouseLeave={() => setChartHover(null)}
                  >
                    {/* Tooltip */}
                    {isHovered && (
                      <div className="absolute -top-14 bg-surface-container-highest text-on-surface text-label-sm rounded-xl px-3 py-1.5 shadow-tooltip whitespace-nowrap z-10 font-bangla border border-surface-container">
                        <div>
                          {chartLegend1}: ৳{(d.val1 / 1000).toFixed(0)}k
                        </div>
                        <div>
                          {chartLegend2}: ৳{(d.val2 / 1000).toFixed(0)}k
                        </div>
                      </div>
                    )}

                    {/* Bars */}
                    <div className="w-full flex items-end justify-center gap-1 sm:gap-2 h-full">
                      <div
                        className="w-1/2 max-w-[28px] bg-primary rounded-t-lg transition-all duration-300 group-hover:brightness-110"
                        style={{ height: `${feeH}%` }}
                      />
                      <div
                        className="w-1/2 max-w-[28px] bg-secondary rounded-t-lg transition-all duration-300 group-hover:brightness-110"
                        style={{ height: `${lillahH}%` }}
                      />
                    </div>

                    {/* Month Label */}
                    <span className="text-label-sm text-outline mt-2 font-display">{d.month}</span>
                    <span className="text-[11px] text-outline-variant font-bangla -mt-1 hidden sm:block">
                      {d.monthBn}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quick Actions (Strictly Purpose-Built for Active Edition) */}
        <div className="card flex flex-col justify-between">
          <div>
            <h2 className="text-headline-sm font-display text-on-surface mb-1">Quick Actions</h2>
            <p className="text-body-sm text-outline font-bangla mb-4">দ্রুত কার্যক্রম ও শর্টকাট</p>
            <div className="space-y-3">
              {quickActions.map((qa) => {
                const Icon = qa.icon;
                return (
                  <a
                    key={qa.label}
                    href={qa.href}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all group text-left"
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${qa.color} shrink-0 shadow-sm transition-transform group-hover:scale-105`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="flex flex-col truncate">
                      <span className="text-body-md font-medium text-on-surface group-hover:text-primary transition-colors truncate">
                        {qa.label}
                      </span>
                      <span className="text-body-sm text-outline font-bangla truncate">{qa.labelBn}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-surface-container text-[12px] text-outline text-center">
            Technical Partner: <a href="https://mehediit.com" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">Mehedi IT Solution</a>
          </div>
        </div>
      </div>

      {/* ── Recent Activity ────────────────────────────────────────── */}
      <div className="card">
        <h2 className="text-headline-sm font-display text-on-surface mb-1">Recent Activity</h2>
        <p className="text-body-sm text-outline font-bangla mb-4">সাম্প্রতিক কার্যক্রম ও লগ</p>
        <div className="divide-y divide-surface-container">
          {recentActivities.map((act, i) => {
            const Icon = act.icon;
            return (
              <div key={i} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                <span className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-body-md text-on-surface font-bangla truncate">{act.text}</p>
                </div>
                <span className="text-label-sm text-outline whitespace-nowrap shrink-0">{act.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
