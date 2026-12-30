/* eslint-disable @next/next/no-img-element */
export default function Hero() {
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
            <span className="rec"></span>Growth studio · Est. 2020
          </div>
          <div className="lbl tr">
            <span id="tc">--:--:--</span> IST
          </div>
          <div className="hm" id="hm">
            <img className="hlg" alt="onyt" src="/logo-large.png" />
            <div className="rot" id="rot">
              <span>Digital Marketing</span>
              <span>Branding</span>
              <span>Web &amp; App Development</span>
              <span>Scaling &amp; CRO</span>
              <span>Cyber Security</span>
            </div>
          </div>
          <div className="hb2">
            <ul className="idx idx-left" id="idx">
              <li>01 Digital marketing</li>
              <li>02 Branding</li>
              <li>03 Web &amp; app development</li>
              <li>
                04 Scaling{' '}
                <small style={{ display: 'block', fontSize: '10.5px', opacity: 0.65, letterSpacing: '0.02em' }}>
                  Conversion rate optimisation + Growth engine
                </small>
              </li>
              <li>05 Cyber security</li>
            </ul>
            <div className="sc2">
              <i></i>Scroll
            </div>
            <div className="hb2-right">
              <p>A digital studio where strategy, brand and technology work as one growth engine.</p>
              <a className="pill" href="#work">
                ▶ Watch our work
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
