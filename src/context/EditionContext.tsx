'use client';

// src/context/EditionContext.tsx
// EduAngon (এডুঅঙ্গন) — Purpose-Built Multi-Edition Context & Cookie Persistence

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { Edition, EditionConfig, EDITIONS, getEditionConfig } from '@/lib/editions';

interface TenantProfile {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  type: Edition;
  academicSession: string;
  hijriSession?: string;
}

interface EditionContextValue {
  edition: Edition;
  setEdition: (edition: Edition) => void;
  editionConfig: EditionConfig;
  isSchool: boolean;
  isMadrasa: boolean;
  isCoaching: boolean;
  tenant: TenantProfile;
}

const EditionContext = createContext<EditionContextValue | undefined>(undefined);

function getInitialEdition(): Edition {
  if (typeof window === 'undefined') return 'madrasa';

  // 1. Check Cookie
  const match = document.cookie.match(/(?:^|;\s*)eduangon_edition=([^;]+)/);
  if (match && (match[1] === 'school' || match[1] === 'madrasa' || match[1] === 'coaching')) {
    return match[1] as Edition;
  }

  // 2. Check localStorage
  const saved = localStorage.getItem('eduangon_edition');
  if (saved && (saved === 'school' || saved === 'madrasa' || saved === 'coaching')) {
    return saved as Edition;
  }

  // 3. Check environment default if available
  const envDefault = process.env.NEXT_PUBLIC_DEFAULT_EDITION;
  if (envDefault && (envDefault === 'school' || envDefault === 'madrasa' || envDefault === 'coaching')) {
    return envDefault as Edition;
  }

  return 'madrasa';
}

export function EditionProvider({ children }: { children: React.ReactNode }) {
  const [edition, setEditionState] = useState<Edition>('madrasa');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initial = getInitialEdition();
    setEditionState(initial);
    setIsInitialized(true);
  }, []);

  const setEdition = (newEdition: Edition) => {
    setEditionState(newEdition);
    if (typeof window !== 'undefined') {
      // 1. Save to cookie with 1-year persistence & root path
      document.cookie = `eduangon_edition=${newEdition}; path=/; max-age=31536000; SameSite=Lax`;
      // 2. Save to localStorage
      localStorage.setItem('eduangon_edition', newEdition);
    }
  };

  const editionConfig = useMemo(() => getEditionConfig(edition), [edition]);

  const tenant: TenantProfile = useMemo(() => {
    return {
      id: editionConfig.defaultTenantId,
      name: editionConfig.defaultInstitutionName,
      nameBn: editionConfig.defaultInstitutionNameBn,
      slug: editionConfig.defaultTenantSlug,
      type: edition,
      academicSession: edition === 'madrasa' ? '2026-2027' : '2026',
      hijriSession: edition === 'madrasa' ? '১৪৪৮ হিজরি' : undefined,
    };
  }, [editionConfig, edition]);

  const value: EditionContextValue = useMemo(() => ({
    edition,
    setEdition,
    editionConfig,
    isSchool: edition === 'school',
    isMadrasa: edition === 'madrasa',
    isCoaching: edition === 'coaching',
    tenant,
  }), [edition, editionConfig, tenant]);

  return (
    <EditionContext.Provider value={value}>
      {children}
    </EditionContext.Provider>
  );
}

export function useEdition(): EditionContextValue {
  const context = useContext(EditionContext);
  if (!context) {
    // Provide safe fallback for SSR or pre-mount calls
    const fallbackConfig = EDITIONS.madrasa;
    return {
      edition: 'madrasa',
      setEdition: () => {},
      editionConfig: fallbackConfig,
      isSchool: false,
      isMadrasa: true,
      isCoaching: false,
      tenant: {
        id: fallbackConfig.defaultTenantId,
        name: fallbackConfig.defaultInstitutionName,
        nameBn: fallbackConfig.defaultInstitutionNameBn,
        slug: fallbackConfig.defaultTenantSlug,
        type: 'madrasa',
        academicSession: '2026-2027',
        hijriSession: '১৪৪৮ হিজরি',
      },
    };
  }
  return context;
}
