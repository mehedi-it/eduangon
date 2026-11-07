'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Building2,
  BookMarked,
  Target,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Rocket,
  Shield,
  CreditCard,
  MessageSquare,
  Fingerprint,
} from 'lucide-react';
import { useEdition } from '@/context/EditionContext';
import { Edition } from '@/lib/editions';

export default function SetupWizardPage() {
  const router = useRouter();
  const { setEdition } = useEdition();

  const [step, setStep] = useState(1);
  const [selectedProfile, setSelectedProfile] = useState<Edition>('school');
  const [enableHostel, setEnableHostel] = useState(false);
  const [enableDualCalendar, setEnableDualCalendar] = useState(false);

  // Form states based on edition
  const [instName, setInstName] = useState('Agrani Model High School & College');
  const [instNameBn, setInstNameBn] = useState('অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ');
  const [eiin, setEiin] = useState('108234');
  const [smsProvider, setSmsProvider] = useState('GreenWeb SMS Gateway');
  const [smsKey, setSmsKey] = useState('gw_live_9983482347293847');
  const [isSaving, setIsSaving] = useState(false);

  const handleProfileSelect = (prof: Edition) => {
    setSelectedProfile(prof);
    if (prof === 'school') {
      setInstName('Agrani Model High School & College');
      setInstNameBn('অগ্রণী মডেল উচ্চ বিদ্যালয় ও কলেজ');
      setEiin('108234');
      setEnableHostel(false);
      setEnableDualCalendar(false);
    } else if (prof === 'madrasa') {
      setInstName('Jamia Islamia Darul Uloom Madrasa & Yateemkhana');
      setInstNameBn('দারুল উলূম ইসলামিয়া মাদ্রাসা ও এতিমখানা');
      setEiin('981245');
      setEnableHostel(true);
      setEnableDualCalendar(true);
    } else {
      setInstName('Apex Medical & University Admission Coaching');
      setInstNameBn('অ্যাপেক্স মেডিকেল ও ভার্সিটি ভর্তি কোচিং');
      setEiin('N/A');
      setEnableHostel(false);
      setEnableDualCalendar(false);
    }
  };

  const nextStep = async () => {
    if (step === 3) {
      setIsSaving(true);
      try {
        await fetch('/api/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: instName,
            nameBn: instNameBn,
            type: selectedProfile,
            eiin,
            residentialEnabled: enableHostel,
            dualCalendarEnabled: enableDualCalendar,
            smsGateway: smsProvider,
            smsApiKey: smsKey,
          }),
        });
        setEdition(selectedProfile);
      } catch (e) {
        console.error('Setup save error:', e);
      } finally {
        setIsSaving(false);
        setStep(4);
      }
    } else {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleLaunch = () => {
    setEdition(selectedProfile);
    router.push('/dashboard');
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-10">
      {/* Wizard Header Progress */}
      <div className="text-center md:text-left space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-label-sm uppercase tracking-wider text-primary font-bold block mb-1">
              Step {step} of 4 • Software Edition Setup Wizard
            </span>
            <h1 className="text-headline-xl font-display text-on-surface">
              {step === 1 && 'Choose Your Software Edition'}
              {step === 2 && 'Academic & Shift Configuration'}
              {step === 3 && 'Payment, SMS & Hardware Gateways'}
              {step === 4 && 'Launch Summary & Tenant Readiness'}
            </h1>
          </div>

          {/* Stepper Dots */}
          <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-2xl">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-label-sm font-display transition-all ${step === s
                    ? 'bg-primary text-on-primary font-bold shadow-sm'
                    : step > s
                      ? 'bg-primary-fixed text-primary-dark font-medium'
                      : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                >
                  {step > s ? '✓' : s}
                </div>
                {s < 4 && <div className={`w-6 h-0.5 ${step > s ? 'bg-primary' : 'bg-outline-variant'}`} />}
              </div>
            ))}
          </div>
        </div>
        <p className="text-body-lg text-on-surface-variant max-w-2xl font-bn">
          আপনার প্রতিষ্ঠানের ধরন অনুযায়ী এডুঅঙ্গন সম্পূর্ণ মডিউল, পরিভাষা ও রিপোর্ট টেমপ্লেট স্বয়ংক্রিয়ভাবে প্রস্তুত করবে।
        </p>
      </div>

      {/* Step 1: Profile Choice */}
      {step === 1 && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* School */}
            <div
              onClick={() => handleProfileSelect('school')}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${selectedProfile === 'school'
                ? 'bg-surface-container-lowest ring-2 ring-primary shadow-card-hover -translate-y-1'
                : 'bg-surface-container-lowest hover:shadow-card hover:-translate-y-0.5'
                }`}
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                    selectedProfile === 'school' ? 'bg-primary text-on-primary' : 'bg-surface-container text-primary'
                  }`}
                >
                  <Building2 className="w-7 h-7 shrink-0" />
                </div>
                <h3 className="text-headline-sm font-display text-on-surface mb-2">School & College ERP</h3>
                <p className="text-body-md text-on-surface-variant mb-6 font-bn">
                  NCTB জাতীয় শিক্ষাক্রম, মর্নিং/ডে শিফট, বাস ট্রান্সপোর্ট ও ব্যানবেইস ইএমআইএস ডেটা অটোমেশন।
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="badge-primary">NCTB GPA 5.0</span>
                <span className="badge-primary">Bus Fleet</span>
                <span className="badge-primary">BANBEIS EMIS</span>
              </div>
            </div>

            {/* Madrasa */}
            <div
              onClick={() => handleProfileSelect('madrasa')}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${selectedProfile === 'madrasa'
                ? 'bg-surface-container-lowest ring-2 ring-primary shadow-card-hover -translate-y-1'
                : 'bg-surface-container-lowest hover:shadow-card hover:-translate-y-0.5'
                }`}
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                    selectedProfile === 'madrasa' ? 'bg-primary text-on-primary' : 'bg-surface-container text-primary'
                  }`}
                >
                  <BookMarked className="w-7 h-7 shrink-0" />
                </div>
                <h3 className="text-headline-sm font-display text-on-surface mb-2">Madrasa & Residential ERP</h3>
                <p className="text-body-md text-on-surface-variant mb-6 font-bn">
                  কুরআনিক হিফজ ৪-ধাপ ট্র্যাকার, কওমি/আলিয়া কিতাব বিভাগ, লিল্লা বোর্ডিং ও যাকাত খাতা।
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="badge-primary">Hifz 4-Stage Log</span>
                <span className="badge-primary">Abashik / Khana</span>
                <span className="badge-primary">Zakat & Lillah</span>
              </div>
            </div>

            {/* Coaching */}
            <div
              onClick={() => handleProfileSelect('coaching')}
              className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${selectedProfile === 'coaching'
                ? 'bg-surface-container-lowest ring-2 ring-primary shadow-card-hover -translate-y-1'
                : 'bg-surface-container-lowest hover:shadow-card hover:-translate-y-0.5'
                }`}
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                    selectedProfile === 'coaching' ? 'bg-primary text-on-primary' : 'bg-surface-container text-primary'
                  }`}
                >
                  <Target className="w-7 h-7 shrink-0" />
                </div>
                <h3 className="text-headline-sm font-display text-on-surface mb-2">Coaching & Admission ERP</h3>
                <p className="text-body-md text-on-surface-variant mb-6 font-bn">
                  স্পেশালাইজড ব্যাচ রুটিন, ওএমআর শিট মূল্যায়ন, নেগেটিভ মার্কিং ও লেকচার শিট ইনভেন্টরি।
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="badge-primary">Batch Time-Slots</span>
                <span className="badge-primary">OMR Evaluation</span>
                <span className="badge-primary">Sheet Stock</span>
              </div>
            </div>
          </div>

          {/* Feature Toggles */}
          <div className="card space-y-6">
            <h3 className="text-headline-sm font-display text-on-surface">Stream Specific Enhancements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="flex items-start gap-4 cursor-pointer p-4 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors">
                <input
                  type="checkbox"
                  checked={enableHostel}
                  onChange={(e) => setEnableHostel(e.target.checked)}
                  className="mt-1 w-5 h-5 text-primary rounded focus:ring-primary"
                />
                <div>
                  <span className="font-display font-semibold text-on-surface block">Enable Residential / Hostel Module</span>
                  <span className="text-body-sm text-on-surface-variant font-bn">
                    আবাসিক রুম বন্টন, দৈনিক মেস বাজার, মিল টোকেন ও গেট পাস ব্যবস্থাপনা।
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 cursor-pointer p-4 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors">
                <input
                  type="checkbox"
                  checked={enableDualCalendar}
                  onChange={(e) => setEnableDualCalendar(e.target.checked)}
                  className="mt-1 w-5 h-5 text-primary rounded focus:ring-primary"
                />
                <div>
                  <span className="font-display font-semibold text-on-surface block">Enable Dual Calendar (Gregorian + Hijri)</span>
                  <span className="text-body-sm text-on-surface-variant font-bn">
                    ইংরেজি ক্যালেন্ডারের পাশাপাশি আরবি হিজরি সন ও বাংলা পঞ্জিকা সমন্বয়।
                  </span>
                </div>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Academic & Shift */}
      {step === 2 && (
        <div className="card space-y-6 animate-in fade-in duration-200">
          <h3 className="text-headline-sm font-display text-on-surface">Institution Identity & Base Setup</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">Institution Name (English)</label>
              <input
                type="text"
                value={instName}
                onChange={(e) => setInstName(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">প্রতিষ্ঠানের নাম (বাংলায়)</label>
              <input
                type="text"
                value={instNameBn}
                onChange={(e) => setInstNameBn(e.target.value)}
                className="input-field font-bangla"
              />
            </div>
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">EIIN / Recognition Number</label>
              <input
                type="text"
                value={eiin}
                onChange={(e) => setEiin(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">Default Academic Session</label>
              <input
                type="text"
                defaultValue="2026-2027"
                className="input-field"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Hardware & Gateways */}
      {step === 3 && (
        <div className="card space-y-6 animate-in fade-in duration-200">
          <h3 className="text-headline-sm font-display text-on-surface">Hardware & Gateway Integration</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">SMS Gateway Provider</label>
              <select
                value={smsProvider}
                onChange={(e) => setSmsProvider(e.target.value)}
                className="input-field"
              >
                <option>GreenWeb SMS Gateway</option>
                <option>BulkSMS Bangladesh (Onnorokom)</option>
                <option>Teletalk Govt Education Gateway</option>
              </select>
            </div>
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">SMS API Key / Token</label>
              <input
                type="password"
                value={smsKey}
                onChange={(e) => setSmsKey(e.target.value)}
                className="input-field font-mono"
              />
            </div>
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">Biometric Attendance Machine</label>
              <select className="input-field">
                <option>ZKTeco K40 / IN01 (Ethernet/Push API)</option>
                <option>Realtime RFID Contactless</option>
                <option>USB Fingerprint Scanner (Desktop POS)</option>
              </select>
            </div>
            <div>
              <label className="block text-label-md font-display text-on-surface mb-2">Payment MFS Gateway</label>
              <select className="input-field">
                <option>bKash Merchant Direct POS + Nagad</option>
                <option>Shurjopay All-in-One Gateway</option>
                <option>Manual Cash Desk Receipt Only</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Summary */}
      {step === 4 && (
        <div className="card space-y-8 animate-in fade-in duration-200">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-9 h-9 shrink-0" />
            </div>
            <h3 className="text-headline-md font-display text-on-surface">Tenant Setup Complete!</h3>
            <p className="text-body-md text-on-surface-variant font-bn">
              আপনার নির্বাচিত সংস্করণ ও কনফিগারেশন ক্লাউডফ্লেয়ার D1 ডাটাবেজে সংরক্ষিত হয়েছে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low p-6 rounded-xl border border-surface-container">
            <div>
              <span className="text-label-sm text-outline uppercase block">Institution Name</span>
              <span className="font-semibold text-on-surface">{instName}</span>
            </div>
            <div>
              <span className="text-label-sm text-outline uppercase block">Software Edition</span>
              <span className="badge-primary capitalize">{selectedProfile} Edition</span>
            </div>
            <div>
              <span className="text-label-sm text-outline uppercase block">Residential Module</span>
              <span className="font-medium text-on-surface">{enableHostel ? 'Enabled (Active)' : 'Disabled'}</span>
            </div>
            <div>
              <span className="text-label-sm text-outline uppercase block">Calendar Support</span>
              <span className="font-medium text-on-surface">{enableDualCalendar ? 'Gregorian + Hijri' : 'Gregorian Only'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Footer Controls & Technical Partner Branding */}
      <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-surface-container gap-4">
        <div className="flex items-center gap-4">
          {step > 1 && (
            <button onClick={prevStep} className="btn-secondary flex items-center gap-1.5">
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Previous</span>
            </button>
          )}

          <div className="text-[12px] text-outline">
            Technical Partner:{' '}
            <a href="https://mehediit.com" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">
              Mehedi IT Solution (mehediit.com)
            </a>{' '}
            •{' '}
            <a href="https://wa.me/8801788326333" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold hover:underline">
              WhatsApp: 01788326333
            </a>
          </div>
        </div>

        <div>
          {step < 4 ? (
            <button onClick={nextStep} disabled={isSaving} className="btn-primary flex items-center gap-2">
              <span>{isSaving ? 'Saving to Edge...' : `Continue to Step ${step + 1}`}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button onClick={handleLaunch} className="btn-primary flex items-center gap-2">
              <span>Launch EduAngon Workspace</span>
              <Rocket className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
