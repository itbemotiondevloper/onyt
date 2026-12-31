'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { leadsService } from '@/services/leads.service';
import { ConfirmModalData } from '../ConfirmModal';

interface LeadsTabProps {
  type: 'leads' | 'contacts';
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
  setConfirmModal: (modal: ConfirmModalData | null) => void;
}

const STATUS_BADGE_CLASSES: Record<string, string> = {
  New: 'border-[#FF4D00]/40 bg-[#FF4D00]/10 text-[#FF4D00]',
  Contacted: 'border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400',
  'In Progress': 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  Qualified: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Closed: 'border-zinc-400/30 bg-zinc-500/10 text-zinc-600 dark:text-zinc-300',
  Resolved: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Lost: 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400',
  'Not Interested': 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

const SOURCE_BADGE_CLASSES: Record<string, string> = {
  'Contact Page': 'bg-zinc-900 text-white dark:bg-white/10 dark:text-white border-zinc-800 dark:border-white/15',
  'Popup Modal': 'bg-[#FF4D00]/15 text-[#FF4D00] border-[#FF4D00]/30',
  'CTA Quick Form': 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
};

export default function LeadsTab({ type, showToast, setConfirmModal }: LeadsTabProps) {
  const [allData, setAllData] = useState<any[]>([]);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [search, setSearch] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Editing state
  const [editingLead, setEditingLead] = useState<any>(null);
  const [leadForm, setLeadForm] = useState({ status: '', lastContactedDate: '', callNotes: '' });
  const [savingLead, setSavingLead] = useState(false);

  const loadData = async (clearFilters = false) => {
    setLoading(true);
    try {
      const rawDocs =
        type === 'leads'
          ? await leadsService.getDemoRequests()
          : await leadsService.getContactMessages();

      setAllData(rawDocs);

      const filtered = rawDocs.filter((item: any) => {
        if (!clearFilters && statusFilter && item.status !== statusFilter) return false;
        if (!clearFilters && sourceFilter) {
          const itemSource = item.source || 'Website Form';
          if (itemSource !== sourceFilter) return false;
        }
        if (!clearFilters && startDate && new Date(item.createdAt) < new Date(startDate)) return false;
        if (!clearFilters && endDate && new Date(item.createdAt) > new Date(endDate + 'T23:59:59')) return false;
        if (!clearFilters && search) {
          const searchLower = search.toLowerCase();
          const servicesStr = Array.isArray(item.lookingFor || item.services)
            ? (item.lookingFor || item.services).join(' ').toLowerCase()
            : String(item.lookingFor || item.services || '').toLowerCase();
          return (
            item.name?.toLowerCase().includes(searchLower) ||
            item.email?.toLowerCase().includes(searchLower) ||
            item.phone?.toLowerCase().includes(searchLower) ||
            (item.companyName || item.businessName)?.toLowerCase().includes(searchLower) ||
            item.companyBrief?.toLowerCase().includes(searchLower) ||
            item.message?.toLowerCase().includes(searchLower) ||
            item.source?.toLowerCase().includes(searchLower) ||
            servicesStr.includes(searchLower)
          );
        }
        return true;
      });
      setData(filtered);
    } catch (err: any) {
      console.error(err);
      showToast('Failed to load enquiries', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [type]);

  const stats = useMemo(() => {
    const total = allData.length;
    const newCount = allData.filter((i) => (i.status || 'New') === 'New').length;
    const activeCount = allData.filter((i) =>
      ['Contacted', 'In Progress', 'Qualified'].includes(i.status)
    ).length;
    const closedCount = allData.filter((i) =>
      ['Closed', 'Resolved'].includes(i.status)
    ).length;
    return { total, newCount, activeCount, closedCount };
  }, [allData]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadData();
  };

  const handleClearFilters = () => {
    setSearch('');
    setSourceFilter('');
    setStatusFilter('');
    setStartDate('');
    setEndDate('');
    loadData(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingLead(item);
    setLeadForm({
      status: item.status || 'New',
      lastContactedDate: item.lastContactedDate
        ? new Date(item.lastContactedDate).toISOString().slice(0, 16)
        : '',
      callNotes: item.callNotes || '',
    });
  };

  const handleSaveLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLead) return;
    setSavingLead(true);
    try {
      const parsedDate = leadForm.lastContactedDate ? new Date(leadForm.lastContactedDate) : null;
      const updates = {
        status: leadForm.status,
        lastContactedDate: parsedDate,
        callNotes: leadForm.callNotes || '',
      };

      if (type === 'leads') {
        await leadsService.updateDemoRequest(editingLead._id, updates);
      } else {
        await leadsService.updateContactMessage(editingLead._id, updates);
      }

      const updatedDoc = {
        ...editingLead,
        status: updates.status,
        lastContactedDate: parsedDate ? parsedDate.toISOString() : null,
        callNotes: updates.callNotes,
        updatedAt: new Date().toISOString(),
      };

      setData((prev) => prev.map((item) => (item._id === editingLead._id ? updatedDoc : item)));
      setAllData((prev) => prev.map((item) => (item._id === editingLead._id ? updatedDoc : item)));
      setEditingLead(null);
      showToast('Enquiry updated successfully!', 'success');
    } catch (err: any) {
      console.error(err);
      showToast('Failed to update enquiry', 'error');
    } finally {
      setSavingLead(false);
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const foundItem = data.find((item) => item._id === id);
      if (!foundItem) return;

      const parsedDate = foundItem.lastContactedDate ? new Date(foundItem.lastContactedDate) : null;
      const updates = {
        status: newStatus,
        lastContactedDate: parsedDate,
        callNotes: foundItem.callNotes || '',
      };

      if (type === 'leads') {
        await leadsService.updateDemoRequest(id, updates);
      } else {
        await leadsService.updateContactMessage(id, updates);
      }

      const patch = (arr: any[]) =>
        arr.map((item) =>
          item._id === id ? { ...item, status: newStatus, updatedAt: new Date().toISOString() } : item
        );
      setData(patch);
      setAllData(patch);
      showToast('Status updated successfully!', 'success');
    } catch (err: any) {
      console.error(err);
      showToast(err.message || 'Failed to update status', 'error');
    }
  };

  const handleDelete = (id: string) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Enquiry',
      message: 'Are you sure you want to permanently delete this enquiry? This action cannot be undone.',
      onConfirm: async () => {
        try {
          if (type === 'leads') {
            await leadsService.deleteDemoRequest(id);
          } else {
            await leadsService.deleteContactMessage(id);
          }
          setData((prev) => prev.filter((item) => item._id !== id));
          setAllData((prev) => prev.filter((item) => item._id !== id));
          showToast('Enquiry deleted successfully!', 'success');
        } catch (err: any) {
          console.error(err);
          showToast(err.message || 'Failed to delete enquiry', 'error');
        }
      },
    });
  };

  const handleClearAll = () => {
    setConfirmModal({
      isOpen: true,
      title: 'Clear All Enquiries',
      message:
        'Are you sure you want to permanently delete all previous enquiries? This action cannot be undone.',
      onConfirm: async () => {
        try {
          if (type === 'leads') {
            await leadsService.clearAllDemoRequests();
          } else {
            await leadsService.clearAllContactMessages();
          }
          setData([]);
          setAllData([]);
          showToast('All enquiries deleted successfully!', 'success');
        } catch (err: any) {
          console.error(err);
          showToast(err.message || 'Failed to clear enquiries', 'error');
        }
      },
    });
  };

  const handleExportCSV = () => {
    try {
      const headers = [
        'Name',
        'Brand / Company',
        'Email',
        'Phone',
        'Source',
        'Services',
        'Company Brief',
        'Message',
        'Status',
        'Submitted At',
        'Last Contacted',
        'Call Notes',
      ];

      const rows = data.map((item: any) => {
        const servicesStr = Array.isArray(item.lookingFor || item.services)
          ? (item.lookingFor || item.services).join('; ')
          : item.lookingFor || item.services || '';
        return [
          `"${(item.name || '').replace(/"/g, '""')}"`,
          `"${(item.companyName || item.businessName || '').replace(/"/g, '""')}"`,
          `"${(item.email || '').replace(/"/g, '""')}"`,
          `"${(item.phone || '').replace(/"/g, '""')}"`,
          `"${(item.source || 'Website Form').replace(/"/g, '""')}"`,
          `"${servicesStr.replace(/"/g, '""')}"`,
          `"${(item.companyBrief || '').replace(/"/g, '""')}"`,
          `"${(item.message || '').replace(/"/g, '""')}"`,
          `"${(item.status || '').replace(/"/g, '""')}"`,
          `"${item.createdAt ? new Date(item.createdAt).toLocaleString() : ''}"`,
          `"${item.lastContactedDate ? new Date(item.lastContactedDate).toLocaleString() : ''}"`,
          `"${(item.callNotes || '').replace(/"/g, '""')}"`,
        ].join(',');
      });

      const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `onyt_enquiries_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Exported successfully!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Export failed', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-4 sm:p-5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
            Total Enquiries
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mt-1">
            {stats.total}
          </div>
        </div>
        <div className="bg-white dark:bg-[#121214] border border-[#FF4D00]/30 rounded-2xl p-4 sm:p-5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF4D00]">
            New / Unread
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#FF4D00] mt-1">
            {stats.newCount}
          </div>
        </div>
        <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-4 sm:p-5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
            In Progress / Qualified
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mt-1">
            {stats.activeCount}
          </div>
        </div>
        <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-4 sm:p-5">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
            Closed / Resolved
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white mt-1">
            {stats.closedCount}
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white dark:bg-[#121214] border border-zinc-200 dark:border-zinc-800/80 rounded-3xl shadow-sm overflow-hidden">
        {/* Search & Filter Bar */}
        <div className="p-5 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-black/20">
          <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-3 items-end flex-wrap">
            <div className="w-full lg:flex-1 min-w-[220px]">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 mb-1">
                Search
              </label>
              <input
                type="text"
                placeholder="Name, brand, email, phone, services, or brief..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:border-[#FF4D00]"
              />
            </div>

            <div className="w-full sm:w-auto">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 mb-1">
                Form Source
              </label>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:border-[#FF4D00]"
              >
                <option value="">All Sources</option>
                <option value="Contact Page">Contact Page</option>
                <option value="Popup Modal">Popup Modal</option>
                <option value="CTA Quick Form">CTA Quick Form</option>
              </select>
            </div>

            <div className="w-full sm:w-auto">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 mb-1">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:border-[#FF4D00]"
              >
                <option value="">All Statuses</option>
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="In Progress">In Progress</option>
                <option value="Qualified">Qualified</option>
                <option value="Closed">Closed</option>
                <option value="Lost">Lost</option>
                <option value="Not Interested">Not Interested</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="w-full sm:w-auto">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 mb-1">
                From
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:border-[#FF4D00]"
              />
            </div>

            <div className="w-full sm:w-auto">
              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-zinc-500 mb-1">
                To
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:border-[#FF4D00]"
              />
            </div>

            <div className="w-full sm:w-auto flex flex-wrap gap-2">
              <button
                type="submit"
                className="bg-[#FF4D00] hover:bg-[#FF6002] text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Apply
              </button>
              <button
                type="button"
                onClick={handleExportCSV}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                Export CSV
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Clear All
              </button>
              {(search || sourceFilter || statusFilter || startDate || endDate) && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 px-4 py-2 rounded-xl text-xs font-bold hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table Content */}
        {loading ? (
          <div className="text-center py-20 text-zinc-400 font-semibold animate-pulse flex flex-col items-center justify-center">
            <div className="w-8 h-8 border-4 border-zinc-200 dark:border-zinc-800 border-t-[#FF4D00] rounded-full animate-spin mb-3"></div>
            Loading enquiries...
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-16 text-zinc-400 text-xs">
            No enquiries found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-black/10">
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Client / Brand
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Contact
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Services
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Source
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Brief / Message
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Status
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                    Date
                  </th>
                  <th className="py-3 px-4 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60 text-xs">
                {data.map((item) => {
                  const servicesArr: string[] = Array.isArray(item.lookingFor || item.services)
                    ? item.lookingFor || item.services
                    : item.lookingFor || item.services
                      ? [String(item.lookingFor || item.services)]
                      : [];
                  const sourceLabel = item.source || 'Website Form';
                  const brandLabel = item.businessName || item.companyName || '';
                  const statusValue = item.status || 'New';

                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-zinc-900 dark:text-white">
                          {item.name || 'N/A'}
                        </div>
                        {brandLabel && (
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {brandLabel}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="text-zinc-700 dark:text-zinc-300 font-medium">
                          {item.email || 'N/A'}
                        </div>
                        {item.phone && item.phone !== 'Not provided' && (
                          <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                            {item.phone}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 max-w-[220px]">
                        <div className="flex flex-wrap gap-1">
                          {servicesArr.length > 0 ? (
                            servicesArr.map((svc, idx) => (
                              <span
                                key={idx}
                                className="inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                              >
                                {svc}
                              </span>
                            ))
                          ) : (
                            <span className="text-zinc-400">—</span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            SOURCE_BADGE_CLASSES[sourceLabel] ||
                            'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                          }`}
                        >
                          {sourceLabel}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-400 max-w-[240px]">
                        <div className="truncate">{item.companyBrief || item.message || '—'}</div>
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={statusValue}
                          onChange={(e) => handleUpdateStatus(item._id, e.target.value)}
                          className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border focus:outline-none cursor-pointer ${
                            STATUS_BADGE_CLASSES[statusValue] ||
                            'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Qualified">Qualified</option>
                          <option value="Closed">Closed</option>
                          <option value="Lost">Lost</option>
                          <option value="Not Interested">Not Interested</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4 text-zinc-500 whitespace-nowrap">
                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '—'}
                      </td>

                      <td className="py-3.5 px-4 text-right space-x-3 whitespace-nowrap">
                        <button
                          onClick={() => handleOpenEdit(item)}
                          className="text-zinc-700 dark:text-zinc-200 hover:text-[#FF4D00] dark:hover:text-[#FF4D00] font-bold text-xs cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="text-red-500 hover:text-red-700 font-bold text-xs cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit / Details Modal */}
      {editingLead && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#111111] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-up">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-xl font-bold text-[#111111] dark:text-white">
                Enquiry Details
              </h3>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                  SOURCE_BADGE_CLASSES[editingLead.source || 'Website Form'] ||
                  'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                }`}
              >
                {editingLead.source || 'Website Form'}
              </span>
            </div>

            {/* Readonly Info Section */}
            <div className="mb-6 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                    Name
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-white">{editingLead.name}</span>
                </div>
                {(editingLead.companyName || editingLead.businessName) && (
                  <div>
                    <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                      Brand / Company
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-white">
                      {editingLead.companyName || editingLead.businessName}
                    </span>
                  </div>
                )}
                <div>
                  <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                    Email
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-white">{editingLead.email}</span>
                </div>
                <div>
                  <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                    Phone
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-white">{editingLead.phone}</span>
                </div>
                <div>
                  <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                    Submitted
                  </span>
                  <span className="font-medium text-zinc-900 dark:text-white">
                    {new Date(editingLead.createdAt).toLocaleString()}
                  </span>
                </div>
                {(editingLead.services || editingLead.lookingFor) && (
                  <div className="sm:col-span-2">
                    <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block mb-1">
                      Services Requested
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(Array.isArray(editingLead.lookingFor || editingLead.services)
                        ? editingLead.lookingFor || editingLead.services
                        : [String(editingLead.lookingFor || editingLead.services)]
                      ).map((svc: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-200/70 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {editingLead.companyBrief && (
                  <div className="sm:col-span-2">
                    <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                      Company Brief
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-white whitespace-pre-wrap">
                      {editingLead.companyBrief}
                    </span>
                  </div>
                )}
                {editingLead.message && (
                  <div className="sm:col-span-2">
                    <span className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider block">
                      Project &amp; Goals
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-white whitespace-pre-wrap">
                      {editingLead.message}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Editable Form Section */}
            <form onSubmit={handleSaveLead} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Status
                  </label>
                  <select
                    value={leadForm.status}
                    onChange={(e) => setLeadForm({ ...leadForm, status: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#F8F9FA] dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white"
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Closed">Closed</option>
                    <option value="Lost">Lost</option>
                    <option value="Not Interested">Not Interested</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Last Contacted
                  </label>
                  <input
                    type="datetime-local"
                    value={leadForm.lastContactedDate}
                    onChange={(e) => setLeadForm({ ...leadForm, lastContactedDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#F8F9FA] dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Call Notes / Updates
                </label>
                <textarea
                  rows={4}
                  value={leadForm.callNotes}
                  onChange={(e) => setLeadForm({ ...leadForm, callNotes: e.target.value })}
                  placeholder="Enter details from the call..."
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#F8F9FA] dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white font-normal resize-y"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEditingLead(null)}
                  className="flex-1 px-4 py-2.5 font-bold text-sm text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={savingLead}
                  className="flex-1 bg-[#FF4D00] hover:bg-[#FF6002] text-white py-2.5 rounded-full text-sm font-bold transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {savingLead ? 'Saving...' : 'Save Updates'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
