'use client';

import React, { useState, useEffect, useRef } from 'react';
import { seoService, SchemaTemplate } from '@/services/seo.service';
import { Plus, Edit2, Trash2, Code, X, Check, Sparkles } from 'lucide-react';

const PAGE_TYPE_OPTIONS = ['Static Page', 'Service Page', 'Case Study', 'Blog Post', 'All Pages'];

const AVAILABLE_TOKENS = [
  '{{pageTitle}}',
  '{{pageDescription}}',
  '{{pageUrl}}',
  '{{primaryImage}}',
  '{{siteName}}',
  '{{siteUrl}}',
  '{{authorName}}',
  '{{datePublished}}',
  '{{businessEmail}}',
  '{{businessPhone}}',
];

const STARTER_TEMPLATES: Array<{ label: string; schemaType: string; json: string; applicableTo: string[] }> = [
  {
    label: 'Organization',
    schemaType: 'Organization',
    applicableTo: ['All Pages'],
    json: JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'onyt',
        url: '{{siteUrl}}',
        logo: '{{siteUrl}}/logo.png',
        email: 'hello@onyt.in',
        telephone: '+91 90339 21032',
      },
      null,
      2
    ),
  },
  {
    label: 'Service',
    schemaType: 'Service',
    applicableTo: ['Service Page'],
    json: JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: '{{pageTitle}}',
        description: '{{pageDescription}}',
        provider: { '@type': 'Organization', name: 'onyt', url: '{{siteUrl}}' },
        url: '{{pageUrl}}',
      },
      null,
      2
    ),
  },
  {
    label: 'Article / Case Study',
    schemaType: 'Article',
    applicableTo: ['Case Study', 'Blog Post'],
    json: JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: '{{pageTitle}}',
        description: '{{pageDescription}}',
        image: '{{primaryImage}}',
        author: { '@type': 'Organization', name: 'onyt' },
        datePublished: '{{datePublished}}',
      },
      null,
      2
    ),
  },
];

export default function SchemaTemplatesPage() {
  const [templates, setTemplates] = useState<SchemaTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [schemaType, setSchemaType] = useState('Organization');
  const [applicableTo, setApplicableTo] = useState<string[]>(['All Pages']);
  const [jsonTemplate, setJsonTemplate] = useState(STARTER_TEMPLATES[0].json);
  const [jsonError, setJsonError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const list = await seoService.getSchemaTemplates();
      setTemplates(list);
      setLoading(false);
    };
    load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setSchemaType('Organization');
    setApplicableTo(['All Pages']);
    setJsonTemplate(STARTER_TEMPLATES[0].json);
    setJsonError('');
    setModalOpen(true);
  };

  const openEdit = (t: SchemaTemplate) => {
    setEditingId(t.id);
    setName(t.name);
    setDescription(t.description || '');
    setSchemaType(t.schemaType || 'Organization');
    setApplicableTo(t.applicableTo || ['All Pages']);
    setJsonTemplate(t.jsonTemplate);
    setJsonError('');
    setModalOpen(true);
  };

  const insertToken = (token: string) => {
    const el = textareaRef.current;
    if (!el) {
      setJsonTemplate((prev) => prev + token);
      return;
    }
    const start = el.selectionStart ?? jsonTemplate.length;
    const end = el.selectionEnd ?? jsonTemplate.length;
    const next = jsonTemplate.slice(0, start) + token + jsonTemplate.slice(end);
    setJsonTemplate(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    }, 10);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setJsonError('');
    try {
      JSON.parse(jsonTemplate);
    } catch (err: any) {
      setJsonError('Invalid JSON-LD syntax: ' + err.message);
      return;
    }

    setSaving(true);
    try {
      const now = new Date().toISOString();
      const nextList = editingId
        ? templates.map((t) =>
            t.id === editingId
              ? { ...t, name: name.trim(), description: description.trim(), schemaType, applicableTo, jsonTemplate, updatedAt: now }
              : t
          )
        : [
            ...templates,
            {
              id: `tpl_${Date.now()}`,
              name: name.trim(),
              description: description.trim(),
              schemaType,
              applicableTo,
              jsonTemplate,
              createdAt: now,
              updatedAt: now,
            },
          ];

      await seoService.saveSchemaTemplates(nextList);
      setTemplates(nextList);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const nextList = templates.filter((t) => t.id !== id);
    await seoService.saveSchemaTemplates(nextList);
    setTemplates(nextList);
  };

  const filtered = templates.filter((t) =>
    activeFilter === 'All' ? true : t.applicableTo?.includes(activeFilter)
  );

  return (
    <div className="p-6 md:p-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <div>
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
            <Code className="w-5 h-5 text-[#FF4D00]" />
            JSON-LD Schema Templates
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Create reusable structured data templates with dynamic page variables.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white text-xs font-bold shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" /> New Schema Template
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', ...PAGE_TYPE_OPTIONS].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setActiveFilter(opt)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              activeFilter === opt
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-16 text-center text-zinc-400 text-sm animate-pulse">Loading schema templates...</div>
      ) : filtered.length === 0 ? (
        <div className="py-14 text-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-3">
          <Sparkles className="w-8 h-8 text-[#FF4D00] mx-auto" />
          <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">No schema templates yet</p>
          <p className="text-xs text-zinc-400">Create your first Organization, Service, or Article JSON-LD template.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#FF4D00]">
                      {t.schemaType}
                    </span>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white mt-0.5">{t.name}</h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(t)}
                      className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(t.id)}
                      className="p-2 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {t.description && <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{t.description}</p>}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {t.applicableTo?.map((a) => (
                  <span
                    key={a}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white">
                {editingId ? 'Edit Schema Template' : 'New Schema Template'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {STARTER_TEMPLATES.map((st) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => {
                    setSchemaType(st.schemaType);
                    setApplicableTo(st.applicableTo);
                    setJsonTemplate(st.json);
                    if (!name) setName(`${st.label} Schema`);
                  }}
                  className="px-3 py-1 rounded-full text-[11px] font-bold border border-zinc-200 dark:border-zinc-800 hover:border-[#FF4D00] text-zinc-600 dark:text-zinc-300 cursor-pointer"
                >
                  Use {st.label} Preset
                </button>
              ))}
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    Template Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Service Page Schema"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                    @type
                  </label>
                  <input
                    type="text"
                    value={schemaType}
                    onChange={(e) => setSchemaType(e.target.value)}
                    placeholder="Organization, Service, Article..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Applicable Page Types
                </label>
                <div className="flex flex-wrap gap-2">
                  {PAGE_TYPE_OPTIONS.map((opt) => {
                    const active = applicableTo.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setApplicableTo((prev) =>
                            prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt]
                          )
                        }
                        className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                          active
                            ? 'bg-[#FF4D00] text-white border-[#FF4D00]'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-500'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  Insert Variable Token
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {AVAILABLE_TOKENS.map((tok) => (
                    <button
                      key={tok}
                      type="button"
                      onClick={() => insertToken(tok)}
                      className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 font-mono text-[10px] text-zinc-700 dark:text-zinc-300 hover:text-[#FF4D00] cursor-pointer"
                    >
                      {tok}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">
                  JSON-LD Template *
                </label>
                <textarea
                  ref={textareaRef}
                  rows={9}
                  required
                  value={jsonTemplate}
                  onChange={(e) => setJsonTemplate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono text-xs"
                />
                {jsonError && <p className="text-xs text-rose-500 font-semibold mt-1">{jsonError}</p>}
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#FF4D00] hover:bg-[#FF6002] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" /> {saving ? 'Saving...' : 'Save Template'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
