/* eslint-disable @next/next/no-img-element */
import React from 'react';

interface Testimonial {
  num: string;
  company: string;
  industry: string;
  quote: string;
  author: string;
  role: string;
  metricNum: string;
  metricLabel: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    num: '01',
    company: 'Surat Brand Partner',
    industry: 'Brand & Marketing',
    quote:
      'Astronuts creative lab is one of only marketing agency in surat who truly works on your brand and provide tailored solution. Krupa Dalal has a unique perspective that can give your brand a needed x-factor. They provide all the services at one place including brand creation, brand guidelines, social media marketing, performance marketing and strategies.',
    author: 'Mayank Thakkar',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Highly Recommended',
  },
  {
    num: '02',
    company: 'Growth Partner',
    industry: 'Digital Strategy',
    quote:
      'We had pleasure working with Astronuts. The founder Krupa Dalal and team is highly professional, data driven and proactive in identifying growth opportunities. We highly recommend Astronuts — reliable and result oriented digital marketing partner!',
    author: 'Jaya Pahlajani',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Data-Driven ROI',
  },
  {
    num: '03',
    company: 'Creative Partner',
    industry: 'Social & Brand',
    quote:
      'Krupa and her team are excellent at what they do. They provide great support in crafting effective digital marketing strategies and building strong brands. Highly recommend their services!',
    author: 'Shriya Beats',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Verified Client',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="ts-sec">
      <div className="hd rv">
        <div>
          <h2>What our <span style={{ color: 'var(--ac)' }}>partners say.</span></h2>
        </div>
        <p>Verified reviews from founders, brands, and partners who build and scale with us.</p>
      </div>

      <div className="ts-deck">
        {TESTIMONIALS.map((t) => (
          <div key={t.num} className="ts-item rv">
            <div className="ts-item-head">
              <div className="ts-meta">
                <span className="ts-num">{t.num}</span>
                <span className="ts-co">{t.company}</span>
              </div>
              <span className="ts-tag">{t.industry}</span>
            </div>

            <p className="ts-quote">
              “{t.quote}”
            </p>

            <div className="ts-item-foot">
              <div className="ts-author">
                <h4>{t.author}</h4>
                <p>{t.role}</p>
              </div>
              <div className="ts-kpi">
                <span className="ts-kpi-val">{t.metricNum}</span>
                <span className="ts-kpi-lbl">{t.metricLabel}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ts-bar rv">
        <div className="ts-bar-cell">
          <b>₹1,500 Cr+</b>
          <span>Revenue Generated</span>
        </div>
        <div className="ts-bar-cell">
          <b>4.5 / 5</b>
          <span>Reviews on Internshala</span>
        </div>
        <div className="ts-bar-cell">
          <b>25+</b>
          <span>Combined Team Members</span>
        </div>
        <div className="ts-bar-cell">
          <b>300+</b>
          <span>Brand Flagships Worked On</span>
        </div>
      </div>
    </section>
  );
}
