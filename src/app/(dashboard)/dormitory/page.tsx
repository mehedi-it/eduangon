'use client';

import { useState } from 'react';
import { Bed, Building2, User, Phone, Plus, CheckCircle2, AlertCircle, Shield, DoorOpen, Users } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

interface HujraRoom {
  id: string;
  roomNo: string;
  roomNameBn: string;
  building: string;
  floor: number;
  totalBeds: number;
  occupiedBeds: number;
  wardenName: string;
  wardenPhone: string;
  boarders: {
    bedNo: string;
    studentName: string;
    studentNameBn: string;
    studentId: string;
    marhala: string;
  }[];
}

const initialHujras: HujraRoom[] = [
  {
    id: 'huj-101',
    roomNo: 'Hujra 101',
    roomNameBn: 'হুজরা ১০১ (দারুল আরকাম)',
    building: 'Darul Arqam Residential Hall',
    floor: 1,
    totalBeds: 8,
    occupiedBeds: 8,
    wardenName: 'মাওলানা ক্বারী হাবিবুল্লাহ',
    wardenPhone: '01711-223344',
    boarders: [
      { bedNo: 'Bed 101-A', studentName: 'Abdullah Al Mahmud', studentNameBn: 'আব্দুল্লাহ আল মাহমুদ', studentId: 'MAD-2026-001', marhala: 'Hifz Sabaq' },
      { bedNo: 'Bed 101-B', studentName: 'Tawhidul Islam', studentNameBn: 'তৌহিদুল ইসলাম', studentId: 'MAD-2026-002', marhala: 'Hifz Sabqi' },
      { bedNo: 'Bed 101-C', studentName: 'Salman Farsi', studentNameBn: 'সালমান ফারসী', studentId: 'MAD-2026-003', marhala: 'Hifz Manzil' },
      { bedNo: 'Bed 101-D', studentName: 'Zubair Hossain', studentNameBn: 'জুবায়ের হোসেন', studentId: 'MAD-2026-004', marhala: 'Hifz Sabaq' },
    ],
  },
  {
    id: 'huj-102',
    roomNo: 'Hujra 102',
    roomNameBn: 'হুজরা ১০২ (দারুল আরকাম)',
    building: 'Darul Arqam Residential Hall',
    floor: 1,
    totalBeds: 8,
    occupiedBeds: 6,
    wardenName: 'মাওলানা ক্বারী হাবিবুল্লাহ',
    wardenPhone: '01711-223344',
    boarders: [
      { bedNo: 'Bed 102-A', studentName: 'Muhammad Huzaifa', studentNameBn: 'মুহাম্মদ হুযাইফা', studentId: 'MAD-2026-005', marhala: 'Kitab Mishkat' },
      { bedNo: 'Bed 102-B', studentName: 'Anas Ibn Malik', studentNameBn: 'আনাস ইবনে মালিক', studentId: 'MAD-2026-006', marhala: 'Kitab Jalalayn' },
    ],
  },
  {
    id: 'huj-201',
    roomNo: 'Hujra 201',
    roomNameBn: 'হুজরা ২০১ (দারুল হাদিস ভবন)',
    building: 'Darul Hadith Residential Hall',
    floor: 2,
    totalBeds: 10,
    occupiedBeds: 9,
    wardenName: 'মুফতী মাহমুদ হাসান',
    wardenPhone: '01819-776655',
    boarders: [
      { bedNo: 'Bed 201-A', studentName: 'Saad Bin Abi Waqqas', studentNameBn: 'সাআদ বিন আবি ওয়াক্কাস', studentId: 'MAD-2026-007', marhala: 'Dawra-e-Hadith' },
    ],
  },
];

export default function DormitoryPage() {
  const { tenant } = useEdition();
  const [hujras, setHujras] = useState<HujraRoom[]>(initialHujras);
  const [selectedHujra, setSelectedHujra] = useState<HujraRoom>(initialHujras[0]);

  const totalCapacity = hujras.reduce((acc, h) => acc + h.totalBeds, 0);
  const totalOccupied = hujras.reduce((acc, h) => acc + h.occupiedBeds, 0);
  const totalVacant = totalCapacity - totalOccupied;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-label-sm font-semibold bg-emerald-100 text-emerald-800">
              Madrasa & Residential Edition
            </span>
            <span className="text-body-sm text-on-surface-variant">Hostel & Hujra Management</span>
          </div>
          <h1 className="text-headline-md font-display text-on-surface">
            Abashik Dormitory & Hujra Allocation <span className="font-bangla font-normal text-on-surface-variant text-title-lg">(আবাসিক হুজরা ও বেড বণ্টন)</span>
          </h1>
          <p className="text-body-sm text-on-surface-variant font-bn mt-1">
            আবাসিক ছাত্রাবাসের ভবন, ফ্লোর, হুজরা নম্বর, বেড বরাদ্দ এবং নিগরান উস্তাদ তত্ত্বাবধান।
          </p>
        </div>

        <button className="btn-primary self-start sm:self-auto flex items-center gap-2">
          <Plus className="w-4 h-4 shrink-0" />
          <span>Allocate Bed to Talib (নতুন বেড বরাদ্দ)</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 text-primary flex items-center justify-center shrink-0">
            <DoorOpen className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Total Hujras (মোট হুজরা)</span>
            <span className="text-headline-md font-bold text-on-surface">{hujras.length} টি</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">২টি আবাসিক ভবন</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <Bed className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Total Capacity (মোট বেড)</span>
            <span className="text-headline-md font-bold text-on-surface">{totalCapacity} টি</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">আবাসিক ধারণক্ষমতা</span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Active Boarders (আবাসিক ছাত্র)</span>
            <span className="text-headline-md font-bold text-on-surface">{totalOccupied} জন</span>
            <span className="text-label-sm text-emerald-600 block mt-0.5 font-bn">
              {Math.round((totalOccupied / totalCapacity) * 100)}% আসন পূর্ণ
            </span>
          </div>
        </div>

        <div className="card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant font-medium block">Vacant Beds (ফাঁকা আসন)</span>
            <span className="text-headline-md font-bold text-amber-700">{totalVacant} টি</span>
            <span className="text-label-sm text-on-surface-variant block mt-0.5 font-bn">নতুন ছাত্রের জন্য প্রস্তুত</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Hujra Cards & Selected Room Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Hujra Cards */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-title-md font-display font-bold text-on-surface">
            Residential Rooms & Occupancy <span className="font-bangla font-normal text-body-sm text-on-surface-variant">(হুজরা তালিকা)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {hujras.map((hujra) => {
              const isSelected = selectedHujra.id === hujra.id;
              const isFull = hujra.occupiedBeds >= hujra.totalBeds;

              return (
                <div
                  key={hujra.id}
                  onClick={() => setSelectedHujra(hujra)}
                  className={`card cursor-pointer transition-all duration-200 border-2 ${
                    isSelected ? 'border-primary bg-purple-50/40 shadow-card-hover' : 'border-transparent hover:border-surface-container'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-label-sm font-bold text-primary uppercase tracking-wider">{hujra.roomNo}</span>
                      <h3 className="text-body-md font-bold text-on-surface font-bn">{hujra.roomNameBn}</h3>
                      <p className="text-[12px] text-on-surface-variant">{hujra.building} • Floor {hujra.floor}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      isFull ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {isFull ? 'Full (পূর্ণ)' : `${hujra.totalBeds - hujra.occupiedBeds} Available`}
                    </span>
                  </div>

                  {/* Bed Progress Bar */}
                  <div className="my-3 space-y-1">
                    <div className="flex justify-between text-body-xs font-medium">
                      <span className="text-on-surface-variant">আসন পূর্ণতা ({hujra.occupiedBeds}/{hujra.totalBeds})</span>
                      <span className="text-primary font-bold">{Math.round((hujra.occupiedBeds / hujra.totalBeds) * 100)}%</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${isFull ? 'bg-amber-600' : 'bg-primary'}`}
                        style={{ width: `${(hujra.occupiedBeds / hujra.totalBeds) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-surface-container/60 flex items-center justify-between text-body-xs text-on-surface-variant">
                    <span className="flex items-center gap-1 font-bn">
                      <Shield className="w-3.5 h-3.5 text-primary" />
                      {hujra.wardenName}
                    </span>
                    <a href={`tel:${hujra.wardenPhone}`} className="text-primary hover:underline flex items-center gap-0.5">
                      <Phone className="w-3 h-3" />
                      <span>{hujra.wardenPhone}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Hujra Boarder Roster */}
        <div className="lg:col-span-5">
          <div className="card space-y-4">
            <div className="flex items-center justify-between border-b border-surface-container pb-3">
              <div>
                <h3 className="text-title-md font-display font-bold text-on-surface">{selectedHujra.roomNo} Roster</h3>
                <p className="text-body-xs font-bangla text-on-surface-variant">{selectedHujra.roomNameBn} • বোর্ডারের তালিকা</p>
              </div>
              <span className="badge-primary">
                {selectedHujra.occupiedBeds} / {selectedHujra.totalBeds} Beds
              </span>
            </div>

            {/* Warden Details Card */}
            <div className="bg-surface-container-low p-3.5 rounded-xl border border-surface-container flex items-center justify-between">
              <div>
                <span className="text-label-sm text-outline uppercase block">নিগরান উস্তাদ (Night Warden)</span>
                <span className="text-body-sm font-bold text-on-surface font-bn">{selectedHujra.wardenName}</span>
              </div>
              <a
                href={`tel:${selectedHujra.wardenPhone}`}
                className="btn-secondary py-1 px-2.5 text-xs flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-600" />
                <span>Call Warden</span>
              </a>
            </div>

            {/* Boarders Roster Table */}
            <div className="space-y-2">
              <span className="text-label-sm font-semibold text-on-surface block">
                Allocated Students (বরাদ্দকৃত তালাবা):
              </span>
              <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                {selectedHujra.boarders.map((b, idx) => (
                  <div key={idx} className="p-3 bg-surface-container-low rounded-xl border border-surface-container flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-primary font-mono">{b.bedNo}</span>
                        <span className="text-body-sm font-bold text-on-surface font-bn">{b.studentNameBn}</span>
                      </div>
                      <p className="text-[11px] text-on-surface-variant font-sans">{b.studentName} • {b.studentId}</p>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-medium">
                      {b.marhala}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn-primary w-full text-center">
              Assign New Talib to Vacant Bed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
