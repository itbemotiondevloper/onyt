'use client';

/* eslint-disable @next/next/no-img-element */
import { useSiteContent } from '@/hooks/useSiteContent';

export default function Hero() {
  const { data } = useSiteContent('home');
  const h = data.hero;

  return (
    <>
      <header className="hero" id="top">
        <div className="reel">
          <canvas id="cv"></canvas>
          <div className="bg2"></div>
          <div className="gl"></div>
          <div className="spot" id="sp"></div>
          <h1 className="sr">
            onyt: Digital marketing, Branding, Web and app development, Scaling and Cyber security
          </h1>
          <div className="lbl tl">
            <span className="rec"></span>{h.badgeText}
          </div>
          <div className="lbl tr">
            <span id="tc">--:--:--</span> IST
          </div>
          <div className="hm" id="hm">
            <img className="hlg" alt="onyt" src="/logo-large.png" />
            <div className="rot" id="rot">
              {h.rotatingWords.map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </div>
          </div>
          <div className="hb2">
            <ul className="idx idx-left" id="idx">
              {h.indexItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <div className="sc2">
              <i></i>Scroll
            </div>
            <div className="hb2-right">
              <p>{h.subtitle}</p>
              <a className="pill" href="#work">
                {h.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
