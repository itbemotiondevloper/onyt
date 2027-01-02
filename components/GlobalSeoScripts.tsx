'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { settingsService } from '@/services/settings.service';

export default function GlobalSeoScripts() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    if (isAdmin) return;
    let mounted = true;

    const loadAndInject = async () => {
      try {
        const s = await settingsService.getSettings();
        const cfg = s?.analytics;
        if (!mounted || !cfg) return;

        // Google Analytics 4
        const gaId = cfg.googleAnalyticsId?.trim();
        if (gaId && !document.querySelector(`[data-onyt-ga="${gaId}"]`)) {
          const s1 = document.createElement('script');
          s1.async = true;
          s1.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
          s1.setAttribute('data-onyt-ga', gaId);
          document.head.appendChild(s1);

          const s2 = document.createElement('script');
          s2.setAttribute('data-onyt-ga-init', gaId);
          s2.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
          document.head.appendChild(s2);
        }

        // Custom Head Scripts
        if (cfg.customHeadScripts?.trim() && !document.querySelector('[data-onyt-head-scripts]')) {
          const holder = document.createElement('div');
          holder.innerHTML = cfg.customHeadScripts.trim();
          Array.from(holder.childNodes).forEach((n) => {
            if (n.nodeType === Node.ELEMENT_NODE) {
              const el = n as HTMLElement;
              if (el.tagName.toLowerCase() === 'script') {
                const sc = document.createElement('script');
                Array.from(el.attributes).forEach((a) => sc.setAttribute(a.name, a.value));
                if (el.textContent) sc.text = el.textContent;
                sc.setAttribute('data-onyt-head-scripts', '1');
                document.head.appendChild(sc);
              } else {
                const clone = el.cloneNode(true) as HTMLElement;
                clone.setAttribute('data-onyt-head-scripts', '1');
                document.head.appendChild(clone);
              }
            }
          });
        }
      } catch {
        // Silent fail on public pages
      }
    };

    loadAndInject();
    return () => {
      mounted = false;
    };
  }, [isAdmin]);

  return null;
}
