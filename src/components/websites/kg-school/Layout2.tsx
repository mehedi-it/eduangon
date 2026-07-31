'use client';

import React from 'react';
import { WebsiteTemplateProps } from '../WebsiteShared';
import { BdPortalTemplate } from '../bd-standard/BdPortalTemplate';

export default function KgSchoolLayout2({ config, notices, sections }: WebsiteTemplateProps) {
  return (
    <BdPortalTemplate
      config={config}
      notices={notices}
      sections={sections}
      category="kg-school"
      layoutNumber={2}
    />
  );
}
