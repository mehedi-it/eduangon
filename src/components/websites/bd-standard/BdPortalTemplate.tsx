'use client';

import React, { useState } from 'react';
import {
  WebsiteTemplateProps,
  OnlineAdmissionWidget,
  ResultLookupWidget,
  AdmitCardWidget,
  BkashDonationWidget,
} from '../WebsiteShared';
import { EditableRegion } from '../EditableRegion';
import { Lang, resolveWebsiteData } from './types';
import { GovtTopUtilityBar } from './GovtTopUtilityBar';
import { OfficialGovtBannerHeader } from './OfficialGovtBannerHeader';
import { BilingualNavMenu } from './BilingualNavMenu';
import { OfficialNoticeBoardWidget } from './OfficialNoticeBoardWidget';
import { GovtAndBoardLinksSidebar } from './GovtAndBoardLinksSidebar';
import { ServiceBoxesGrid } from './ServiceBoxesGrid';
import { CategoryHeroAndFeature } from './CategoryHeroes';
import {
  MessagesSection,
  StatsAndResultsBar,
  CommitteeAndTeachersSection,
  ApaCitizenCharterSection,
  PhotoGallerySection,
  ContactComplaintSection,
  GovtStandardFooter,
} from './GovtStandardSections';

interface BdPortalTemplateProps extends WebsiteTemplateProps {
  category:
    | 'kg-school'
    | 'high-school'
    | 'college'
    | 'coaching'
    | 'alia-madrasah'
    | 'qawmi-madrasah'
    | 'modern-islamic';
  layoutNumber: 1 | 2 | 3;
}

export function BdPortalTemplate({
  config,
  notices,
  sections,
  category,
  layoutNumber,
}: BdPortalTemplateProps) {
  const [lang, setLang] = useState<Lang>('bn');
  const data = resolveWebsiteData(config, notices, sections);

  return (
    <div className="min-h-screen bg-[#F8F7FC] text-[#150A29] overflow-x-hidden">
      <GovtTopUtilityBar identity={data.identity} lang={lang} onToggleLang={setLang} />
      <OfficialGovtBannerHeader identity={data.identity} notices={data.notices} lang={lang} />
      <BilingualNavMenu lang={lang} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Layout 2 & 3 Top Full-Width Hero Showcase */}
        {layoutNumber !== 1 && (
          <CategoryHeroAndFeature
            category={category}
            layoutNumber={layoutNumber}
            data={data}
            lang={lang}
            tenantId={config.tenant_id}
          />
        )}

        {/* Main 12-Col BD Govt Portal Grid (8 Left + 4 Right Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            {layoutNumber === 1 && (
              <CategoryHeroAndFeature
                category={category}
                layoutNumber={1}
                data={data}
                lang={lang}
                tenantId={config.tenant_id}
              />
            )}
            <OfficialNoticeBoardWidget notices={data.notices} lang={lang} />
            <MessagesSection data={data} lang={lang} />
            {layoutNumber === 1 && <ServiceBoxesGrid lang={lang} />}
            <StatsAndResultsBar data={data} lang={lang} />
            <CommitteeAndTeachersSection data={data} lang={lang} />
            {data.toggles.apaCharter && <ApaCitizenCharterSection lang={lang} />}
            {data.toggles.gallery && <PhotoGallerySection lang={lang} />}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <GovtAndBoardLinksSidebar
              lang={lang}
              showGovtLinks={data.toggles.govtLinks}
              showEmergency={data.toggles.emergencyBanner}
              customLinks={data.customLinks}
            />
          </aside>
        </div>

        {/* Interactive D1 Forms (Online Admission, Results, Admit Card, bKash/Zakat) */}
        <EditableRegion panel="services" fieldId="onlineAdmission" label="অনলাইন সেবা ও ফি" position="top-right">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {data.toggles.onlineAdmission && (
              <OnlineAdmissionWidget
                tenantId={config.tenant_id}
                title={lang === 'bn' ? 'অনলাইন ভর্তি আবেদন ২০২৬' : 'Online Admission Application 2026'}
                titleBn="সরাসরি ক্লাউডফ্লেয়ার ডি১ ডাটাবেসে সংরক্ষিত"
              />
            )}
            {data.toggles.resultLookup && (
              <ResultLookupWidget
                tenantId={config.tenant_id}
                title={lang === 'bn' ? 'পরীক্ষা ও ওএমআর ফলাফল অনুসন্ধান' : 'Exam & OMR Result Lookup'}
                titleBn="রোল নম্বর দিয়ে তাৎক্ষণিক মার্কশিট দেখুন"
              />
            )}
            <AdmitCardWidget tenantId={config.tenant_id} />
            <BkashDonationWidget
              tenantId={config.tenant_id}
              mode={data.toggles.zakatBox ? 'lillah' : 'tuition'}
              title={
                data.toggles.zakatBox
                  ? lang === 'bn'
                    ? 'যাকাত, সদকা ও লিল্লাহ বোর্ডিং অনুদান'
                    : 'Zakat, Sadaqah & Lillah Boarding Donation'
                  : lang === 'bn'
                    ? 'বিকাশে মাসিক বেতন ও পরীক্ষার ফি পরিশোধ'
                    : 'bKash Monthly Tuition & Exam Fee'
              }
            />
          </div>
        </EditableRegion>

        <ContactComplaintSection data={data} lang={lang} />
      </main>

      <GovtStandardFooter data={data} lang={lang} />
    </div>
  );
}
