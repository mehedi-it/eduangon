'use client';

import { useState } from 'react';
import { Calendar, UserCheck, Clock, CheckCircle2, AlertCircle, Building, User } from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

type RoutinePeriod = {
  subject: string;
  subjectBn: string;
  teacher: string;
  room: string;
  isProxy?: boolean;
  color: string;
};

const schoolSchedule: Record<string, RoutinePeriod[]> = {
  'Sunday (রবিবার)': [
    { subject: 'Bangla 1st Paper', subjectBn: 'বাংলা ১ম পত্র', teacher: 'Md. Rafiqul Islam', room: 'Room 301', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'English 1st Paper', subjectBn: 'ইংরেজি ১ম পত্র', teacher: 'Tanvir Ahmed', room: 'Room 301', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Higher Mathematics', subjectBn: 'উচ্চতর গণিত', teacher: 'Ziaur Rahman', room: 'Room 301', isProxy: true, color: 'bg-amber-100 text-amber-900' },
    { subject: 'Physics (পদার্থবিজ্ঞান)', subjectBn: 'পদার্থবিজ্ঞান', teacher: 'Dr. Mahmudul Hasan', room: 'Science Lab 1', color: 'bg-purple-100 text-purple-900' },
    { subject: 'ICT (তথ্যপ্রযুক্তি)', subjectBn: 'তথ্য ও যোগাযোগ প্রযুক্তি', teacher: 'Farhan Sir', room: 'Computer Lab', color: 'bg-teal-100 text-teal-900' },
  ],
  'Monday (সোমবার)': [
    { subject: 'Chemistry (রসায়ন)', subjectBn: 'রসায়ন বিজ্ঞান', teacher: 'Farhana Khanom', room: 'Science Lab 2', color: 'bg-purple-100 text-purple-900' },
    { subject: 'General Mathematics', subjectBn: 'সাধারণ গণিত', teacher: 'Ziaur Rahman', room: 'Room 301', color: 'bg-amber-100 text-amber-900' },
    { subject: 'English 2nd Paper', subjectBn: 'ইংরেজি ২য় পত্র', teacher: 'Tanvir Ahmed', room: 'Room 301', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Biology (জীববিজ্ঞান)', subjectBn: 'জীববিজ্ঞান', teacher: 'Dr. Mahmudul Hasan', room: 'Science Lab 1', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Bangladesh & Global', subjectBn: 'বাংলাদেশ ও বিশ্বপরিচয়', teacher: 'Md. Rafiqul Islam', room: 'Room 301', color: 'bg-blue-100 text-blue-900' },
  ],
  'Tuesday (মঙ্গলবার)': [
    { subject: 'Physics Lab', subjectBn: 'পদার্থ ব্যবহারিক', teacher: 'Dr. Mahmudul Hasan', room: 'Lab 1', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Bangla 2nd Paper', subjectBn: 'বাংলা ২য় পত্র', teacher: 'Md. Rafiqul Islam', room: 'Room 301', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Higher Mathematics', subjectBn: 'উচ্চতর গণিত', teacher: 'Ziaur Rahman', room: 'Room 301', color: 'bg-amber-100 text-amber-900' },
    { subject: 'Chemistry Lab', subjectBn: 'রসায়ন ব্যবহারিক', teacher: 'Farhana Khanom', room: 'Lab 2', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Physical Education', subjectBn: 'শারীরিক শিক্ষা', teacher: 'Coach Selim', room: 'Playground', color: 'bg-teal-100 text-teal-900' },
  ],
  'Wednesday (বুধবার)': [
    { subject: 'General Mathematics', subjectBn: 'সাধারণ গণিত', teacher: 'Ziaur Rahman', room: 'Room 301', color: 'bg-amber-100 text-amber-900' },
    { subject: 'English 1st Paper', subjectBn: 'ইংরেজি ১ম পত্র', teacher: 'Tanvir Ahmed', room: 'Room 301', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Biology Lab', subjectBn: 'জীববিজ্ঞান ব্যবহারিক', teacher: 'Dr. Mahmudul Hasan', room: 'Lab 1', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Bangla 1st Paper', subjectBn: 'বাংলা ১ম পত্র', teacher: 'Md. Rafiqul Islam', room: 'Room 301', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'ICT Practical', subjectBn: 'আইসিটি প্র্যাকটিক্যাল', teacher: 'Farhan Sir', room: 'Computer Lab', color: 'bg-teal-100 text-teal-900' },
  ],
  'Thursday (বৃহস্পতিবার)': [
    { subject: 'Weekly Model Test', subjectBn: 'সাপ্তাহিক মূল্যায়ন পরীক্ষা', teacher: 'Invigilator Panel', room: 'Auditorium', color: 'bg-rose-100 text-rose-900' },
    { subject: 'English Grammar Review', subjectBn: 'ইংরেজি রিভিউ', teacher: 'Tanvir Ahmed', room: 'Room 301', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Math Doubt Solving', subjectBn: 'গণিত সমস্যা সমাধান', teacher: 'Ziaur Rahman', room: 'Room 301', color: 'bg-amber-100 text-amber-900' },
    { subject: 'Debate & Co-Curricular', subjectBn: 'বিতর্ক ও সহশিক্ষা', teacher: 'Cultural Club', room: 'Hall Room', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Weekend Advisory', subjectBn: 'ছুটির নোটিশ ও হোমওয়ার্ক', teacher: 'Class Teacher', room: 'Room 301', color: 'bg-slate-100 text-slate-900' },
  ],
};

const madrasaSchedule: Record<string, RoutinePeriod[]> = {
  'Saturday (শনিবার)': [
    { subject: 'Mishkat Sharif (Buyu)', subjectBn: 'মিশকাতুল মাসাবীহ (কিতাবুল বুয়ূ)', teacher: 'মুহতামিম মাওলানা আব্দুর রহমান', room: 'Dars Hall 1', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Usulush Shashi', subjectBn: 'উসূলে শাশী (ফিকহ নীতিশাস্ত্র)', teacher: 'মুফতী মাহমুদ হাসান', room: 'Dars Hall 1', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Jalalayn Sharif', subjectBn: 'তাফসীরে জালালাইন', teacher: 'মাওলানা তরিকুল ইসলাম', room: 'Dars Hall 1', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Kafiya (Arabic Syntax)', subjectBn: 'কাফিয়া (নাহু শাস্ত্র)', teacher: 'উস্তাদ ক্বারী জাকির', room: 'Dars Hall 1', isProxy: true, color: 'bg-amber-100 text-amber-900' },
    { subject: 'Quran Hifz Review', subjectBn: 'আমুক্তা / মানজিল তিলাওয়াত', teacher: 'হাফেজ জুবায়ের', room: 'Hifz Hall', color: 'bg-purple-100 text-purple-900' },
  ],
  'Sunday (রবিবার)': [
    { subject: 'Mishkat Sharif (Nikah)', subjectBn: 'মিশকাত শরীফ (কিতাবুন নিকাহ)', teacher: 'মাওলানা আব্দুর রহমান', room: 'Dars Hall 1', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Nurul Anwar (Usul Fiqh)', subjectBn: 'নূরুল আনওয়ার', teacher: 'মুফতী মাহমুদ হাসান', room: 'Dars Hall 1', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Mukhtasarul Quduri', subjectBn: 'মুখতাসারুল কুদূরী', teacher: 'মাওলানা তরিকুল ইসলাম', room: 'Dars Hall 1', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Arabic Balaghat (Balagha)', subjectBn: 'বালাগাত ও সাহিত্য', teacher: 'মাওলানা বশিরুল্লাহ', room: 'Dars Hall 1', color: 'bg-amber-100 text-amber-900' },
    { subject: 'Hifz Sabaq Sunani', subjectBn: 'হিফজ দৈনিক সবক', teacher: 'উস্তাদ ক্বারী জাকির', room: 'Hifz Hall', color: 'bg-purple-100 text-purple-900' },
  ],
  'Monday (সোমবার)': [
    { subject: 'Mishkat Sharif (Adab)', subjectBn: 'মিশকাত শরীফ (আদাবুল মুআশারাত)', teacher: 'মাওলানা আব্দুর রহমান', room: 'Dars Hall 1', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Mirqat (Mantiq Logic)', subjectBn: 'মিরকাত (যুক্তিবিদ্যা ও মানতিক)', teacher: 'মাওলানা তরিকুল ইসলাম', room: 'Dars Hall 1', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Siratun Nabi Studies', subjectBn: 'সীরাতুন নবী (সা.) ও ইতিহাস', teacher: 'মুফতী মাহমুদ হাসান', room: 'Dars Hall 1', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Tajweedul Quran Qirat', subjectBn: 'ইলমুত তাজবীদ ও ক্বিরাআত', teacher: 'ক্বারী হাবিবুল্লাহ', room: 'Mosque Hall', color: 'bg-teal-100 text-teal-900' },
    { subject: 'Fajr-to-Zuhr Sabaq', subjectBn: 'সবকী ও পেছনের পারা', teacher: 'উস্তাদ ক্বারী জাকির', room: 'Hifz Hall', color: 'bg-purple-100 text-purple-900' },
  ],
  'Tuesday (মঙ্গলবার)': [
    { subject: 'Sharhul Aqaid (Aqeedah)', subjectBn: 'শারহুল আকাইদ (ইসলামী আকিদা)', teacher: 'মাওলানা আব্দুর রহমান', room: 'Dars Hall 1', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Bidayatul Mubtadi Fiqh', subjectBn: 'হিদায়া ও কুদূরী গবেষণা', teacher: 'মুফতী মাহমুদ হাসান', room: 'Dars Hall 1', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Arabic Dars Composition', subjectBn: 'ইনশা ও আরবি সাহিত্য চর্চা', teacher: 'মাওলানা বশিরুল্লাহ', room: 'Dars Hall 1', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Hifz Murajaa Session', subjectBn: 'হিফজ মুরাজাআ ও হিফজ ক্লাস', teacher: 'ক্বারী হাবিবুল্লাহ', room: 'Hifz Hall', color: 'bg-amber-100 text-amber-900' },
    { subject: 'Hadith Memorization', subjectBn: 'হাদিস মুখস্থকরণ ও তরজমা', teacher: 'মাওলানা তরিকুল ইসলাম', room: 'Dars Hall 1', color: 'bg-purple-100 text-purple-900' },
  ],
  'Wednesday (বুধবার)': [
    { subject: 'Weekly Marhala Imtihan', subjectBn: 'সাপ্তাহিক মারহালা দরস পরীক্ষা', teacher: 'মুমতাহিন প্যানেল', room: 'Dars Hall 1', color: 'bg-rose-100 text-rose-900' },
    { subject: 'Tarbiyah & Islah Session', subjectBn: 'আখলাক ও আত্মশুদ্ধি মজলিস', teacher: 'মুহতামিম শায়খ', room: 'Main Mosque', color: 'bg-purple-100 text-purple-900' },
    { subject: 'Khutbah & Speech Practice', subjectBn: 'জুমার খুতবা ও বয়ান প্রশিক্ষণ', teacher: 'মাওলানা তরিকুল ইসলাম', room: 'Auditorium', color: 'bg-blue-100 text-blue-900' },
    { subject: 'Residential Khana Review', subjectBn: 'মেস খানা ও হোস্টেল পরিদর্শন', teacher: 'নিগরান উস্তাদ', room: 'Mess Hall', color: 'bg-emerald-100 text-emerald-900' },
    { subject: 'Weekend Out-Pass Roll', subjectBn: 'ছুটি ও গেট পাস পর্যালোচনা', teacher: 'হোস্টেল ওয়ার্ডেন', room: 'Admin Office', color: 'bg-slate-100 text-slate-900' },
  ],
};

const periods = [
  'Period 1 (08:00 - 08:45)',
  'Period 2 (08:45 - 09:30)',
  'Period 3 (09:30 - 10:15)',
  'Period 4 (10:30 - 11:15)',
  'Period 5 (11:15 - 12:00)',
];

export default function ClassRoutineProxyPage() {
  const { edition, editionConfig } = useEdition();
  const [schedule, setSchedule] = useState(edition === 'school' ? schoolSchedule : madrasaSchedule);
  const [selectedCell, setSelectedCell] = useState<{ day: string; index: number } | null>(null);
  const [proxyTeacher, setProxyTeacher] = useState(
    edition === 'school' ? 'Mohammad Alamgir (Guest Lecturer)' : 'মাওলানা জুবায়ের আহমেদ (বদলি উস্তাদ)'
  );
  const [toast, setToast] = useState('');

  const assignProxy = () => {
    if (!selectedCell) return;
    const { day, index } = selectedCell;
    const next = { ...schedule };
    next[day][index].teacher = proxyTeacher;
    next[day][index].isProxy = true;
    setSchedule(next);
    setSelectedCell(null);
    setToast(`Proxy substitute teacher assigned: ${proxyTeacher}`);
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div className="space-y-8 p-3 sm:p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Toast Notification */}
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
            <span className="text-label-sm font-display text-outline">Smart Timetable & Substitution Node</span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'school' ? 'Class Routine & Proxy Teacher Manager' : 'Kitab Routine & Dars Timetable (দরস রুটিন)'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn">
            {edition === 'school'
              ? 'শিফটভিত্তিক ক্লাসের সাপ্তাহিক রুটিন ও অনুপস্থিত শিক্ষকের স্থলে ১-ক্লিকে বদলি প্রক্সি শিক্ষক নিয়োগ'
              : 'কিতাব ও হিফজ বিভাগের সাপ্তাহিক দরস সময়সূচি এবং বদলি নিগরান উস্তাদ সমন্বয়'}
          </p>
        </div>
      </div>

      {/* Routine Grid */}
      <div className="card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container pb-4">
          <div>
            <h2 className="text-title-md font-display font-bold text-on-surface">
              {edition === 'school' ? 'Weekly Class Schedule (সাপ্তাহিক রুটিন)' : 'Dars Timetable (দরস সময়সূচি)'}
            </h2>
            <p className="text-body-xs text-on-surface-variant font-bn">
              যেকোনো পিরিয়ডে ক্লিক করে তাত্ক্ষণিক প্রক্সি শিক্ষক নিয়োগ করুন।
            </p>
          </div>
          <span className="text-label-sm text-outline font-display">
            Active Class: {edition === 'school' ? 'Class 10 (Science - Section Padma)' : 'Mishkat Sharif (Class 13)'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[950px]">
            <thead>
              <tr className="bg-surface-container-low text-label-sm text-outline uppercase">
                <th className="py-3 px-3 text-left w-36">Day / বার</th>
                {periods.map((p, idx) => (
                  <th key={idx} className="py-3 px-3 text-center">{p}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {Object.entries(schedule).map(([day, periodsList]) => (
                <tr key={day} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3 px-3 font-semibold text-on-surface text-body-sm font-display">{day}</td>
                  {periodsList.map((period, idx) => (
                    <td key={idx} className="p-2">
                      <div
                        onClick={() => setSelectedCell({ day, index: idx })}
                        className={`p-2.5 rounded-xl border transition-all cursor-pointer text-left hover:scale-[1.02] ${period.color} ${
                          period.isProxy ? 'ring-2 ring-amber-500 shadow-sm' : 'border-transparent'
                        }`}
                      >
                        <div className="text-xs font-bold truncate">{period.subject}</div>
                        <div className="text-[11px] font-bangla truncate opacity-80">{period.subjectBn}</div>
                        <div className="flex items-center justify-between mt-2 pt-1 border-t border-black/10 text-[10px]">
                          <span className="truncate max-w-[90px]">{period.teacher}</span>
                          <span className="font-mono opacity-70 shrink-0">{period.room}</span>
                        </div>
                        {period.isProxy && (
                          <span className="inline-block mt-1 px-1.5 py-0.2 rounded bg-amber-500 text-white text-[9px] font-bold">
                            Proxy Assigned
                          </span>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Proxy Substitution Modal */}
      {selectedCell && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="card max-w-md w-full space-y-4 bg-white shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-surface-container pb-3">
              <h3 className="text-title-md font-display font-bold text-on-surface">Assign Proxy Substitution</h3>
              <button onClick={() => setSelectedCell(null)} className="text-outline hover:text-on-surface">✕</button>
            </div>

            <div className="bg-surface-container-low p-3 rounded-xl text-body-sm space-y-1">
              <div><strong>Day:</strong> {selectedCell.day}</div>
              <div><strong>Subject:</strong> {schedule[selectedCell.day][selectedCell.index].subject}</div>
              <div><strong>Original Teacher:</strong> {schedule[selectedCell.day][selectedCell.index].teacher}</div>
            </div>

            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">Select Proxy Substitute</label>
              <input
                type="text"
                value={proxyTeacher}
                onChange={(e) => setProxyTeacher(e.target.value)}
                className="input-field"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setSelectedCell(null)} className="btn-secondary py-2 px-4 text-body-sm">
                Cancel
              </button>
              <button onClick={assignProxy} className="btn-primary py-2 px-4 text-body-sm">
                Confirm Substitution
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
