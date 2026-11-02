'use client';

import { useState } from 'react';
import { Bus, MapPin, Phone, Users, ShieldCheck, Plus, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface RouteData {
  id: string;
  name: string;
  nameBn: string;
  vehicleNo: string;
  driverName: string;
  driverPhone: string;
  capacity: number;
  enrolled: number;
  monthlyFee: number;
  pickupPoints: string[];
  departureTime: string;
  status: 'active' | 'maintenance';
}

const initialRoutes: RouteData[] = [
  {
    id: 'rt-01',
    name: 'Route 01: Mirpur - Agargaon - Dhanmondi',
    nameBn: 'রুট ০১: মিরপুর - আগারগাঁও - ধানমন্ডি',
    vehicleNo: 'ঢাকা মেট্রো-চ ১১-৪৫২১',
    driverName: 'মো. রফিকুল ইসলাম',
    driverPhone: '01712-345678',
    capacity: 45,
    enrolled: 42,
    monthlyFee: 2500,
    pickupPoints: ['মিরপুর ১০ গোলচত্বর', 'রোকেয়া সরণি', 'আগারগাঁও তালতলা', 'বিজয় সরণি', 'ধানমন্ডি ৩২'],
    departureTime: '06:45 AM',
    status: 'active',
  },
  {
    id: 'rt-02',
    name: 'Route 02: Uttara - Airport - Mohakhali',
    nameBn: 'রুট ০২: উত্তরা - এয়ারপোর্ট - মহাখালী',
    vehicleNo: 'ঢাকা মেট্রো-চ ১৫-৯৮২৩',
    driverName: 'মো. জাহাঙ্গীর আলম',
    driverPhone: '01819-876543',
    capacity: 40,
    enrolled: 38,
    monthlyFee: 3000,
    pickupPoints: ['উত্তরা হাউজবিল্ডিং', 'আজমপুর বাসস্ট্যান্ড', 'বিমানবন্দর গোলচত্বর', 'খিলক্ষেত', 'মহাখালী আমতলী'],
    departureTime: '06:30 AM',
    status: 'active',
  },
  {
    id: 'rt-03',
    name: 'Route 03: Mohammadpur - Shyamoli - Campus',
    nameBn: 'রুট ০৩: মোহাম্মদপুর - শ্যামলী - ক্যাম্পাস',
    vehicleNo: 'ঢাকা মেট্রো-চ ১৩-৬৭৮০',
    driverName: 'মো. আনোয়ার হোসেন',
    driverPhone: '01911-223344',
    capacity: 35,
    enrolled: 31,
    monthlyFee: 2000,
    pickupPoints: ['মোহাম্মদপুর টাউন হল', 'আসাদগেট', 'শ্যামলী স্কয়ার', 'টেকনিক্যাল মোড়'],
    departureTime: '07:00 AM',
    status: 'active',
  },
];

export default function TransportPage() {
  const { isSchool } = useEdition();
  const [routes, setRoutes] = useState<RouteData[]>(initialRoutes);
  const [filter, setFilter] = useState<'all' | 'active' | 'maintenance'>('all');

  const totalCapacity = routes.reduce((acc, r) => acc + r.capacity, 0);
  const totalEnrolled = routes.reduce((acc, r) => acc + r.enrolled, 0);
  const totalRevenue = routes.reduce((acc, r) => acc + (r.enrolled * r.monthlyFee), 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-label-sm font-semibold bg-purple-100 text-purple-700">
              School & College Edition
            </span>
            <span className="text-body-sm text-on-surface-variant">Fleet & Route Management</span>
          </div>
          <h1 className="text-headline-md font-display text-on-surface">
            Transport & Fleet Management <span className="font-bangla font-normal text-on-surface-variant text-title-lg">(পরিবহন ও বাস রুট ব্যবস্থাপনা)</span>
          </h1>
          <p className="text-body-sm text-on-surface-variant font-bn mt-1">
            শিক্ষার্থী স্কুল বাস রুট, পিকআপ স্টপ, ড্রাইভার তথ্য এবং মাসিক পরিবহন ফি নির্ধারণ।
          </p>
        </div>

        <button className="btn-primary self-start sm:self-auto flex items-center gap-2">
          <Plus className="w-4 h-4 shrink-0" />
          <span>Add New Bus Route (নতুন বাস রুট)</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-primary flex items-center justify-center shrink-0">
            <Bus className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Active Buses (বাস সংখ্যা)</span>
            <span className="text-headline-md font-bold text-on-surface">{routes.length} টি</span>
            <span className="text-label-sm text-emerald-600 block mt-0.5 font-bn">১০০% সচল ও লাইসেন্সপ্রাপ্ত</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Total Students (পরিবহন যাত্রী)</span>
            <span className="text-headline-md font-bold text-on-surface">{totalEnrolled} জন</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">মোট সিট {totalCapacity}</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Seat Occupancy (সিট পূর্ণতা)</span>
            <span className="text-headline-md font-bold text-on-surface">
              {Math.round((totalEnrolled / totalCapacity) * 100)}%
            </span>
            <span className="text-label-sm text-emerald-600 block mt-0.5 font-bn">অনুকূল আসন বণ্টন</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Monthly Billing (মাসিক ফি ভলিউম)</span>
            <span className="text-headline-md font-bold text-on-surface">৳ {totalRevenue.toLocaleString()}</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">বকেয়া ফি এসএমএস অটোমেশন</span>
          </div>
        </div>
      </div>

      {/* Routes Grid */}
      <div className="space-y-4">
        <h2 className="text-title-lg font-display text-on-surface font-bold">
          School Bus Routes & Pickup Schedule <span className="font-bangla font-normal text-body-md text-on-surface-variant">(সক্রিয় রুট ও সময়সূচি)</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {routes.map((route) => (
            <div key={route.id} className="card flex flex-col justify-between hover:shadow-card-hover transition-all">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-title-md font-display font-bold text-on-surface">{route.name}</h3>
                    <p className="text-body-sm font-bangla text-on-surface-variant mt-0.5">{route.nameBn}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 shrink-0">
                    {route.departureTime}
                  </span>
                </div>

                <div className="bg-surface-container-low p-3.5 rounded-xl space-y-2 text-body-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Vehicle No:</span>
                    <span className="font-semibold text-on-surface font-bn">{route.vehicleNo}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Driver / চালক:</span>
                    <span className="font-semibold text-on-surface font-bn">{route.driverName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Driver Contact:</span>
                    <a href={`tel:${route.driverPhone}`} className="text-primary font-medium hover:underline flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{route.driverPhone}</span>
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-on-surface-variant">Monthly Fee:</span>
                    <span className="font-bold text-primary">৳ {route.monthlyFee} / মাস</span>
                  </div>
                </div>

                {/* Seat Capacity Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-body-xs font-medium">
                    <span className="text-on-surface-variant">আসন পূর্ণতা ({route.enrolled}/{route.capacity})</span>
                    <span className="text-primary font-bold">{Math.round((route.enrolled / route.capacity) * 100)}%</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-300"
                      style={{ width: `${(route.enrolled / route.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Pickup Stops List */}
                <div className="space-y-1.5">
                  <span className="text-label-sm font-display font-semibold text-on-surface block">
                    Pickup Points (স্টপেজসমূহ):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {route.pickupPoints.map((point, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface text-[12px] font-bangla"
                      >
                        <MapPin className="w-3 h-3 text-primary shrink-0" />
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between">
                <button className="btn-secondary text-body-sm py-1.5 px-3">
                  Assign Students (ছাত্র বরাদ্দ)
                </button>
                <button className="btn-primary text-body-sm py-1.5 px-3">
                  View Pass List (তালিকা)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
