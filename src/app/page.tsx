'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  GraduationCap,
  Lock,
  Mail,
  LogIn,
  ShieldCheck,
  BookOpen,
  Wallet,
  Building2,
  BookMarked,
  Target,
  Phone,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import { useAuth, DEMO_USERS, UserRole } from '@/context/AuthContext';
import { useEdition } from '@/context/EditionContext';
import { Edition } from '@/lib/editions';

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isInitialized, loginWithCredentials, loginWithRole } = useAuth();
  const { edition, setEdition } = useEdition();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isInitialized, isAuthenticated, router]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    const result = loginWithCredentials(identifier, password);
    if (!result.ok) {
      setError(result.error || 'Invalid credentials.');
      setIsSubmitting(false);
      return;
    }
    router.replace('/dashboard');
  };

  const handleDemoLogin = (role: UserRole) => {
    setError('');
    setIsSubmitting(true);
    loginWithRole(role);
    router.replace('/dashboard');
  };

  const editions: { id: Edition; label: string; labelBn: string; icon: typeof Building2 }[] = [
    { id: 'school', label: 'School & College', labelBn: 'স্কুল ও কলেজ', icon: Building2 },
    { id: 'madrasa', label: 'Madrasa & Hifz', labelBn: 'মাদরাসা ও হিফজ', icon: BookMarked },
    { id: 'coaching', label: 'Coaching & Batch', labelBn: 'কোচিং ও ব্যাচ', icon: Target },
  ];

  const demoRoles: {
    role: UserRole;
    title: string;
    titleBn: string;
    subtitle: string;
    icon: typeof ShieldCheck;
  }[] = [
    {
      role: 'principal',
      title: 'Principal / Admin',
      titleBn: 'অধ্যক্ষ / অ্যাডমিন',
      subtitle: DEMO_USERS.principal.email,
      icon: ShieldCheck,
    },
    {
      role: 'teacher',
      title: 'Teacher / Faculty',
      titleBn: 'শিক্ষক / উস্তাদ',
      subtitle: DEMO_USERS.teacher.email,
      icon: BookOpen,
    },
    {
      role: 'accountant',
      title: 'Accountant / Staff',
      titleBn: 'হিসাবরক্ষক / স্টাফ',
      subtitle: DEMO_USERS.accountant.email,
      icon: Wallet,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between">
      {/* Top Sticky Brand Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#7C3AED] flex items-center justify-center shadow-sm shrink-0">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-lg text-[#0F172A] tracking-tight">Mehedi IT Solution</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F5F3FF] border border-[#EDE9FE] text-[#7C3AED] text-xs font-semibold">
              EduAngon <span className="font-bangla ml-1">(এডুঅঙ্গন)</span>
            </span>
          </div>
        </div>

        <a
          href="https://wa.me/8801788326333"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium transition-colors duration-150"
        >
          <Phone className="w-4 h-4 text-[#7C3AED] shrink-0" />
          <span className="hidden sm:inline">Hotline: 01788326333</span>
          <span className="sm:hidden">01788326333</span>
        </a>
      </header>

      {/* Main Centered Split Login Card */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-5xl bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Panel: Brand & 1-Click HR Demo Access */}
          <div className="lg:col-span-5 bg-[#F5F3FF] border-b lg:border-b-0 lg:border-r border-[#E2E8F0] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#EDE9FE] text-[#7C3AED] text-xs font-semibold mb-4">
                <span>Mehedi IT Solution</span>
                <span>•</span>
                <span className="font-bangla">এডুঅঙ্গন ইআরপি</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-snug">
                EduAngon Educational ERP
              </h1>
              <p className="text-base text-[#475569] mt-2 font-bangla leading-relaxed">
                স্কুল, কলেজ, মাদরাসা ও কোচিং সেন্টারের জন্য সমন্বিত ডিজিটাল অটোমেশন প্ল্যাটফর্ম।
              </p>

              {/* Institution Stream Selector */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2.5">
                  Active Institution Stream
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {editions.map((ed) => {
                    const Icon = ed.icon;
                    const active = edition === ed.id;
                    return (
                      <button
                        key={ed.id}
                        type="button"
                        onClick={() => setEdition(ed.id)}
                        className={`flex flex-col items-center justify-center text-center p-2.5 rounded-lg border text-xs font-medium transition-colors duration-150 ${
                          active
                            ? 'bg-[#7C3AED] border-[#7C3AED] text-white shadow-sm'
                            : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#7C3AED]/40 hover:text-[#0F172A]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 mb-1 ${active ? 'text-white' : 'text-[#7C3AED]'}`} />
                        <span className="leading-tight font-semibold">{ed.label.split(' ')[0]}</span>
                        <span className={`text-[11px] font-bangla mt-0.5 ${active ? 'text-white/90' : 'text-[#475569]'}`}>
                          {ed.labelBn.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-2.5 pt-4 border-t border-[#EDE9FE]">
              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span className="font-bangla">বায়োমেট্রিক উপস্থিতি, ফি আদায় ও হিফয লগ</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span className="font-bangla">ডিজিটাল আইডি কার্ড, অ্যাডমিট ও ওএমআর রেজাল্ট</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#475569]">
                <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span>Cloudflare Edge & D1 Serverless Architecture</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Sign In Form + 1-Click HR Demo Role Buttons */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">Sign in to your account</h2>
              <p className="text-base text-[#475569] mt-1 font-bangla">
                ড্যাশবোর্ডে প্রবেশ করতে আপনার অ্যাকাউন্ট তথ্য দিন অথবা ১-ক্লিক ডেমো রোল ব্যবহার করুন।
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label htmlFor="login-identifier" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  Email or Username
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-identifier"
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="principal@eduangon.com"
                    autoComplete="username"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-150"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="login-password" className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full pl-10 pr-11 py-2.5 bg-white border border-slate-300 rounded-lg text-base text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-150"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0F172A] p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold text-base rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors duration-150 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to EduAngon</span>
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#E2E8F0]" />
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wider">
                <span className="bg-white px-3 text-[#475569] font-semibold">
                  1-Click HR Demo Role Login
                </span>
              </div>
            </div>

            {/* 1-Click Demo Role Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {demoRoles.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.role}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleDemoLogin(item.role)}
                    className="flex flex-col items-start p-3.5 rounded-lg bg-white border border-slate-300 text-left hover:bg-[#F5F3FF] hover:border-[#7C3AED] focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-colors duration-150 group"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-7 h-7 rounded-lg bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center shrink-0 group-hover:bg-[#7C3AED] group-hover:text-white transition-colors duration-150">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold text-[#0F172A] leading-tight">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-xs font-bangla text-[#475569]">{item.titleBn}</span>
                    <span className="text-[11px] text-[#64748B] mt-1 truncate w-full">{item.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Unified Footer Credit */}
      <footer className="bg-white border-t border-[#E2E8F0] px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-[#475569]">
          <p className="text-center sm:text-left">
            Powered by{' '}
            <a
              href="https://mehediit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C3AED] font-semibold hover:underline"
            >
              Mehedi IT Solution (mehediit.com)
            </a>{' '}
            | Hotline:{' '}
            <a href="tel:01788326333" className="text-[#0F172A] font-semibold hover:text-[#7C3AED]">
              01788326333
            </a>
          </p>
          <span className="text-xs text-[#64748B]">© 2026 EduAngon (এডুঅঙ্গন). All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
}
