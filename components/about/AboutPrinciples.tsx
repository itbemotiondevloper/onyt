'use client';

import React, { useEffect, useRef } from 'react';

interface PrincipleItem {
  num: string;
  title: string;
  desc: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    num: '01',
    title: 'Clarity over jargon',
    desc: "You'll always know what we're doing and why.",
  },
  {
    num: '02',
    title: 'Design with purpose',
    desc: 'Every creative choice has a job to do.',
  },
  {
    num: '03',
    title: 'Results over noise',
    desc: 'We measure what matters and improve it.',
  },
  {
    num: '04',
    title: 'Ownership',
    desc: 'We treat your goals like our own.',
  },
  {
    num: '05',
    title: 'We ask why before we build',
    desc: "Before we design a logo or run an ad, we want to know what you sell, who buys it and what's holding you back. You get honest advice, even when it means doing less.",
  },
  {
    num: '06',
    title: 'Your brand, treated like our own',
    desc: "Clear timelines, straight communication and a team that stays involved after launch. We don't just deliver files and disappear.",
  },
];

export default function AboutPrinciples() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const leftInnerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingTextRef = useRef<HTMLHeadingElement>(null);
  const introTextRef = useRef<HTMLParagraphElement>(null);

  // Array refs for the five rows
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    let ctx: any = null;
    let isMounted = true;

    const initAnimation = async () => {
      if (typeof window === 'undefined') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;

      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.gsap || gsapModule.default || gsapModule;
      const ScrollTrigger = stModule.ScrollTrigger || stModule.default;

      if (!gsap || !ScrollTrigger) return;
      try {
        gsap.registerPlugin(ScrollTrigger);
      } catch {}

      if (!isMounted || !sectionRef.current) return;

      ctx = gsap.context(() => {
        const isDesktop = window.innerWidth >= 1024;

        // -----------------------------------------------------------------
        // 1. Initial Hidden States (Clipping masks & transforms)
        // -----------------------------------------------------------------
        gsap.set(headingTextRef.current, { yPercent: 105 });
        gsap.set(introTextRef.current, { opacity: 0, y: 15 });

        dividerRefs.current.forEach((div) => {
          if (div) gsap.set(div, { scaleX: 0, transformOrigin: 'left center' });
        });
        numberRefs.current.forEach((num) => {
          if (num) gsap.set(num, { opacity: 0, y: 12 });
        });
        titleRefs.current.forEach((title) => {
          if (title) gsap.set(title, { yPercent: 105 });
        });
        descRefs.current.forEach((desc) => {
          if (desc) gsap.set(desc, { opacity: 0, y: 14 });
        });

        // -----------------------------------------------------------------
        // 2. Heading and Intro Entrance Reveal
        // -----------------------------------------------------------------
        const headingTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });

        headingTl.to(
          headingTextRef.current,
          { yPercent: 0, duration: 0.4, ease: 'power3.out' },
          0.0
        );
        headingTl.to(
          introTextRef.current,
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
          0.08
        );

        // -----------------------------------------------------------------
        // 3. Left Side Stays Fixed in Viewport ("Remains as it is as screen goes down")
        // Pins the left inner content at top: 130px throughout the entire section scroll
        // -----------------------------------------------------------------
        if (isDesktop && leftInnerRef.current && leftColRef.current) {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top 120px',
            end: () => {
              const secH = sectionRef.current?.offsetHeight || 1200;
              const innerH = leftInnerRef.current?.offsetHeight || 300;
              return `+=${secH - innerH - 180}`;
            },
            pin: leftInnerRef.current,
            pinSpacing: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });
        }

        // -----------------------------------------------------------------
        // 4. Right Side Rows: Snappy Scroll Reveal
        // -----------------------------------------------------------------
        PRINCIPLES.forEach((_, idx) => {
          const rowEl = rowRefs.current[idx];
          const div = dividerRefs.current[idx];
          const num = numberRefs.current[idx];
          const title = titleRefs.current[idx];
          const desc = descRefs.current[idx];

          if (!rowEl) return;

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: rowEl,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          });

          // Step 1: Divider draws left-to-right
          if (div) {
            rowTl.to(
              div,
              { scaleX: 1, duration: 0.35, ease: 'power2.out' },
              0.0
            );
          }

          // Step 2: Number fades in
          if (num) {
            rowTl.to(
              num,
              { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
              0.04
            );
          }

          // Step 3: Title reveals from vertical clipping mask
          if (title) {
            rowTl.to(
              title,
              { yPercent: 0, duration: 0.38, ease: 'power3.out' },
              0.05
            );
          }

          // Step 4: Description fades in
          if (desc) {
            rowTl.to(
              desc,
              { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' },
              0.08
            );
          }
        });

        // -----------------------------------------------------------------
        // 5. Final Bottom Divider (Draws as row 05 reveals)
        // -----------------------------------------------------------------
        const bottomDivider = dividerRefs.current[PRINCIPLES.length];
        const lastRow = rowRefs.current[PRINCIPLES.length - 1];
        if (bottomDivider && lastRow) {
          gsap.timeline({
            scrollTrigger: {
              trigger: lastRow,
              start: 'bottom 88%',
              toggleActions: 'play none none reverse',
            },
          }).to(
            bottomDivider,
            { scaleX: 1, duration: 0.35, ease: 'power2.out' },
            0.0
          );
        }
      }, sectionRef);
    };

    initAnimation();

    return () => {
      isMounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[var(--bg)] border-b border-[var(--ln)] py-28 sm:py-36 lg:py-44 px-6 sm:px-10 lg:px-16"
      aria-label="Section 05: Our Principles — How We Think"
    >
      <div className="max-w-[1520px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-20 items-start">
          {/* =========================================================================
              LEFT REGION: Editorial Heading & Introduction (lg:col-span-5)
              Pinned in viewport at top: 130px throughout the entire section scroll
              "The screen goes down and the left side remains as it is"
              ========================================================================= */}
          <div
            ref={leftColRef}
            className="lg:col-span-5 select-none z-20 relative min-h-[220px]"
          >
            <div
              ref={leftInnerRef}
              className="w-full will-change-transform"
            >
              {/* Main Section Heading inside Vertical Text Mask */}
              <div className="overflow-hidden mb-5">
                <h2
                  ref={headingTextRef}
                  className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.8rem] text-[var(--fg)] tracking-[-0.035em] leading-[1.05]"
                >
                  What we <span className="text-[#FF4D00]">stand for.</span>
                </h2>
              </div>

              {/* Small Introduction */}
              <p
                ref={introTextRef}
                className="font-body text-base sm:text-[17px] text-[var(--mut)] max-w-sm leading-relaxed"
              >
                Five years of experience as Astronuts, one team from first idea to final launch, and plans shaped around your business instead of a template.
              </p>
            </div>
          </div>

          {/* =========================================================================
              RIGHT REGION: Five Stacked Editorial Principle Rows (lg:col-span-7)
              Generous vertical height so each scroll reveals one row slowly
              ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col w-full z-10">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className="group relative flex flex-col"
              >
                {/* Thin Animated Horizontal Divider (Top of row - draws left to right) */}
                <div
                  ref={(el) => {
                    dividerRefs.current[idx] = el;
                  }}
                  className="w-full h-[1px] bg-white/[0.11] transition-colors duration-300 group-hover:bg-white/30"
                  aria-hidden="true"
                />

                {/* Principle Row Body with Generous Height for "One Scroll One Reveal" */}
                <div className="py-12 sm:py-16 lg:py-20 min-h-[160px] sm:min-h-[180px] lg:min-h-[200px] flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 sm:gap-8 transition-transform duration-300 ease-out">
                  {/* Left: Index & Masked Title */}
                  <div className="flex items-baseline gap-4 sm:gap-6 flex-shrink-0">
                    {/* Principle Index */}
                    <span
                      ref={(el) => {
                        numberRefs.current[idx] = el;
                      }}
                      className="font-mono text-xs sm:text-[13px] tracking-widest text-[var(--mut)] group-hover:text-[var(--ac)] transition-colors duration-300"
                    >
                      {item.num}
                    </span>

                    {/* Principle Title inside Vertical Clipping Mask */}
                    <div className="overflow-hidden">
                      <h3
                        ref={(el) => {
                          titleRefs.current[idx] = el;
                        }}
                        className="font-display font-bold text-2xl sm:text-[1.75rem] lg:text-[2rem] text-[var(--fg)] tracking-tight leading-snug transition-transform duration-300 group-hover:translate-x-2"
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right: Short Supporting Description */}
                  <div className="sm:text-right sm:max-w-[340px] md:max-w-[380px] sm:pl-4">
                    <p
                      ref={(el) => {
                        descRefs.current[idx] = el;
                      }}
                      className="font-body text-sm sm:text-[15.5px] text-[var(--mut)] group-hover:text-[var(--fg)] leading-relaxed transition-colors duration-300"
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Final Bottom Divider (Closes the 5th principle row) */}
            <div
              ref={(el) => {
                dividerRefs.current[PRINCIPLES.length] = el;
              }}
              className="w-full h-[1px] bg-white/[0.11]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
