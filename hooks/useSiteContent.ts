'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  SITE_CONTENT_DEFAULTS,
  SiteContentMap,
  SitePageKey,
  siteContentService,
} from '@/services/siteContent.service';

export function useSiteContent<K extends SitePageKey>(pageKey: K) {
  const [data, setData] = useState<SiteContentMap[K]>(SITE_CONTENT_DEFAULTS[pageKey]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const content = await siteContentService.getPageContent(pageKey);
      setData(content);
    } finally {
      setLoading(false);
    }
  }, [pageKey]);

  useEffect(() => {
    load();

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || detail.pageKey === pageKey) {
        if (detail?.content) {
          setData(detail.content);
        } else {
          siteContentService.invalidateCache(pageKey);
          load();
        }
      }
    };

    window.addEventListener('onyt:site-content-updated', onUpdated);
    return () => window.removeEventListener('onyt:site-content-updated', onUpdated);
  }, [pageKey, load]);

  return { data, loading, reload: load };
}
