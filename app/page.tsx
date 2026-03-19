import { AuditRequestForm } from "@/components/landing/LeadForm/AuditRequestForm";
import Image from "next/image";

export default function Page() {
  return (
    <>
      <style>{`
        :root {
          --bg: #f6f6f8;
          --bg-soft: #ede8ff;
          --panel: #ffffff;
          --panel-alt: #f3eeff;
          --line: #d9d1ef;
          --line-strong: #bcb8cf;
          --text: #23232e;
          --muted: #5f6270;
          --accent: #30eea2;
          --accent-2: #aa8cff;
          --accent-3: #04a76d;
          --danger: #d86a87;
          --radius: 28px;
          --shadow: 0 24px 60px rgba(73, 53, 122, 0.12);
        }

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          color: var(--text);
          background:
            radial-gradient(560px 300px at 7% 7%, rgba(170,140,255,0.22), transparent 60%),
            radial-gradient(520px 280px at 96% 10%, rgba(48,238,162,0.15), transparent 62%),
            linear-gradient(180deg, #f8f7ff 0%, #f6f6f8 46%, #efeaff 100%);
        }

        a { color: inherit; }

        .page {
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }

        .page::before,
        .page::after {
          content: "";
          position: absolute;
          border-radius: 999px;
          pointer-events: none;
          z-index: 0;
          filter: blur(2px);
        }

        .page::before {
          width: 280px;
          height: 180px;
          right: -80px;
          top: 340px;
          background: rgba(170, 140, 255, 0.22);
        }

        .page::after {
          width: 240px;
          height: 160px;
          left: -80px;
          top: 860px;
          background: rgba(48, 238, 162, 0.16);
        }

        .container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 1;
        }

        .nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 30px 0 20px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
        }

        .brand-mark-wrap {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          border: 1.5px solid var(--line);
          background: linear-gradient(180deg, #f7f2ff, #fffefc);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(73, 53, 122, 0.08);
          overflow: hidden;
          flex-shrink: 0;
        }

        .brand-logo {
          display: block;
          width: 40px;
          height: auto;
        }

        .brand-word {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .brand-title {
          font-size: 26px;
          font-weight: 760;
          letter-spacing: -0.04em;
          color: var(--text);
        }

        .brand-subtitle {
          color: var(--muted);
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .nav-link {
          text-decoration: none;
          color: var(--muted);
          font-size: 15px;
          font-weight: 480;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          border-radius: 18px;
          padding: 14px 18px;
          border: 1.5px solid transparent;
          font-size: 15px;
          font-weight: 650;
          transition: transform 0.15s ease, opacity 0.15s ease, border-color 0.15s ease;
          cursor: pointer;
        }

        .btn:hover { transform: translateY(-1px); }

        .btn-primary {
          color: var(--text);
          background: linear-gradient(140deg, #dffceb, #e9e4ff 60%, #f6f4ff);
          border-color: #c8bee6;
          box-shadow: 0 10px 22px rgba(140, 111, 205, 0.16);
        }

        .btn-secondary {
          color: var(--text);
          background: #ffffff;
          border-color: #cbc3e5;
        }

        .hero {
          display: grid;
          grid-template-columns: 1.04fr 0.96fr;
          gap: 28px;
          align-items: stretch;
          padding: 18px 0 42px;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 999px;
          border: 1px solid var(--line);
          background: #ffffff;
          color: var(--muted);
          font-size: 13px;
          letter-spacing: 0.03em;
          margin-bottom: 22px;
        }

        .hero h1 {
          margin: 0;
          max-width: 780px;
          font-size: clamp(52px, 8vw, 92px);
          line-height: 0.94;
          letter-spacing: -0.065em;
          font-weight: 760;
          text-transform: uppercase;
        }

        .hero p {
          margin: 24px 0 0;
          max-width: 760px;
          font-size: 22px;
          line-height: 1.5;
          color: var(--muted);
          font-weight: 360;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .mini-proof {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 24px;
        }

        .mini-chip {
          padding: 10px 13px;
          border-radius: 14px;
          border: 1px solid var(--line);
          background: #ffffff;
          color: #4f5462;
          font-size: 14px;
        }

        .hero-card,
        .section-box,
        .summary-card,
        .step,
        .founder-card,
        .audit-box {
          border-radius: var(--radius);
          border: 1.5px solid var(--line);
          background: var(--panel);
          box-shadow: var(--shadow);
        }

        .hero-card { padding: 22px; }

        .hero-visual-top {
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          border: 1.5px solid var(--line);
          background: linear-gradient(180deg, #f7f3ff, #fdfdff);
          padding: 20px;
          margin-bottom: 14px;
          min-height: 280px;
        }

        .hero-mascot {
          width: min(100%, 440px);
          height: auto;
        }

        .hero-philosophy {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-top: 14px;
        }

        .philosophy-item {
          border-radius: 16px;
          border: 1px solid #d9d2ef;
          background: #fff;
          padding: 12px;
        }

        .philosophy-item strong {
          display: block;
          font-size: 13px;
          line-height: 1.2;
          color: var(--text);
          margin-bottom: 4px;
        }

        .philosophy-item span {
          display: block;
          color: var(--muted);
          font-size: 12px;
          line-height: 1.45;
        }

        .metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 14px;
        }

        .metric {
          border-radius: 20px;
          padding: 18px;
          border: 1.5px solid var(--line);
          background: var(--panel-alt);
        }

        .metric-label {
          font-size: 13px;
          color: var(--muted);
          margin-bottom: 8px;
        }

        .metric-value {
          font-size: 34px;
          line-height: 1;
          letter-spacing: -0.05em;
          font-weight: 760;
          margin-bottom: 5px;
        }

        .metric-sub {
          color: #636876;
          font-size: 13px;
        }

        .card {
          border-radius: 24px;
          padding: 22px;
          border: 1.5px solid var(--line);
          background: linear-gradient(180deg, #f8f6ff, #ffffff);
        }

        .kicker {
          color: var(--accent-3);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 12px;
          font-weight: 650;
        }

        .card h3 {
          margin: 0 0 12px;
          font-size: 30px;
          line-height: 1.12;
          letter-spacing: -0.04em;
        }

        .card p {
          margin: 0 0 14px;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.7;
        }

        .finding-list { display: grid; gap: 10px; }

        .finding {
          padding: 13px 14px;
          border-radius: 16px;
          border: 1px solid #d9d2ef;
          background: #fff;
          color: #424756;
          font-size: 15px;
          line-height: 1.45;
        }

        .summary-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          padding: 8px 0 28px;
        }

        .summary-card { padding: 24px; }

        .summary-card h4 {
          margin: 0 0 10px;
          font-size: 24px;
          line-height: 1.15;
          letter-spacing: -0.03em;
        }

        .summary-card p {
          margin: 0;
          color: var(--muted);
          font-size: 16px;
          line-height: 1.7;
        }

        .section { padding: 14px 0; }

        .section-grid {
          display: grid;
          grid-template-columns: 1.02fr 0.98fr;
          gap: 22px;
        }

        .section-box { padding: 30px; }

        .section-box--gradient {
          background: linear-gradient(180deg, rgba(170,140,255,0.12), rgba(48,238,162,0.08) 70%, #ffffff);
        }

        .section-box h2 {
          margin: 0 0 16px;
          font-size: 42px;
          line-height: 1.05;
          letter-spacing: -0.045em;
        }

        .section-box p {
          margin: 0 0 18px;
          color: var(--muted);
          font-size: 18px;
          line-height: 1.75;
        }

        .bullets {
          margin: 0;
          padding-left: 20px;
          color: #464b5a;
          font-size: 17px;
          line-height: 1.9;
        }

        .deliverables { display: grid; gap: 11px; }

        .deliverable {
          padding: 14px 15px;
          border-radius: 16px;
          border: 1px solid #d5cee9;
          background: #ffffff;
          color: var(--text);
          font-size: 15px;
          line-height: 1.45;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .step {
          padding: 20px;
          background: linear-gradient(180deg, #fff, #f7f3ff);
        }

        .step-num {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.09em;
          color: #7f62d1;
          margin-bottom: 10px;
        }

        .step h4 {
          margin: 0 0 10px;
          font-size: 20px;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .step p {
          margin: 0;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.65;
        }

        .audit-box { padding: 32px; background: linear-gradient(180deg, #f5f1ff, #ffffff); }

        .audit-grid {
          display: grid;
          grid-template-columns: 1fr 440px;
          gap: 24px;
          align-items: start;
        }

        .audit-box h2 {
          margin: 0 0 16px;
          max-width: 760px;
          font-size: 44px;
          line-height: 1.04;
          letter-spacing: -0.05em;
        }

        .audit-box p {
          margin: 0 0 18px;
          max-width: 760px;
          color: var(--muted);
          font-size: 18px;
          line-height: 1.75;
        }

        .audit-list {
          display: grid;
          gap: 9px;
          color: #4b5160;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 22px;
        }

        .form-card {
          border-radius: 24px;
          padding: 10px;
          border: 1.5px solid var(--line);
          background: #ffffff;
          box-shadow: 0 14px 34px rgba(95, 77, 145, 0.12);
        }

        .form-card :global(.border-neutral-800) { border-color: #d9d1ef !important; }
        .form-card :global(.bg-neutral-950\/30),
        .form-card :global(.bg-neutral-950\/60),
        .form-card :global(.bg-neutral-950) { background: #f6f2ff !important; }
        .form-card :global(.text-neutral-100) { color: var(--text) !important; }
        .form-card :global(.text-neutral-300),
        .form-card :global(.text-neutral-200),
        .form-card :global(.text-neutral-400) { color: var(--muted) !important; }

        .founders {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .founder-card { padding: 22px; }

        .founder-photo-wrap {
          margin-bottom: 14px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #d7cfea;
          background: #f4f0ff;
          aspect-ratio: 1 / 1;
        }

        .founder-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .founder-card h4 {
          margin: 0 0 10px;
          font-size: 20px;
          letter-spacing: -0.02em;
        }

        .founder-card p {
          margin: 0;
          color: var(--muted);
          font-size: 15px;
          line-height: 1.7;
        }

        .founder-card--philosophy {
          background: linear-gradient(180deg, #f8f4ff, #ffffff);
        }

        .founder-card--philosophy ul {
          margin: 12px 0 0;
          padding-left: 18px;
          color: #464b5a;
          font-size: 14px;
          line-height: 1.7;
        }

        .footer-space { height: 34px; }

        .site-footer {
          margin-top: 8px;
          border-top: 1.5px solid var(--line);
          background: rgba(255, 255, 255, 0.66);
          backdrop-filter: blur(4px);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr 1fr;
          gap: 24px;
          padding: 26px 0 14px;
        }

        .footer-col h5 {
          margin: 0 0 8px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #5f6270;
        }

        .footer-col p,
        .footer-col a {
          margin: 0;
          color: #3f4453;
          font-size: 14px;
          line-height: 1.65;
          text-decoration: none;
        }

        .footer-col a:hover {
          text-decoration: underline;
        }

        .footer-logo {
          width: 44px;
          height: auto;
          margin-bottom: 10px;
          display: block;
        }

        .footer-brand-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .footer-brand-name {
          font-size: 22px;
          font-weight: 760;
          letter-spacing: -0.04em;
          color: var(--text);
        }

        .footer-bottom {
          border-top: 1px solid #ddd5ef;
          padding: 12px 0 24px;
          color: #676c7d;
          font-size: 13px;
          display: flex;
          justify-content: space-between;
          gap: 14px;
          flex-wrap: wrap;
        }

        @media (max-width: 1100px) {
          .hero,
          .section-grid,
          .audit-grid { grid-template-columns: 1fr; }

          .summary-grid,
          .steps,
          .founders,
          .metrics,
          .footer-grid,
          .hero-philosophy { grid-template-columns: 1fr; }
        }

        @media (max-width: 760px) {
          .container { padding: 0 18px; }

          .nav {
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
          }

          .hero h1 { font-size: 50px; }

          .hero p,
          .section-box p,
          .audit-box p { font-size: 17px; }

          .section-box h2,
          .audit-box h2 { font-size: 34px; }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .btn { width: 100%; }
          .mini-proof { display: grid; }
        }
      `}</style>

      <main className="page">
        <div className="container">
          <header className="nav">
            <a className="brand" href="#top" aria-label="Dinky home">
              <span className="brand-mark-wrap" aria-hidden="true">
                <Image
                  src="/brand/smile.svg"
                  alt=""
                  width={58}
                  height={58}
                  className="brand-logo"
                />
              </span>
              <span className="brand-word">
                <span className="brand-title">Dinky</span>
                <span className="brand-subtitle">Data • Insights • Navigation • Knowledge</span>
              </span>
            </a>

            <div className="nav-links">
              <a className="nav-link" href="#problem">
                Problem
              </a>
              <a className="nav-link" href="#what-you-get">
                Deliverables
              </a>
              <a className="nav-link" href="#founders">
                Founders
              </a>
              <a className="btn btn-primary" href="#audit">
                Get Free Audit
              </a>
            </div>
          </header>

          <section className="hero">
            <div>
              <div className="eyebrow">Performance intelligence for e-commerce teams</div>

              <h1>Turn scattered ad data into clear, profitable decisions.</h1>

              <p>
                Dinky helps brands move from multi-channel chaos to one transparent,
                optimized system. We audit media, measurement, creative, and site
                performance so you know exactly what is driving growth and what is
                quietly wasting budget.
              </p>

              <div className="hero-actions">
                <a className="btn btn-primary" href="#audit">
                  Get Free Audit
                </a>
                <a className="btn btn-secondary" href="#what-you-get">
                  See Deliverables
                </a>
              </div>

              <div className="mini-proof">
                <div className="mini-chip">Google Ads</div>
                <div className="mini-chip">Meta Ads</div>
                <div className="mini-chip">TikTok Ads</div>
                <div className="mini-chip">GA4 / Shopify</div>
                <div className="mini-chip">Attribution clarity</div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-visual-top">
                <Image
                  src="/brand/indicates.svg"
                  alt="Dinky brand illustration"
                  width={860}
                  height={860}
                  className="hero-mascot"
                />
              </div>

              <div className="metrics">
                <div className="metric">
                  <div className="metric-label">Reported platform ROAS</div>
                  <div className="metric-value">4.2x</div>
                  <div className="metric-sub">the story most dashboards tell</div>
                </div>

                <div className="metric">
                  <div className="metric-label">Actual profit direction</div>
                  <div className="metric-value" style={{ color: "var(--danger)" }}>
                    -8%
                  </div>
                  <div className="metric-sub">what Dinky helps explain</div>
                </div>
              </div>

              <div className="card">
                <div className="kicker">Brand philosophy</div>
                <h3>From chaos to structure, from reports to real navigation.</h3>
                <p>
                  Dinky is built around a simple idea: data should not just be
                  collected. It should help teams see clearly, act confidently,
                  and grow with less waste.
                </p>

                <div className="hero-philosophy">
                  <div className="philosophy-item">
                    <strong>Data</strong>
                    <span>Clean inputs across channels, analytics, and store behavior.</span>
                  </div>
                  <div className="philosophy-item">
                    <strong>Navigation</strong>
                    <span>Clear direction on what to fix first and what to ignore.</span>
                  </div>
                  <div className="philosophy-item">
                    <strong>Yield</strong>
                    <span>More profitable decisions, not just more reporting noise.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="summary-grid">
            <div className="summary-card">
              <div className="kicker">The pain</div>
              <h4>You are buying traffic, but not always buying clarity</h4>
              <p>
                Most teams have reports. Very few have a reliable diagnosis of
                what is actually creating profit and what is quietly wasting money.
              </p>
            </div>

            <div className="summary-card">
              <div className="kicker">The difference</div>
              <h4>Dinky interprets the system, not just the numbers</h4>
              <p>
                Dinky does the analytical work for you. We don’t just aggregate
                data — we interpret it and translate it into decisions.
              </p>
            </div>

            <div className="summary-card">
              <div className="kicker">The result</div>
              <h4>A calmer, more accountable path to profitable growth</h4>
              <p>
                You get priorities, recommendations, and a practical path
                forward you can execute internally or with our support.
              </p>
            </div>
          </section>
        </div>

        <section className="section" id="problem">
          <div className="container">
            <div className="section-grid">
              <div className="section-box">
                <div className="kicker">Why this matters</div>
                  <h2>Most analytics stacks are useful for reporting, but weak at guiding decisions</h2>
                <p>
                  That’s why brands keep scaling into inefficiency. The numbers
                  feel good enough to continue, but the underlying system is still
                  leaking value.
                </p>

                <ul className="bullets">
                  <li>ROAS looks positive, but contribution margin is weak</li>
                  <li>Platforms and analytics tell different stories</li>
                  <li>Budget is allocated to the wrong campaigns or channels</li>
                  <li>Creative fatigue goes unnoticed for too long</li>
                  <li>Website friction kills performance after the click</li>
                  <li>Teams miss growth opportunities because no one is connecting the system end-to-end</li>
                </ul>
              </div>

              <div className="section-box section-box--gradient" id="what-you-get">
                <div className="kicker">Deliverables</div>
                <h2>What you receive from Dinky</h2>

                <div className="deliverables">
                  <div className="deliverable">Wasted budget analysis across channels and campaigns</div>
                  <div className="deliverable">Tracking and attribution review</div>
                  <div className="deliverable">Creative performance analysis</div>
                  <div className="deliverable">Website conversion friction insights</div>
                  <div className="deliverable">Missed inventory and channel opportunities</div>
                  <div className="deliverable">Prioritized action plan with clear next steps</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-box">
              <div className="kicker">How it works</div>
              <h2>Simple, founder-led, and built around useful output</h2>

              <div className="steps">
                <div className="step">
                  <div className="step-num">01</div>
                  <h4>Submit your audit request</h4>
                  <p>Share your store, channels, and current spend range.</p>
                </div>

                <div className="step">
                  <div className="step-num">02</div>
                  <h4>We review up to 3 traffic sources</h4>
                  <p>Ads, attribution, creative signals, and website behavior.</p>
                </div>

                <div className="step">
                  <div className="step-num">03</div>
                  <h4>You get a first diagnosis</h4>
                  <p>What is misleading, what is leaking value, and what to fix first.</p>
                </div>

                <div className="step">
                  <div className="step-num">04</div>
                  <h4>Choose your next step</h4>
                  <p>Use the recommendations internally or continue with a deeper audit.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="audit">
          <div className="container">
            <div className="audit-box">
              <div className="audit-grid">
                <div>
                  <div className="kicker">Free audit</div>
                  <h2>See what is actually broken before you scale harder</h2>
                  <p>
                    We review up to 3 traffic sources and show you what is
                    misleading, what is wasted, and what to fix first. No long
                    intro calls. No obligation. Just a useful, founder-led
                    starting point.
                  </p>

                  <div className="audit-list">
                    <div>• Up to 3 traffic sources reviewed</div>
                    <div>• Founder-led diagnostic perspective</div>
                    <div>• Actionable recommendations</div>
                    <div>• Clear next steps with no obligation</div>
                  </div>

                  <div className="hero-actions">
                    <a className="btn btn-primary" href="#form">
                      Request Free Audit
                    </a>
                    <a className="btn btn-secondary" href="#founders">
                      Meet the Founders
                    </a>
                  </div>
                </div>

                <div className="form-card" id="form">
                  <AuditRequestForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="founders">
          <div className="container">
            <div className="section-box">
              <div className="kicker">Founder-led</div>
              <h2>Built by operators who know what profitable performance really looks like</h2>
              <p>
                Sergey Liashenko and Alexey Soldov have spent more than 12 years
                building businesses in advertising and AdTech. They’ve worked on
                social media advertising platforms, DSP-related products, and
                performance systems designed for serious clients and real budgets.
              </p>

              <div className="founders">
                <div className="founder-card">
                  <div className="founder-photo-wrap">
                    <Image
                      src="/founders/sergey-liashenko.png"
                      alt="Sergey Liashenko"
                      width={600}
                      height={600}
                      className="founder-photo"
                    />
                  </div>
                  <h4>Sergey Liashenko</h4>
                  <p>
                    Co-founder focused on advertising operations, commercial
                    strategy, and performance execution in real business
                    environments.
                  </p>
                </div>

                <div className="founder-card">
                  <div className="founder-photo-wrap">
                    <Image
                      src="/founders/alexey-soldov.png"
                      alt="Alexey Soldov"
                      width={600}
                      height={600}
                      className="founder-photo"
                    />
                  </div>
                  <h4>Alexey Soldov</h4>
                  <p>
                    Co-founder focused on analytics systems, marketing
                    infrastructure, and building scalable AdTech products.
                  </p>
                </div>

                <div className="founder-card founder-card--philosophy">
                  <h4>Why Dinky exists</h4>
                  <p>
                    Because most companies do not need more dashboards. They need
                    an intelligent operating view that turns fragmented signals
                    into clear action.
                  </p>
                  <ul>
                    <li>Less noise, more navigation</li>
                    <li>Less guessing, more accountability</li>
                    <li>Less reporting theater, more profitable decisions</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="footer-space" />
          </div>
        </section>

        <footer className="site-footer" id="contact">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col">
                <h5>Dinky</h5>
                <div className="footer-brand-row">
                  <Image
                    src="/brand/smile.svg"
                    alt="Dinky mark"
                    width={60}
                    height={60}
                    className="footer-logo"
                  />
                  <span className="footer-brand-name">Dinky</span>
                </div>
                <p>
                  We help e-commerce teams turn scattered ad data into a clear
                  diagnosis, priority actions, and measurable growth decisions.
                </p>
              </div>

              <div className="footer-col">
                <h5>Office</h5>
                <p>Clichy, France</p>
                <p>Rue de Paris, 69</p>
              </div>

              <div className="footer-col">
                <h5>Contact</h5>
                <p>
                  <a href="mailto:hello@dinky.cc">hello@dinky.cc</a>
                </p>
              </div>
            </div>

            <div className="footer-bottom">
              <span>Created in 2026</span>
              <span>Performance analytics, attribution clarity, profitable growth.</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}