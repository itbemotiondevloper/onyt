'use client';

/* eslint-disable @next/next/no-img-element */
import { useSiteContent } from '@/hooks/useSiteContent';

export default function About() {
  const { data } = useSiteContent('home');

  return (
    <section id="about" className="relative py-24 sm:py-32 lg:py-40 border-b border-[var(--ln)] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="in">
          <div className="about-left rv">
            <h2>{data.about.heading}</h2>
          </div>
          <p className="st" id="st" data-raw={data.about.statement}>
            {data.about.statement}
          </p>
        </div>
      </div>
    </section>
  );
}
