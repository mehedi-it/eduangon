'use client';

import { useState } from 'react';
import {
  UserPlus,
  CheckCircle2,
  School,
  Building2,
  Target,
  Sparkles,
  CreditCard,
  Upload,
  Phone,
  FileText,
  Calendar,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';

export default function StudentAdmissionPage() {
  const { edition, editionConfig, tenant } = useEdition();

  const [formData, setFormData] = useState({
    name: edition === 'school' ? 'Tanjim Ahmed' : edition === 'coaching' ? 'Farhana Yasmin' : 'Abdullah Al Mahmud',
    nameBn: edition === 'school' ? 'তানজিম আহমেদ' : edition === 'coaching' ? 'ফারহানা ইয়াসমিন' : 'আব্দুল্লাহ আল মাহমুদ',
    dob: '2012-04-15',
    gender: 'Male',
    bloodGroup: 'B+',
    classApplying: edition === 'school' ? 'Class 9 (Science)' : edition === 'coaching' ? 'Medical Admission Intensive (DMC Target)' : 'Hifzul Quran Department (হিফজুল কুরআন)',
    shift: 'Morning',
    isResidential: edition === 'madrasa',
    // School-specific
    brnNumber: '20121912456008912',
    quota: 'general',
    tcNumber: 'TC-2025-9821',
    // Madrasa-specific
    isYateem: false,
    hifzParaTarget: '30 Para',
    // Coaching-specific
    targetExam: 'Medical Admission Test 2026',
    leadSource: 'Walk-in Front Desk',
    installmentPlan: '2 Installments',
    // Guardian info
    fatherName: 'Md. Nazrul Islam',
    fatherNameBn: 'মোঃ নজরুল ইসলাম',
    fatherPhone: '01712345678',
    fatherNid: '19842615598210041',
    presentAddress: 'House 42, Road 7, Sector 3, Uttara, Dhaka',
    previousInstitution: edition === 'school' ? 'Mirpur Govt High School' : edition === 'coaching' ? 'Dhaka City College' : 'Al-Madinatul Ilmiyah Madrasa',
  });

  const [submitted, setSubmitted] = useState(false);
  const [previewId, setPreviewId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prefix = edition === 'school' ? 'SCH-2026' : edition === 'coaching' ? 'COA-2026' : 'MAD-2026';
    const newId = `${prefix}-${Math.floor(100 + Math.random() * 900)}`;
    setPreviewId(newId);
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-3 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-primary">{editionConfig.badge}</span>
            <span className="text-label-sm font-display text-outline">
              Session: {tenant.academicSession} {tenant.hijriSession ? `| ${tenant.hijriSession}` : ''}
            </span>
          </div>
          <h1 className="text-headline-lg font-display text-on-surface">
            {edition === 'school' && 'Student Admission & Quota Registration'}
            {edition === 'madrasa' && 'Talaba Admission & Yateem Registration'}
            {edition === 'coaching' && 'Course Enrollment & Lead CRM'}
          </h1>
          <p className="text-body-md text-on-surface-variant font-bn mt-0.5">
            {edition === 'school' && 'নতুন শিক্ষার্থী ভর্তি আবেদন ফর্ম, কোটা যাচাই ও তথ্য সংরক্ষণ'}
            {edition === 'madrasa' && 'তালিবুল ইলম ভর্তি আবেদন, ইয়াতিম তহবিল ছাড়পত্র ও কিতাব/হিফজ বিভাগ'}
            {edition === 'coaching' && 'ভর্তি পরীক্ষার্থী রেজিস্ট্রেশন, ফ্রন্ট-ডেস্ক লিড সিআরএম ও ব্যাচ নির্বাচন'}
          </p>
        </div>

        {edition === 'school' && (
          <div className="flex items-center gap-3">
            <a href="/lottery" className="btn-secondary flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-primary" />
              <span>Digital Lottery & Merit</span>
            </a>
          </div>
        )}
      </div>

      {submitted ? (
        <div className="card text-center py-12 space-y-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 shrink-0" />
          </div>
          <h2 className="text-headline-md font-display text-on-surface">Registration Successful!</h2>
          <p className="text-body-md text-on-surface-variant font-bn">
            {editionConfig.terminology.studentSingularBn}-এর তথ্য সফলভাবে সংরক্ষিত হয়েছে। বরাদ্দকৃত আইডি:{' '}
            <span className="font-mono text-primary font-bold">{previewId}</span>
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button onClick={() => setSubmitted(false)} className="btn-secondary">
              Register Another {editionConfig.terminology.studentSingular}
            </button>
            <a href="/id-cards" className="btn-primary">
              Generate ID Card
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Academic & Unit Selection */}
          <div className="card space-y-6">
            <div className="flex items-center gap-3 border-b border-surface-container pb-4">
              <span className="w-8 h-8 rounded-lg bg-primary-fixed text-primary-dark flex items-center justify-center">
                <School className="w-5 h-5 shrink-0" />
              </span>
              <div>
                <h2 className="text-headline-sm font-display text-on-surface">
                  1. {editionConfig.terminology.academicUnit} & Admission Details
                </h2>
                <p className="text-body-sm text-outline font-bn">ভর্তি বিভাগ, শ্রেণি ও শিক্ষাবর্ষ নির্বাচন</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Class / Department / Program */}
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">
                  {edition === 'school' ? 'Class & Stream *' : edition === 'coaching' ? 'Target Program / Course *' : 'Marhala / Department *'}
                </label>
                <select
                  value={formData.classApplying}
                  onChange={(e) => setFormData({ ...formData, classApplying: e.target.value })}
                  className="input-field"
                >
                  {edition === 'school' ? (
                    <>
                      <option>Class 6 - Morning Shift</option>
                      <option>Class 6 - Day Shift</option>
                      <option>Class 9 - Science (বিজ্ঞান)</option>
                      <option>Class 9 - Business Studies (ব্যবসায় শিক্ষা)</option>
                      <option>Class 11 - HSC Science (বিজ্ঞান)</option>
                      <option>Class 11 - HSC Humanities (মানবিক)</option>
                    </>
                  ) : edition === 'coaching' ? (
                    <>
                      <option>Medical Admission Intensive (DMC Target)</option>
                      <option>BUET & Engineering Admission Preparation</option>
                      <option>Dhaka University Ka-Unit Science</option>
                      <option>HSC Academic Physics & Chemistry VIP</option>
                      <option>BCS & Govt Job Foundation Batch</option>
                    </>
                  ) : (
                    <>
                      <option>Hifzul Quran Department (হিফজুল কুরআন)</option>
                      <option>Nazera Department (নাজেরা)</option>
                      <option>Mishkat Sharif (মিশকাত জামাত)</option>
                      <option>Dawra-e-Hadith (দাওরা-এ-হাদীস)</option>
                      <option>Ibtidaiyyah (ইবতেদায়ী ১ম-৫ম)</option>
                    </>
                  )}
                </select>
              </div>

              {/* Shift or Time-Slot */}
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">
                  {edition === 'coaching' ? 'Batch Time-Slot *' : 'Academic Shift *'}
                </label>
                <select
                  value={formData.shift}
                  onChange={(e) => setFormData({ ...formData, shift: e.target.value })}
                  className="input-field"
                >
                  {edition === 'coaching' ? (
                    <>
                      <option>Morning Intensive (8:00 AM - 11:00 AM)</option>
                      <option>Day Regular (11:30 AM - 2:30 PM)</option>
                      <option>Evening Professional (5:00 PM - 8:00 PM)</option>
                      <option>Weekend Special (Fri & Sat)</option>
                    </>
                  ) : (
                    <>
                      <option>Morning Shift (প্রভাতি শাখা)</option>
                      <option>Day Shift (দিবা শাখা)</option>
                    </>
                  )}
                </select>
              </div>

              {/* Edition-Specific Feature */}
              {edition === 'school' && (
                <div>
                  <label className="block text-label-md font-display text-on-surface mb-2">Quota Category (কোটা)</label>
                  <select
                    value={formData.quota}
                    onChange={(e) => setFormData({ ...formData, quota: e.target.value })}
                    className="input-field"
                  >
                    <option value="general">General Merit (সাধারণ মেধা)</option>
                    <option value="freedom_fighter">Freedom Fighter Quota (বীর মুক্তিযোদ্ধা)</option>
                    <option value="sibling">Sibling / Teacher Quota (সহোদর/শিক্ষক কোটা)</option>
                    <option value="catchment">Catchment Area Quota (এলাকা কোটা)</option>
                  </select>
                </div>
              )}

              {edition === 'madrasa' && (
                <div className="flex flex-col justify-center">
                  <label className="flex items-center gap-2 cursor-pointer mt-4">
                    <input
                      type="checkbox"
                      checked={formData.isResidential}
                      onChange={(e) => setFormData({ ...formData, isResidential: e.target.checked })}
                      className="w-4 h-4 text-primary rounded"
                    />
                    <span className="text-body-sm font-semibold text-on-surface">Abashik / Residential Boarder (আবাসিক)</span>
                  </label>
                  <span className="text-[12px] text-outline font-bn ml-6">হুজরা বেড ও দৈনিক মেস খানা অন্তর্ভুক্ত</span>
                </div>
              )}

              {edition === 'coaching' && (
                <div>
                  <label className="block text-label-md font-display text-on-surface mb-2">Fee Installment Plan</label>
                  <select
                    value={formData.installmentPlan}
                    onChange={(e) => setFormData({ ...formData, installmentPlan: e.target.value })}
                    className="input-field"
                  >
                    <option>One-Time Full Payment (10% Discount)</option>
                    <option>2 Equal Installments (৫০% + ৫০%)</option>
                    <option>3 Monthly Installments</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Student Personal Information */}
          <div className="card space-y-6">
            <div className="flex items-center gap-3 border-b border-surface-container pb-4">
              <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <UserPlus className="w-5 h-5 shrink-0" />
              </span>
              <div>
                <h2 className="text-headline-sm font-display text-on-surface">2. Personal Information</h2>
                <p className="text-body-sm text-outline font-bn">{editionConfig.terminology.studentSingularBn}-এর ব্যক্তিগত তথ্যাদি</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Full Name (English) *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">পূর্ণ নাম (বাংলায়) *</label>
                <input
                  type="text"
                  required
                  value={formData.nameBn}
                  onChange={(e) => setFormData({ ...formData, nameBn: e.target.value })}
                  className="input-field font-bangla"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Date of Birth *</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Blood Group</label>
                <select
                  value={formData.bloodGroup}
                  onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                  className="input-field"
                >
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>B-</option>
                  <option>O+</option>
                  <option>O-</option>
                  <option>AB+</option>
                  <option>AB-</option>
                </select>
              </div>

              {edition === 'school' && (
                <div className="md:col-span-2">
                  <label className="block text-label-md font-display text-on-surface mb-2">
                    17-Digit Birth Certificate No (জন্ম নিবন্ধন নম্বর) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.brnNumber}
                    onChange={(e) => setFormData({ ...formData, brnNumber: e.target.value })}
                    className="input-field font-mono"
                    placeholder="20121912456008912"
                  />
                </div>
              )}

              {edition === 'coaching' && (
                <div className="md:col-span-2">
                  <label className="block text-label-md font-display text-on-surface mb-2">
                    Target Exam / Goal (লক্ষ্যভিত্তিক পরীক্ষা) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.targetExam}
                    onChange={(e) => setFormData({ ...formData, targetExam: e.target.value })}
                    className="input-field"
                  />
                </div>
              )}

              {edition === 'madrasa' && (
                <div className="md:col-span-2 flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer mt-4">
                    <input
                      type="checkbox"
                      checked={formData.isYateem}
                      onChange={(e) => setFormData({ ...formData, isYateem: e.target.checked })}
                      className="w-4 h-4 text-primary rounded"
                    />
                    <span className="text-body-sm font-semibold text-on-surface">
                      Yateem / Ghoraba Candidate (এতিম / দরিদ্র তহবিল আবেদন)
                    </span>
                  </label>
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Guardian & Contact Information */}
          <div className="card space-y-6">
            <div className="flex items-center gap-3 border-b border-surface-container pb-4">
              <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center">
                <Phone className="w-5 h-5 shrink-0" />
              </span>
              <div>
                <h2 className="text-headline-sm font-display text-on-surface">3. Guardian & Contact Information</h2>
                <p className="text-body-sm text-outline font-bn">অভিভাবকের তথ্য ও এসএমএস নোটিফিকেশন নম্বর</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Guardian / Father's Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fatherName}
                  onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Guardian Mobile (SMS Alert) *</label>
                <input
                  type="tel"
                  required
                  value={formData.fatherPhone}
                  onChange={(e) => setFormData({ ...formData, fatherPhone: e.target.value })}
                  className="input-field font-mono"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Guardian NID (জাতীয় পরিচয়পত্র)</label>
                <input
                  type="text"
                  value={formData.fatherNid}
                  onChange={(e) => setFormData({ ...formData, fatherNid: e.target.value })}
                  className="input-field font-mono"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-label-md font-display text-on-surface mb-2">Present Address (বর্তমান ঠিকানা)</label>
                <input
                  type="text"
                  value={formData.presentAddress}
                  onChange={(e) => setFormData({ ...formData, presentAddress: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-label-md font-display text-on-surface mb-2">Previous Institution</label>
                <input
                  type="text"
                  value={formData.previousInstitution}
                  onChange={(e) => setFormData({ ...formData, previousInstitution: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end gap-4">
            <button type="submit" className="btn-primary flex items-center gap-2 py-3 px-6 text-body-md">
              <UserPlus className="w-5 h-5 shrink-0" />
              <span>Submit & Register {editionConfig.terminology.studentSingular}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
