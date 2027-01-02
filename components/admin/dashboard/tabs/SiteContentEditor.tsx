'use client';

import React, { useState, useEffect } from 'react';
import {
  SITE_CONTENT_DEFAULTS,
  SitePageKey,
  siteContentService,
} from '@/services/siteContent.service';
import { Save, RotateCcw, Plus, Trash2, ChevronDown, ChevronRight, Globe, ExternalLink } from 'lucide-react';

interface SiteContentEditorProps {
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

const PAGE_TABS: Array<{ key: SitePageKey; label: string; previewPath: string }> = [
  { key: 'home', label: 'Home Page', previewPath: '/' },
  { key: 'about', label: 'About Page', previewPath: '/about' },
  { key: 'services', label: 'Services Page', previewPath: '/services' },
  { key: 'serviceDetails', label: 'Service Details (5)', previewPath: '/services/brand-identity' },
  { key: 'industries', label: 'Industries Page', previewPath: '/industries' },
  { key: 'industryDetails', label: 'Industry Details (16)', previewPath: '/industries/manufacturing' },
  { key: 'caseStudies', label: 'Case Studies', previewPath: '/case-studies' },
  { key: 'contact', label: 'Contact Page', previewPath: '/contact' },
  { key: 'global', label: 'Global (Footer & Popup)', previewPath: '/' },
];

function humanizeKey(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/(\d+)/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export default function SiteContentEditor({ showToast }: SiteContentEditorProps) {
  const [activePage, setActivePage] = useState<SitePageKey>('home');
  const [content, setContent] = useState<any>(SITE_CONTENT_DEFAULTS.home);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const loaded = await siteContentService.getPageContent(activePage);
        if (mounted) {
          setContent(structuredClone(loaded));
          const keys = Object.keys(loaded || {});
          const initialOpen: Record<string, boolean> = {};
          if (keys[0]) initialOpen[keys[0]] = true;
          setOpenSections(initialOpen);
        }
      } catch {
        if (mounted) setContent(structuredClone(SITE_CONTENT_DEFAULTS[activePage]));
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [activePage]);

  const updateAtPath = (path: (string | number)[], value: any) => {
    setContent((prev: any) => {
      const next = structuredClone(prev);
      let curr = next;
      for (let i = 0; i < path.length - 1; i++) {
        curr = curr[path[i]];
      }
      curr[path[path.length - 1]] = value;
      return next;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await siteContentService.savePageContent(activePage, content);
      showToast(`${PAGE_TABS.find((p) => p.key === activePage)?.label} saved and live on website!`, 'success');
    } catch (err: any) {
      console.error(err);
      showToast(err?.message || 'Failed to save page content', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    try {
      const defaults = await siteContentService.resetPageContent(activePage);
      setContent(structuredClone(defaults));
      showToast('Reset to default copy!', 'info');
    } catch (err: any) {
      showToast(err?.message || 'Failed to reset', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSeedAll = async () => {
    setSaving(true);
    try {
      for (const tab of PAGE_TABS) {
        const existing = await siteContentService.getPageContent(tab.key);
        await siteContentService.savePageContent(tab.key, existing);
      }
      showToast('All 9 page & detail content records seeded to Firestore!', 'success');
    } catch (err: any) {
      showToast(err?.message || 'Failed to seed all pages', 'error');
    } finally {
      setSaving(false);
    }
  };

  const renderField = (label: string, value: any, path: (string | number)[]) => {
    if (typeof value === 'string') {
      const isLong = value.length > 75 || value.includes('\n');
      return (
        <div key={path.join('.')} className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {humanizeKey(label)}
          </label>
          {isLong ? (
            <textarea
              rows={3}
              value={value}
              onChange={(e) => updateAtPath(path, e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:border-[#FF4D00] resize-y"
            />
          ) : (
            <input
              type="text"
              value={value}
              onChange={(e) => updateAtPath(path, e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:border-[#FF4D00]"
            />
          )}
        </div>
      );
    }

    if (Array.isArray(value)) {
      const isStringArray = value.every((v) => typeof v === 'string');
      if (isStringArray) {
        return (
          <div key={path.join('.')} className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {humanizeKey(label)} ({value.length})
              </label>
              <button
                type="button"
                onClick={() => updateAtPath(path, [...value, ''])}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#FF4D00] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {value.map((item: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => {
                      const next = [...value];
                      next[idx] = e.target.value;
                      updateAtPath(path, next);
                    }}
                    className="flex-1 px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white focus:outline-none focus:border-[#FF4D00]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = value.filter((_: any, i: number) => i !== idx);
                      updateAtPath(path, next);
                    }}
                    className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg cursor-pointer"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // Array of objects (FAQs, Testimonials, Steps, etc.)
      return (
        <div key={path.join('.')} className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {humanizeKey(label)} ({value.length})
            </label>
            {value.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const template = structuredClone(value[value.length - 1]);
                  Object.keys(template).forEach((k) => {
                    if (typeof template[k] === 'string') template[k] = k === 'num' ? `0${value.length + 1}` : '';
                    else if (Array.isArray(template[k])) template[k] = [];
                  });
                  updateAtPath(path, [...value, template]);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#FF4D00] hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Item
              </button>
            )}
          </div>
          <div className="flex flex-col gap-3">
            {value.map((obj: any, idx: number) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                  <span className="font-mono text-xs font-bold text-[#FF4D00]">
                    #{idx + 1} {obj.title || obj.author || obj.q || obj.label || ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateAtPath(path, value.filter((_: any, i: number) => i !== idx))}
                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-500 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {Object.keys(obj).map((subKey) => {
                    const subVal = obj[subKey];
                    const fullSpan =
                      Array.isArray(subVal) ||
                      (typeof subVal === 'string' && (subVal.length > 65 || subVal.includes('\n')));
                    return (
                      <div key={subKey} className={fullSpan ? 'md:col-span-2' : ''}>
                        {renderField(subKey, subVal, [...path, idx, subKey])}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const activeMeta = PAGE_TABS.find((p) => p.key === activePage)!;

  return (
    <div className="space-y-6">
      {/* Page Selector Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-3xl p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {PAGE_TABS.map((tab) => {
            const active = activePage === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActivePage(tab.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FF4D00] text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={activeMeta.previewPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
          >
            <Globe className="w-3.5 h-3.5" /> View Live <ExternalLink className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={handleReset}
            disabled={saving || loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
          </button>
          <button
            type="button"
            onClick={handleSeedAll}
            disabled={saving || loading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors cursor-pointer disabled:opacity-50"
          >
            Seed All to DB
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving || loading}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white text-xs font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save & Publish'}
          </button>
        </div>
      </div>

      {/* Sections Editor */}
      {loading ? (
        <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-3xl p-16 text-center text-zinc-400 font-semibold animate-pulse">
          Loading {activeMeta.label} content...
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {Object.keys(content || {}).map((sectionKey) => {
            const sectionVal = content[sectionKey];
            const isOpen = !!openSections[sectionKey];
            return (
              <div
                key={sectionKey}
                className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-3xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }))
                  }
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#FF4D00]" />
                    <span className="text-base font-extrabold text-zinc-900 dark:text-white">
                      {humanizeKey(sectionKey)} Section
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-zinc-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-6 pt-2 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col gap-5">
                    {typeof sectionVal === 'object' && !Array.isArray(sectionVal) ? (
                      Object.keys(sectionVal).map((fieldKey) =>
                        renderField(fieldKey, sectionVal[fieldKey], [sectionKey, fieldKey])
                      )
                    ) : (
                      renderField(sectionKey, sectionVal, [sectionKey])
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
