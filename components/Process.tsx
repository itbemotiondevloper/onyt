/* eslint-disable @next/next/no-img-element */
export default function Process() {
  return (
    <>
      <section id="process">
        <div className="pcw">
          <div className="pl2">
            <div className="rv">
              <h2>From Strategy to <span style={{ color: 'var(--ac)' }}>Sustainable Growth.</span></h2>
              <p style={{ color: 'var(--mut)', fontSize: '15px', maxWidth: '380px', marginTop: '14px', lineHeight: 1.55 }}>
                A clear, repeatable system turning strategy, brand craft, and performance into compounding revenue.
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
            <div className="stp">
              <small>Step 01</small>
              <h3>Discover</h3>
              <p>
                Understand your business, audience, market, and objectives to identify key growth opportunities.
              </p>
              <div className="ch">
                <span>Business</span>
                <span>Audience</span>
                <span>Market</span>
              </div>
            </div>
            <div className="stp">
              <small>Step 02</small>
              <h3>Strategise</h3>
              <p>
                Develop a clear strategy, brand direction, and user experience aligned with your business goals.
              </p>
              <div className="ch">
                <span>Strategy</span>
                <span>Brand</span>
                <span>UX</span>
              </div>
            </div>
            <div className="stp">
              <small>Step 03</small>
              <h3>Build</h3>
              <p>
                Execute high-quality digital products and creative solutions, tested for performance and built to scale.
              </p>
              <div className="ch">
                <span>Products</span>
                <span>Creative</span>
                <span>Performance</span>
              </div>
            </div>
            <div className="stp">
              <small>Step 04</small>
              <h3>Scale</h3>
              <p>
                Optimise campaigns, improve conversions, and track performance to drive consistent, measurable growth.
              </p>
              <div className="ch">
                <span>Media</span>
                <span>Testing</span>
                <span>Optimisation</span>
                <span>Reporting</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
