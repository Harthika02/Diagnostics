import { Link } from 'react-router-dom'
import './Home.css'

const stats = [
  { value: '99.7%', label: 'Reporting accuracy' },
  { value: '45 min', label: 'Avg. sample-to-lab time' },
  { value: '2.3M+', label: 'Reports delivered' },
  { value: '120+', label: 'Cities served' },
]

const featuredTests = [
  {
    code: 'CBC-01',
    name: 'Complete Blood Count',
    desc: 'Screens for infection, anemia, and overall blood health.',
    turnaround: '6 hrs',
    price: 299,
  },
  {
    code: 'THY-03',
    name: 'Thyroid Profile (T3, T4, TSH)',
    desc: 'Checks thyroid function and hormone balance.',
    turnaround: '24 hrs',
    price: 549,
  },
  {
    code: 'DIA-07',
    name: 'Diabetes Screening (HbA1c)',
    desc: 'Measures average blood sugar over 3 months.',
    turnaround: '12 hrs',
    price: 399,
  },
  {
    code: 'FBP-12',
    name: 'Full Body Checkup — Essential',
    desc: '72 parameters across heart, liver, kidney & more.',
    turnaround: '24 hrs',
    price: 1499,
  },
]

const steps = [
  {
    n: '01',
    title: 'Book in under a minute',
    desc: 'Choose a test or package, pick a time slot — at home or at a nearby center.',
  },
  {
    n: '02',
    title: 'Sample collection',
    desc: 'A certified phlebotomist arrives on time, or you walk in to a Veridian center.',
  },
  {
    n: '03',
    title: 'Verified digital report',
    desc: 'Pathologist-reviewed results land in your inbox and app, usually same-day.',
  },
]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero section">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Pathologist-verified results</span>
            <h1 className="hero-title">
              Diagnostics you can read like<br />an open book.
            </h1>
            <p className="hero-lede">
              Book blood tests and full-body health packages with home collection
              or in-center visits. Every report is reviewed twice before it reaches you.
            </p>
            <div className="hero-actions">
              <Link to="/test-packages" className="btn btn-primary">Browse Test Packages</Link>
              <button className="btn btn-ghost">Book a Home Visit</button>
            </div>
            <div className="hero-trust">
              <span>NABL Accredited</span>
              <span className="dot" />
              <span>CAP Certified Labs</span>
              <span className="dot" />
              <span>ISO 15189</span>
            </div>
          </div>

          {/* SIGNATURE ELEMENT: live report card */}
          <div className="report-card" role="img" aria-label="Sample diagnostic report showing verified test results">
            <div className="report-card-head">
              <span className="mono report-id">RPT-88214-IN</span>
              <span className="verified-stamp">VERIFIED</span>
            </div>
            <div className="report-card-sub">
              <span>Patient: R.Harthika</span>
              <span className="mono">Collected: 27 Jul, 07:40</span>
            </div>
            <div className="report-table">
              <div className="report-row report-row-head">
                <span>Test</span>
                <span>Status</span>
                <span>Turnaround</span>
              </div>
              <div className="report-row">
                <span>Complete Blood Count</span>
                <span className="status ok">Normal</span>
                <span className="mono">6 hrs</span>
              </div>
              <div className="report-row">
                <span>Lipid Profile</span>
                <span className="status ok">Normal</span>
                <span className="mono">8 hrs</span>
              </div>
              <div className="report-row">
                <span>HbA1c</span>
                <span className="status watch">Borderline</span>
                <span className="mono">12 hrs</span>
              </div>
              <div className="report-row">
                <span>Vitamin D</span>
                <span className="status pending">Processing</span>
                <span className="mono">24 hrs</span>
              </div>
            </div>
            <div className="report-card-foot mono">
              Reviewed by Dr. N. Iyer, MD Pathology · Lab ID VD-0417
            </div>
          </div>
        </div>
      </section>

      {/* STAT STRIP */}
      <section className="stat-strip">
        <div className="wrap stat-grid">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="stat-value mono">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED TESTS */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Most booked</span>
              <h2>Featured tests</h2>
            </div>
            <p className="lede">
              The screenings our patients and their doctors reach for most often — clear pricing, no surprises.
            </p>
          </div>

          <div className="test-grid">
            {featuredTests.map((t) => (
              <article className="test-card" key={t.code}>
                <div className="test-card-top">
                  <span className="mono test-code">{t.code}</span>
                  <span className="mono test-turnaround">{t.turnaround}</span>
                </div>
                <h3>{t.name}</h3>
                <p className="test-desc">{t.desc}</p>
                <div className="test-card-foot">
                  <span className="test-price mono">₹{t.price}</span>
                  <button className="btn btn-dark btn-sm">Book now</button>
                </div>
              </article>
            ))}
          </div>

          <div className="test-grid-cta">
            <Link to="/test-packages" className="btn btn-ghost">View all test packages →</Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-it-works">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">The process</span>
              <h2>From booking to result, in three steps</h2>
            </div>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <span className="step-n mono">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="wrap cta-banner-inner">
          <div>
            <h2>Ready to know for sure?</h2>
            <p>Book a test today and get a pathologist-reviewed report you can trust.</p>
          </div>
          <Link to="/test-packages" className="btn btn-primary">Book an Appointment</Link>
        </div>
      </section>
    </>
  )
}
