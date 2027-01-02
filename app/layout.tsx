import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './admin.css';
import { AuthProvider } from '@/providers/AuthProvider';

export const metadata: Metadata = {
  title: 'onyt — Performance, Brand & Digital Studio',
  description: 'onyt is a digital studio for performance marketing, branding, website and application development.',
  icons: {
    icon: [
      { url: '/onyt-square.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    shortcut: '/onyt-square.png',
    apple: '/onyt-square.png',
  },
};

const themeInit = `(function(){try{var t=localStorage.getItem('onyt-theme')||'dark';document.documentElement.setAttribute('data-theme',t);if(t==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})()`;

import SmoothScrollProvider from '@/components/services/SmoothScrollProvider';
import ContactPopupProvider from '@/components/ContactPopupProvider';
import GlobalSeoScripts from '@/components/GlobalSeoScripts';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning style={{ fontFamily: "var(--font-b, 'DM Sans', sans-serif)" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=DM+Sans:ital,opsz,wght@0,9..40,400..500;1,9..40,400..500&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <AuthProvider>
          <SmoothScrollProvider>
            {children}
            <ContactPopupProvider />
            <GlobalSeoScripts />
          </SmoothScrollProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
