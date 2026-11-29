'use client';

import { useEffect } from 'react';
import { initializeLocalDatabase } from '@/db/localDb';
import { rebuildSearchIndexes } from '@/db/searchIndex';

export default function PwaRegistrar() {
  useEffect(() => {
    void initializeLocalDatabase().then(() => rebuildSearchIndexes());
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }
  }, []);

  return null;
}
