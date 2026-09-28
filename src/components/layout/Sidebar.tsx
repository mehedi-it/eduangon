'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  School,
  Building2,
  BookMarked,
  Target,
  MessageCircle,
  X,
  ChevronDown,
  LogOut,
} from 'lucide-react';
import { useSidebarStore } from '@/lib/sidebarStore';
import { useEdition } from '@/context/EditionContext';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isOpen, close } = useSidebarStore();
  const { edition, setEdition, editionConfig } = useEdition();
  const { user, logout } = useAuth();
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);

  const editionIcons = {
    school: Building2,
    madrasa: BookMarked,
    coaching: Target,
  };

  const EditionIcon = editionIcons[edition] || School;

  const handleLogout = () => {
    logout();
    if (isOpen) close();
    router.replace('/');
  };

  const renderContent = (isMobile = false) => (
    <div className="flex flex-col h-full">
      {/* Brand Logo & Mobile Close */}
      <div className="px-5 mb-3 flex items-center justify-between">
        <Link
          href="/dashboard"
          onClick={() => isMobile && close()}
          className="flex items-center gap-2.5"
        >
          <div className="w-10 h-10 rounded-lg bg-[#7C3AED] flex items-center justify-center text-white shadow-sm shrink-0">
            <EditionIcon className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg text-[#0F172A] font-bold leading-none">EduAngon</span>
            <span className="text-xs text-[#475569] font-bangla mt-0.5">{editionConfig.nameBn}</span>
          </div>
        </Link>
        {isMobile && (
          <button
            onClick={close}
            aria-label="Close mobile navigation"
            className="p-1.5 rounded-lg text-[#475569] hover:bg-[#F5F3FF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Interactive Edition Switcher Badge */}
      <div className="px-5 mb-3 relative">
        <button
          onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#EDE9FE] text-[#7C3AED] text-xs font-semibold transition-colors"
        >
          <span className="truncate">{editionConfig.badge}</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isSwitcherOpen ? 'rotate-180' : ''}`} />
        </button>

        {isSwitcherOpen && (
          <div className="absolute left-5 right-5 top-11 mt-1 bg-white rounded-xl shadow-lg border border-[#E2E8F0] p-1.5 z-50 flex flex-col gap-1">
            <button
              onClick={() => {
                setEdition('school');
                setIsSwitcherOpen(false);
              }}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-sm transition-colors ${
                edition === 'school' ? 'bg-[#7C3AED] text-white font-medium' : 'hover:bg-[#F5F3FF] text-[#0F172A]'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">School & College</span>
                <span className="text-[11px] opacity-80 font-bangla">স্কুল ও কলেজ</span>
              </div>
            </button>
            <button
              onClick={() => {
                setEdition('madrasa');
                setIsSwitcherOpen(false);
              }}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-sm transition-colors ${
                edition === 'madrasa' ? 'bg-[#7C3AED] text-white font-medium' : 'hover:bg-[#F5F3FF] text-[#0F172A]'
              }`}
            >
              <BookMarked className="w-4 h-4 shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">Madrasa & Residential</span>
                <span className="text-[11px] opacity-80 font-bangla">মাদরাসা ও আবাসিক</span>
              </div>
            </button>
            <button
              onClick={() => {
                setEdition('coaching');
                setIsSwitcherOpen(false);
              }}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-sm transition-colors ${
                edition === 'coaching' ? 'bg-[#7C3AED] text-white font-medium' : 'hover:bg-[#F5F3FF] text-[#0F172A]'
              }`}
            >
              <Target className="w-4 h-4 shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs font-semibold leading-tight">Coaching & Admission</span>
                <span className="text-[11px] opacity-80 font-bangla">কোচিং ও ভর্তি</span>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Nav Items (Strictly Isolated to Active Edition) */}
      <nav className="flex-1 px-3 flex flex-col gap-0.5 overflow-y-auto">
        {editionConfig.navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => isMobile && close()}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 group ${
                isActive
                  ? 'bg-[#7C3AED] text-white shadow-sm font-semibold'
                  : 'text-[#475569] hover:bg-[#F5F3FF] hover:text-[#7C3AED]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#7C3AED]'
                  }`}
                />
                <div className="flex flex-col truncate">
                  <span className="truncate leading-snug">{item.label}</span>
                  <span
                    className={`text-[11px] font-bangla leading-tight truncate ${
                      isActive ? 'text-white/85' : 'text-[#64748B]'
                    }`}
                  >
                    {item.labelBn}
                  </span>
                </div>
              </div>
              {item.badge && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#EDE9FE] text-[#6D28D9] font-bold uppercase tracking-wider">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User & Tech Partner Branding */}
      <div className="p-4 mt-auto border-t border-[#E2E8F0] space-y-2.5">
        {user && (
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F172A] truncate">{user.roleLabel}</p>
              <p className="text-[11px] text-[#475569] truncate">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              aria-label="Sign Out"
              className="p-1.5 rounded-lg text-[#475569] hover:bg-red-50 hover:text-red-600 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="bg-[#F5F3FF] p-3 rounded-xl border border-[#EDE9FE] flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#7C3AED] uppercase tracking-wider">
              Mehedi IT Solution
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <a
            href="https://mehediit.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#475569] hover:text-[#7C3AED] transition-colors hover:underline"
          >
            mehediit.com
          </a>
          <a
            href="https://wa.me/8801788326333"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-emerald-700 flex items-center gap-1 hover:underline"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>01788326333</span>
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-[#E2E8F0] flex-col py-4 z-40">
        {renderContent(false)}
      </aside>

      {/* Mobile Slide-Over Drawer with Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={close}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile Navigation"
            className="fixed top-0 bottom-0 left-0 w-72 max-w-[85vw] bg-white border-r border-[#E2E8F0] shadow-xl flex flex-col py-4 z-50"
          >
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
