/* eslint-disable @next/next/no-img-element */
export default function Work() {
  return (
    <>
      <section id="work" className="wp" style={{ padding: '0' }}>
        <div className="ws">
          <div className="hd rv">
            <div>
              <h2>Launches and growth stories.</h2>
            </div>
            <p>
              Real client partnerships across India, UAE, UK, USA, Norway, Greece, Australia, Canada &amp; Bahrain.
            </p>
          </div>
          <div className="wt" id="wt">
            {/* 01 Hornback */}
            <div className="hc" data-v="View">
              <div className="art a1"></div>
              <img alt="Hornback" src="/svc-performance.jpg" />
              <span className="no">01</span>
              <div className="cp">
                <div style={{ maxWidth: '92%' }}>
                  <small>Performance Marketing · 22x ROAS · ₹18L Revenue</small>
                  <h3>Hornback</h3>
                  <p style={{ fontSize: '12.5px', opacity: 0.85, marginTop: '6px', lineHeight: 1.4 }}>
                    Scaling e-bike sales from ₹6.5L to ₹18L while increasing ROAS from 6.5x to 22x in six months.
                  </p>
                </div>
              </div>
            </div>

            {/* 02 WanderTrust */}
            <div className="hc" data-v="View">
              <div className="art a2"></div>
              <img alt="WanderTrust" src="/story.jpg" style={{ objectPosition: 'center' }} />
              <span className="no">02</span>
              <div className="cp">
                <div style={{ maxWidth: '92%' }}>
                  <small>Social Media Growth · 10M+ Views · 22K+ Followers</small>
                  <h3>WanderTrust</h3>
                  <p style={{ fontSize: '12.5px', opacity: 0.85, marginTop: '6px', lineHeight: 1.4 }}>
                    Turning travel content into an engaged community with 1.5 years of organic growth &amp; zero paid promos.
                  </p>
                </div>
              </div>
            </div>

            {/* 03 Desire Beverages */}
            <div className="hc" data-v="View">
              <div className="art a3"></div>
              <img alt="Desire Beverages" src="/brand.jpg?v=2" />
              <span className="no">03</span>
              <div className="cp">
                <div style={{ maxWidth: '92%' }}>
                  <small>Brand &amp; Social Growth · 12+ Cafés · 4 Cities</small>
                  <h3>Desire Beverages</h3>
                  <p style={{ fontSize: '12.5px', opacity: 0.85, marginTop: '6px', lineHeight: 1.4 }}>
                    Building a multi-city café brand through 360° integrated online and offline marketing over 4.5+ years.
                  </p>
                </div>
              </div>
            </div>

            {/* 04 PetKonnect */}
            <div className="hc" data-v="View">
              <div className="art a4"></div>
              <img alt="PetKonnect" src="/cs-photo.jpg" />
              <span className="no">04</span>
              <div className="cp">
                <div style={{ maxWidth: '92%' }}>
                  <small>Performance &amp; Social · ₹9.32L Revenue · 3.52x Peak ROAS</small>
                  <h3>PetKonnect</h3>
                  <p style={{ fontSize: '12.5px', opacity: 0.85, marginTop: '6px', lineHeight: 1.4 }}>
                    Driving e-commerce revenue and growing a 24K+ Instagram pet-owner community in a competitive market.
                  </p>
                </div>
              </div>
            </div>

            {/* 05 Parvati Ethnics */}
            <div className="hc" data-v="View">
              <div className="art a5"></div>
              <img alt="Parvati Ethnics" src="/svc-content.jpg" />
              <span className="no">05</span>
              <div className="cp">
                <div style={{ maxWidth: '92%' }}>
                  <small>International Growth · 11M+ Reach · 10+ Export Countries</small>
                  <h3>Parvati Ethnics</h3>
                  <p style={{ fontSize: '12.5px', opacity: 0.85, marginTop: '6px', lineHeight: 1.4 }}>
                    Taking an Indian ethnic wear brand global with 1,800+ qualified leads and expansion into USA &amp; UK.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
