'use client';

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, HomeIcon, Compass, LayoutGrid, Building2, Mail } from 'lucide-react';

function MobileTabIcon({ href, active }: { href: string; active: boolean }) {
  const sw = active ? 2.2 : 1.75;
  const cls = 'w-[19px] h-[19px] shrink-0';
  if (href === '/') return <HomeIcon size={19} strokeWidth={sw} className={cls} />;
  if (href.startsWith('/about')) return <Compass size={19} strokeWidth={sw} className={cls} />;
  if (href.startsWith('/services')) return <LayoutGrid size={19} strokeWidth={sw} className={cls} />;
  if (href.startsWith('/industries')) return <Building2 size={19} strokeWidth={sw} className={cls} />;
  return <Mail size={19} strokeWidth={sw} className={cls} />;
}

const MOBILE_TABS = [
  { label: 'Home', href: '/', Icon: HomeIcon, match: (p: string) => p === '/' },
  { label: 'About', href: '/about', Icon: Compass, match: (p: string) => p.startsWith('/about') },
  { label: 'Services', href: '/services', match: (p: string) => p.startsWith('/services') },
  { label: 'Industries', href: '/industries', match: (p: string) => p.startsWith('/industries') },
  { label: 'Contact', href: '/contact', match: (p: string) => p.startsWith('/contact') },
];

const NAV_ITEMS = [
  { label: 'About', href: '/about', match: (p: string) => p.startsWith('/about') },
  { label: 'Services', href: '/services', match: (p: string) => p.startsWith('/services') },
  { label: 'Industries', href: '/industries', match: (p: string) => p.startsWith('/industries') },

  { label: 'Case Studies', href: '/case-studies', match: (p: string) => p.startsWith('/case-stud') || p.startsWith('/blog') || p.startsWith('/resources') },
  { label: 'Contact', href: '/contact', match: (p: string) => p.startsWith('/contact') },
];

export default function Nav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const nvRef = useRef<HTMLDivElement>(null);
  const niRef = useRef<HTMLElement>(null);

  // Track scroll position to activate ambient header blur
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync theme with document state on mount
  useEffect(() => {
    setMounted(true);
    const active = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(active);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('onyt-theme', nextTheme);
    } catch (e) { }
  };

  // Close mobile drawer on route change
  useEffect(() => {
    document.body.classList.remove('mo');
    setIsMenuOpen(false);
  }, [pathname]);

  const toggleMobileMenu = () => {
    const next = !isMenuOpen;
    setIsMenuOpen(next);
    document.body.classList.toggle('mo', next);
  };

  const closeMobileMenu = () => {
    document.body.classList.remove('mo');
    setIsMenuOpen(false);
  };

  // Indicator sliding logic
  const moveIndicator = (targetEl: HTMLElement | null) => {
    const ni = niRef.current;
    if (!ni) return;
    if (!targetEl) {
      ni.style.opacity = '0';
      return;
    }
    ni.style.opacity = '1';
    ni.style.width = targetEl.offsetWidth + 'px';
    ni.style.transform = `translateX(${targetEl.offsetLeft}px)`;
  };

  const getActiveElement = () => {
    if (!nvRef.current) return null;
    const activeItem = NAV_ITEMS.find(item => item.match(pathname));
    if (!activeItem) return null;
    return nvRef.current.querySelector<HTMLElement>(`a[data-label="${activeItem.label}"]`);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      const activeEl = getActiveElement();
      moveIndicator(activeEl);
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <nav className={`nb ${isScrolled ? 'scrolled' : ''}`} id="nb">
        <Link className="nbl" href="/" aria-label="onyt Home">
          <img className="logo" alt="onyt" src="/logo.png" />
        </Link>

        <div
          className="nv"
          id="nv"
          ref={nvRef}
          onMouseLeave={() => moveIndicator(getActiveElement())}
        >
          <i id="ni" ref={niRef}></i>
          {NAV_ITEMS.map((item) => {
            const isActive = item.match(pathname);
            return (
              <Link
                key={item.label}
                href={item.href}
                data-label={item.label}
                className={isActive ? 'ix' : ''}
                onMouseEnter={(e) => moveIndicator(e.currentTarget)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="nr">


          <Link className="btn nbt" href="/contact" data-contact-popup="true">
            Let’s talk ↗
          </Link>

          <button
            className="bgb"
            id="mb"
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            type="button"
            onClick={toggleMobileMenu}
          >
            <i></i><i></i>
          </button>
        </div>
      </nav>

      <div className="mm" id="mm">
        <div>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              className="mx"
              href={item.href}
              onClick={closeMobileMenu}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="mf flex items-center justify-between">
          <span>hello@onyt.in</span>
          <button
            onClick={toggleTheme}
            className="tog"
            aria-label="Toggle theme"
            type="button"
          >
            {(!mounted || theme === 'dark') ? (
              <Sun size={18} strokeWidth={2.2} />
            ) : (
              <Moon size={18} strokeWidth={2.2} />
            )}
          </button>
        </div>
      </div>
      {/* Mobile Bottom Tab Bar (<= 900px) */}
      <nav aria-label="Mobile" className="mobile-tab-bar">
        <div className="mobile-tab-grid">
          {MOBILE_TABS.map(({ label, href, Icon, match }) => {
            const isActive = match(pathname);
            return (
              <Link
                key={label}
                href={href}
                className={`mobile-tab-item ${isActive ? 'is-active' : ''}`}
              >
                {isActive && <span aria-hidden="true" className="mobile-tab-indicator" />}
                <MobileTabIcon href={href} active={isActive} />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
