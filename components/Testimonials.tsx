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
    company: 'Brand Partner',
    industry: 'Brand & Marketing',
    quote:
      'onyt truly works on your brand and provides tailored solutions, all in one place. Krupa Dalal and her team gave me a truly professional service. Highly recommended.',
    author: 'Mayank Thakkar',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Highly Recommended',
  },
  {
    num: '02',
    company: 'Creative Partner',
    industry: 'Digital Strategy',
    quote:
      'Krupa and her team are excellent. Great support with digital marketing strategies and building strong brands. Highly recommend their services!',
    author: 'Shriya Beats',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Verified Client',
  },
  {
    num: '03',
    company: 'Growth Partner',
    industry: 'Performance Marketing',
    quote:
      'Krupa Dalal and team are highly professional, data driven and proactive in spotting growth opportunities. A reliable, result oriented digital marketing partner!',
    author: 'Jaya Pahlajani',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Data-Driven ROI',
  },
  {
    num: '04',
    company: 'Brand Partner',
    industry: 'Creative Direction',
    quote:
      'Wonderful experience. Creative ideas and a team worth working with.',
    author: 'Jinaay Shah (Jinay Chawala)',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Creative Partner',
  },
  {
    num: '05',
    company: 'Studio Client',
    industry: 'Workflow & Delivery',
    quote:
      'Hardworking team with great experience and a professional workflow.',
    author: 'Bhaumik Bhatt',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Verified Client',
  },
  {
    num: '06',
    company: 'Social Partner',
    industry: 'Social & Product Growth',
    quote:
      'Best service and experience from the onyt team. Experts I highly recommend for growing your product or social media.',
    author: 'Sandipa Thesiya',
    role: '5 ★ Google Review',
    metricNum: '5.0 ★',
    metricLabel: 'Highly Recommended',
  },
  {
    num: '07',
    company: 'Growth Partner',
    industry: 'Brand & Results',
    quote:
      "I've had the pleasure of working with onyt and I'm blown away by their exceptional service and results! Thank u guys!",
    author: 'keerthana padmanabhan',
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

      <div className="ts-marquee">
        <div className="ts-track">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
            <div
              key={`${t.num}-${idx}`}
              className="ts-item"
              aria-hidden={idx >= TESTIMONIALS.length}
            >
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
