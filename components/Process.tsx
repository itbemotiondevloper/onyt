'use client';

/* eslint-disable @next/next/no-img-element */
import { useSiteContent } from '@/hooks/useSiteContent';

export default function Process() {
  const { data } = useSiteContent('home');
  const p = data.process;

  return (
    <>
      <section id="process">
        <div className="pcw">
          <div className="pl2">
            <div className="rv">
              <h2>{p.headingPlain} <span style={{ color: 'var(--ac)' }}>{p.headingAccent}</span></h2>
              <p style={{ color: 'var(--mut)', fontSize: '15px', maxWidth: '380px', marginTop: '14px', lineHeight: 1.55 }}>
                {p.subtitle}
              </p>
            </div>
            <div className="ring2 rv">
              <svg viewBox="0 0 120 120">
                <circle className="r0" cx="60" cy="60" r="54" />
                <circle className="r1" id="rg" cx="60" cy="60" r="54" />
              </svg>
              <b id="rn">01</b>
            </div>
          </div>
          <div className="pst">
            {p.steps.map((step, i) => (
              <div key={i} className="stp">
                <small>{step.stepLabel}</small>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className="ch">
                  {step.chips.map((chip, ci) => (
                    <span key={ci}>{chip}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
