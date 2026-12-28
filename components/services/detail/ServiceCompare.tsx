'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServiceDetailData } from './serviceDetailData';

export default function ServiceCompare({ data }: { data: ServiceDetailData }) {
  return (
    <section
      id="compare"
      className="relative w-full py-24 sm:py-28 px-6 sm:px-10 lg:px-16 border-b border-white/[0.08] bg-[#070605]"
    >
      <div className="max-w-[1440px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D00] font-semibold block mb-2">
              WHICH DO YOU NEED
            </span>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F2EDE6] uppercase leading-[0.95]"
              style={{ fontFamily: 'var(--d)' }}
            >
              {data.compareTitle}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="font-body text-sm text-white/60" style={{ fontFamily: 'var(--b)' }}>
              {data.compareSubtitle}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#FF4D00] text-[#FF4D00] hover:bg-[#FF4D00] hover:text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all whitespace-nowrap"
            >
              <span>Discuss your project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0c0a08]">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02]">
                <th className="py-4 px-6 font-mono text-xs uppercase tracking-widest text-white/45 w-[22%]">
                  CRITERION
                </th>
                {data.compareHeaders.map((h, i) => (
                  <th
                    key={i}
                    className={`py-4 px-6 font-display text-base font-bold uppercase tracking-tight w-[26%] ${
                      i === 1 ? 'text-[#FF4D00]' : 'text-[#F2EDE6]'
                    }`}
                    style={{ fontFamily: 'var(--d)' }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {data.compareRows.map((row) => (
                <tr key={row.num} className="hover:bg-white/[0.015] transition-colors">
                  <td className="py-5 px-6 font-mono text-xs uppercase tracking-wider text-white/60">
                    <span className="text-[#FF4D00] mr-2">{row.num}</span>
                    {row.criterion}
                  </td>
                  <td className="py-5 px-6 font-body text-sm text-white/75" style={{ fontFamily: 'var(--b)' }}>
                    {row.col1}
                  </td>
                  <td className="py-5 px-6 font-body text-sm text-[#F2EDE6] font-medium" style={{ fontFamily: 'var(--b)' }}>
                    {row.col2}
                  </td>
                  <td className="py-5 px-6 font-body text-sm text-white/75" style={{ fontFamily: 'var(--b)' }}>
                    {row.col3}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
