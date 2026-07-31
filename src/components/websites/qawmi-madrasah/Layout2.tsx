'use client';

import React from 'react';
import {
  HeartHandshake,
  Bed,
  UtensilsCrossed,
  BookOpen,
  BarChart3,
  Award,
  ShieldCheck,
} from 'lucide-react';
import {
  WebsiteTemplateProps,
  EduAngonFooter,
  MobileMenuDrawer,
  BkashDonationWidget,
} from '../WebsiteShared';

export default function QawmiMadrasahLayout2({ config }: WebsiteTemplateProps) {
  const instName = config.institution_name || 'Jamia Islamia Darul Uloom Madrasa & Yateemkhana';
  const instNameBn = config.institution_name_bn || 'জামিয়া ইসলামিয়া দারুল উলূম মাদরাসা ও এতিমখানা';

  const navLinks = [
    { label: 'Lillah & Zakat', href: '#payment' },
    { label: 'Abashik & Mess', href: '#abashik' },
    { label: 'Transparency Log', href: '#transparency' },
    { label: 'Benefactors', href: '#donors' },
  ];

  const expenses = [
    { title: 'Daily Bazaar Stock', amount: '৳ 27,940 / day', desc: 'Miniket rice, chicken, rui fish & fresh vegetables for 620 boarders.' },
    { title: 'Orphan Student Support', amount: '142 Yateem Students', desc: '100% free lodging, 3-time Khana, Kitab set, and Eid clothing.' },
    { title: 'Abashik Hostel & Dormitory', amount: '24 Hujra Rooms', desc: '24/7 Warden supervision, clean water & solar backup.' },
  ];

  const benefactors = [
    { name: 'Al-Hajj Abdul Malek', role: 'Patron • Dhaka', note: 'Sponsored 15 Hifz Boarders' },
    { name: 'Barrister Shafique Ahmed', role: 'Life Member', note: 'Annual Zakat Fund Contributor' },
    { name: 'Begum Rokeya Khan', role: 'Well-Wisher', note: 'Lillah Khana Mess Sponsor' },
    { name: 'Engr. Mostafa Kamal', role: 'Patron • Chattogram', note: 'Dormitory Building Support' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#6D28D9] text-white flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-base sm:text-lg text-[#150A29] block leading-tight">{instName}</span>
              <span className="font-bn text-xs text-[#6D28D9]">{instNameBn} — লিল্লাহ বোর্ডিং ও যাকাত</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-[#F3E8FF] hover:text-[#6D28D9]">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href="#payment" className="hidden sm:inline-flex px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold">
              Donate Zakat / Lillah
            </a>
            <MobileMenuDrawer links={navLinks} ctaLabel="Donate Now" ctaHref="#payment" />
          </div>
        </div>
      </nav>

      {/* Hero + Instant Donation Box */}
      <section className="bg-gradient-to-br from-[#150A29] via-[#2E1065] to-[#6D28D9] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-300" /> 100% Shariah-Compliant Zakat &amp; Lillah Transparency
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
              Preserving Authentic Islamic Knowledge &amp; Caring for Yateem Students
            </h1>
            <p className="font-bn text-base text-purple-200 leading-relaxed">
              এতিম ও লিল্লাহ বোর্ডিংয়ের ৬২০ জন আবাসিক শিক্ষার্থীর থাকা-খাওয়া ও দ্বীনি শিক্ষার স্বচ্ছ তহবিল পোর্টাল।
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white/10 text-center">
                <p className="text-xl font-black text-[#FF8C4B]">৳8.45L</p>
                <p className="text-[11px] text-purple-100">Monthly Zakat</p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center">
                <p className="text-xl font-black text-emerald-300">142</p>
                <p className="text-[11px] text-purple-100">Yateem Boarders</p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center">
                <p className="text-xl font-black text-white">1,860</p>
                <p className="text-[11px] text-purple-100">Daily Meals</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 text-[#150A29]">
            <BkashDonationWidget
              tenantId={config.tenant_id}
              mode="lillah"
              title="Instant Zakat, Sadaqah & Qurbani Donation Box"
              titleBn="তাৎক্ষণিক যাকাত, সদকা ও লিল্লাহ অনুদান"
            />
          </div>
        </div>
      </section>

      {/* Abashik, Khana Mess & Departments */}
      <section id="abashik" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-center text-[#150A29] mb-10">
          Abashik, Khana Mess &amp; Departments
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
            <Bed className="w-8 h-8 text-[#6D28D9] mb-3" />
            <h3 className="font-bold text-lg mb-1">Abashik Hostel &amp; Dormitory</h3>
            <p className="text-sm text-slate-600">24 structured Hujra rooms with dedicated night wardens and medical care.</p>
          </div>
          <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
            <UtensilsCrossed className="w-8 h-8 text-[#6D28D9] mb-3" />
            <h3 className="font-bold text-lg mb-1">Lillah Khana Mess</h3>
            <p className="text-sm text-slate-600">Hygienic 3-time nutritious meals audited daily with live bazar ledger.</p>
          </div>
          <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
            <BookOpen className="w-8 h-8 text-[#6D28D9] mb-3" />
            <h3 className="font-bold text-lg mb-1">Kitab &amp; Hifz Department</h3>
            <p className="text-sm text-slate-600">Befaq-aligned Dars-e-Nizami &amp; Hifzul Quran memorization program.</p>
          </div>
        </div>
      </section>

      {/* Live Financial Transparency */}
      <section id="transparency" className="py-16 bg-[#f4f3f8] border-y border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-[#6D28D9]" />
            <h2 className="font-display font-bold text-2xl text-[#150A29]">
              Residential Lillah Boarding &amp; Meal Expenses
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {expenses.map((e) => (
              <div key={e.title} className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
                <h3 className="font-bold text-base text-[#150A29]">{e.title}</h3>
                <p className="text-xl font-black text-[#6D28D9] my-2">{e.amount}</p>
                <p className="text-xs text-slate-600">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefactors */}
      <section id="donors" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-2xl text-center text-[#150A29] mb-10">
          Top Benefactors &amp; Patrons
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefactors.map((b) => (
            <div key={b.name} className="bg-white rounded-2xl border border-purple-100 p-5 text-center shadow-sm">
              <Award className="w-8 h-8 text-[#6D28D9] mx-auto mb-2" />
              <h3 className="font-bold text-sm text-[#150A29]">{b.name}</h3>
              <p className="text-xs text-[#6D28D9] font-medium">{b.role}</p>
              <p className="text-xs text-slate-500 mt-1">{b.note}</p>
            </div>
          ))}
        </div>
      </section>

      <EduAngonFooter
        institutionName={instName}
        institutionNameBn={instNameBn}
        address={config.address}
        hotline={config.hotline}
        email={config.email}
      />
    </div>
  );
}
