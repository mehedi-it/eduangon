'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import { Lang } from './types';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBnDigits(input: string): string {
  return input.replace(/\d/g, (d) => BN_DIGITS[Number(d)] || d);
}

export function LiveDateTimeBar({ lang }: { lang: Lang }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return (
      <div className="flex items-center gap-2 font-bn text-[12px] sm:text-[13px] text-purple-100">
        <Clock className="w-3.5 h-3.5 text-[#FF8C4B] shrink-0" />
        <span>বাংলাদেশ সময় (+০৬:০০ BST)</span>
      </div>
    );
  }

  const timeEn = now.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Dhaka',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const dateEn = now.toLocaleDateString('en-GB', {
    timeZone: 'Asia/Dhaka',
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const dateBn = now.toLocaleDateString('bn-BD', {
    timeZone: 'Asia/Dhaka',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const timeBn = toBnDigits(timeEn.replace('AM', 'পূর্বাহ্ণ').replace('PM', 'অপরাহ্ণ'));

  return (
    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 font-bn text-[12px] sm:text-[13px] text-purple-100">
      <span className="inline-flex items-center gap-1.5 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/15">
        <Clock className="w-3.5 h-3.5 text-[#FF8C4B] shrink-0" />
        <strong className="font-mono tracking-wide text-amber-200">
          {lang === 'bn' ? timeBn : timeEn}
        </strong>
        <span className="text-[10px] text-purple-200">(BST)</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-[#FF8C4B] shrink-0" />
        <span>
          {lang === 'bn'
            ? `${dateBn} | ১৫ অগ্রহায়ণ ১৪৩৩ বঙ্গাব্দ | ১৯ জমাদিউস সানি ১৪৪৮ হিজরি`
            : `${dateEn} | 15 Agrahayan 1433 BS | 19 Jumada II 1448 AH`}
        </span>
      </span>
    </div>
  );
}
