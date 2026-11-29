'use client';

import {
  Search,
  Calendar,
  MessageCircle,
  Bell,
  User,
  Menu,
  Building2,
  BookMarked,
  Target,
  LogOut,
  Download,
  RefreshCw,
  WifiOff,
  CheckCircle2,
  Upload,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSidebarStore } from '@/lib/sidebarStore';
import { useEdition } from '@/context/EditionContext';
import { useAuth } from '@/context/AuthContext';
import { usePwaInstall } from '@/hooks/usePwaInstall';
import { useSyncStatus } from '@/hooks/useSyncStatus';
import { exportFullBackupJson, restoreFullBackupJson } from '@/lib/syncEngine';

export default function Header() {
  const router = useRouter();
  const { toggle } = useSidebarStore();
  const { edition, setEdition, editionConfig } = useEdition();
  const { user, logout } = useAuth();
  const { canInstall, promptInstall } = usePwaInstall();
  const { status: syncStatus, pendingCount, syncNow } = useSyncStatus();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-4 sm:px-6 lg:px-8 transition-colors">
      {/* Left: Mobile Hamburger, Module Badge & Search */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-xl">
        {/* Mobile Hamburger Toggle */}
        <button
          onClick={toggle}
          aria-label="Toggle mobile menu"
          className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#F5F3FF] transition-colors shrink-0"
        >
          <Menu className="w-5 h-5 text-[#7C3AED]" />
        </button>

        {/* Purple Module Badge */}
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#F5F3FF] border border-[#EDE9FE] text-[#7C3AED] text-xs font-semibold shrink-0">
          EduAngon
        </span>

        {/* Search Field */}
        <div className="flex items-center gap-2 bg-[#F8FAFC] border border-[#E2E8F0] px-3 sm:px-4 py-2 rounded-lg w-full focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-500/20 transition-colors">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder={`Search ${editionConfig.terminology.studentPluralBn}, records, vouchers...`}
            className="bg-transparent border-none outline-none text-sm sm:text-base text-[#0F172A] w-full placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {canInstall && (
          <button
            type="button"
            onClick={() => void promptInstall()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F3FF] border border-[#EDE9FE] text-[#7C3AED] hover:bg-[#EDE9FE] text-xs font-semibold transition-colors"
            title="Install EduAngon as an offline app"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Install App</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => void syncNow()}
          title="Click to sync pending offline changes now"
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors ${
            syncStatus === 'offline'
              ? 'bg-amber-50 border-amber-300 text-amber-800'
              : syncStatus === 'syncing'
              ? 'bg-[#F5F3FF] border-[#EDE9FE] text-[#7C3AED]'
              : 'bg-emerald-50 border-emerald-200 text-emerald-700'
          }`}
        >
          {syncStatus === 'offline' ? (
            <>
              <WifiOff className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Offline Mode ({pendingCount} Pending)</span>
              <span className="md:hidden">{pendingCount}</span>
            </>
          ) : syncStatus === 'syncing' ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span className="hidden md:inline">Syncing...</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                Online &amp; Synced{pendingCount > 0 ? ` (${pendingCount})` : ''}
              </span>
            </>
          )}
        </button>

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
          }}
          title="Download Full JSON Backup"
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Backup</span>
        </button>
        <label
          title="Restore Full JSON Backup"
          className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Restore</span>
          <input
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) await restoreFullBackupJson(await f.text());
              e.target.value = '';
            }}
          />
        </label>
        {/* Edition Quick-Switch Pills (Desktop) */}
        <div className="hidden xl:flex items-center gap-1 bg-[#F8FAFC] p-1 rounded-lg border border-[#E2E8F0]">
          <button
            onClick={() => setEdition('school')}
            title="Switch to School & College Edition"
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              edition === 'school'
                ? 'bg-[#7C3AED] text-white font-semibold shadow-sm'
                : 'text-[#475569] hover:bg-[#EDE9FE] hover:text-[#7C3AED]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>School</span>
          </button>
          <button
            onClick={() => setEdition('madrasa')}
            title="Switch to Madrasa & Residential Edition"
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              edition === 'madrasa'
                ? 'bg-[#7C3AED] text-white font-semibold shadow-sm'
                : 'text-[#475569] hover:bg-[#EDE9FE] hover:text-[#7C3AED]'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            <span>Madrasa</span>
          </button>
          <button
            onClick={() => setEdition('coaching')}
            title="Switch to Coaching & Admission Edition"
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
              edition === 'coaching'
                ? 'bg-[#7C3AED] text-white font-semibold shadow-sm'
                : 'text-[#475569] hover:bg-[#EDE9FE] hover:text-[#7C3AED]'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Coaching</span>
          </button>
        </div>

        {/* Session Badge */}
        <div className="hidden md:flex items-center bg-[#F8FAFC] px-3 py-1.5 rounded-lg border border-[#E2E8F0]">
          <Calendar className="w-4 h-4 text-[#7C3AED] mr-2 shrink-0" />
          <span className="text-xs font-medium text-[#0F172A]">
            {edition === 'madrasa' ? (
              <>Session: 2026-2027 | <span className="font-bangla font-medium">১৪৪৮ হিজরি</span></>
            ) : edition === 'school' ? (
              <>Session: 2026 (NCTB)</>
            ) : (
              <>Session: 2026 (Admission)</>
            )}
          </span>
        </div>

        {/* WhatsApp Support Button */}
        <a
          href="https://wa.me/8801788326333"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors text-xs font-medium"
          title="WhatsApp Support: 01788326333"
        >
          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="hidden 2xl:inline">01788326333</span>
        </a>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="w-9 h-9 rounded-lg hover:bg-[#F5F3FF] flex items-center justify-center transition-colors text-[#475569] hover:text-[#7C3AED] relative shrink-0"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-600 rounded-full" />
        </button>

        {/* User Profile Pill */}
        <div
          title={user ? `${user.name} (${user.roleLabel})` : 'Administrator'}
          className="hidden sm:flex items-center gap-2 pl-2 pr-3 py-1 rounded-lg bg-[#F5F3FF] border border-[#EDE9FE]"
        >
          <div className="w-7 h-7 rounded-full bg-[#7C3AED] flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold text-[#0F172A] max-w-[110px] truncate">
              {user?.roleLabel || 'Admin'}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          type="button"
          onClick={handleLogout}
          title="Logout"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-purple-500/20 text-xs font-semibold transition-colors duration-150 shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
