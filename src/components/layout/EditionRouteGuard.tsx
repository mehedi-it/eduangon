'use client';

// src/components/layout/EditionRouteGuard.tsx
// Protects routes from cross-edition access and redirects smoothly to /dashboard

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useEdition } from '@/context/EditionContext';

export default function EditionRouteGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { edition, editionConfig } = useEdition();

  useEffect(() => {
    // If the path is a dashboard page, verify it is allowed in the current edition
    if (pathname && pathname.startsWith('/') && pathname !== '/') {
      // Find the base route (e.g. /hifz from /hifz/xyz)
      const baseRoute = '/' + pathname.split('/')[1];

      // Exclude shared routes that are always allowed
      const alwaysAllowed = ['/dashboard', '/settings', '/setup', '/super-admin', '/id-cards', '/admit-cards', '/seat-plan', '/attendance', '/admission', '/exam-result', '/fee-collection', '/library', '/hr-payroll', '/class-routine', '/guardian-app'];
      
      if (!alwaysAllowed.includes(baseRoute)) {
        if (!editionConfig.allowedRoutes.includes(baseRoute)) {
          // Cross-edition violation detected: cleanly redirect to /dashboard
          router.replace('/dashboard');
        }
      }
    }
  }, [pathname, edition, editionConfig, router]);

  return <>{children}</>;
}
