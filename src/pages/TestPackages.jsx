import { useMemo, useState } from 'react'
import './TestPackages.css'

const categories = ['All', 'Full Body', 'Diabetes', 'Heart', 'Thyroid', "Women's Health", 'Senior Citizen']

const packages = [
  {
    id: 'FBP-12',
    name: 'Full Body Checkup — Essential',
    category: 'Full Body',
    parameters: 72,
    fasting: true,
    turnaround: '24 hrs',
    price: 1499,
    mrp: 2599,
    includes: ['Complete Blood Count', 'Liver Function', 'Kidney Function', 'Lipid Profile', 'Thyroid (TSH)'],
  },
  {
    id: 'FBP-24',
    name: 'Full Body Checkup — Comprehensive',
    category: 'Full Body',
    parameters: 108,
    fasting: true,
    turnaround: '24 hrs',
    price: 2499,
    mrp: 4199,
    includes: ['Everything in Essential', 'Vitamin D & B12', 'HbA1c', 'Iron Studies', 'Urine Routine'],
  },
  {
    id: 'DIA-07',
    name: 'Diabetes Screening',
    category: 'Diabetes',
    parameters: 6,
    fasting: true,
    turnaround: '12 hrs',
    price: 399,
    mrp: 650,
    includes: ['Fasting Glucose', 'Post-Prandial Glucose', 'HbA1c'],
  },
  {
    id: 'DIA-15',
    name: 'Advanced Diabetes Panel',
    category: 'Diabetes',
    parameters: 14,
    fasting: true,
    turnaround: '24 hrs',
    price: 899,
    mrp: 1450,
    includes: ['Everything in Screening', 'Insulin Levels', 'Kidney Function', 'Lipid Profile'],
  },
  {
    id: 'CRD-09',
    name: 'Heart & Cardiac Risk Panel',
    category: 'Heart',
    parameters: 18,
    fasting: true,
    turnaround: '24 hrs',
    price: 999,
    mrp: 1699,
    includes: ['Lipid Profile', 'hs-CRP', 'Homocysteine', 'ECG Review'],
  },
  {
    id: 'THY-03',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Thyroid',
    parameters: 3,
    fasting: false,
    turnaround: '24 hrs',
    price: 549,
    mrp: 899,
    includes: ['Total T3', 'Total T4', 'TSH'],
  },
  {
    id: 'THY-11',
    name: 'Complete Thyroid Panel',
    category: 'Thyroid',
    parameters: 7,
    fasting: false,
    turnaround: '24 hrs',
    price: 899,
    mrp: 1399,
    includes: ['Everything in Profile', 'Anti-TPO', 'Free T3 & T4'],
  },
  {
    id: 'WOM-05',
    name: "Women's Wellness Panel",
    category: "Women's Health",
    parameters: 45,
    fasting: true,
    turnaround: '24 hrs',
    price: 1799,
    mrp: 2999,
    includes: ['CBC', 'Thyroid Profile', 'Vitamin D & B12', 'Iron Studies', 'PAP Smear Add-on'],
  },
  {
    id: 'SEN-08',
    name: 'Senior Citizen Full Checkup',
    category: 'Senior Citizen',
    parameters: 96,
    fasting: true,
    turnaround: '24-48 hrs',
    price: 2199,
    mrp: 3799,
    includes: ['Full Body Essentials', 'Bone Health', 'Cardiac Risk', 'Prostate/PSA (if applicable)'],
  },
]

export default function TestPackages() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return packages.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [activeCategory, query])

  return (
    <>
      <section className="packages-header">
        <div className="wrap packages-header-inner">
          <span className="eyebrow">72+ tests · 9 curated packages</span>
          <h1>Test packages &amp; diagnostic services</h1>
          <p className="packages-lede">
            Every package below is priced upfront, reviewed by a certified pathologist,
            and available for home collection or in-center visits.
          </p>

          <div className="packages-search">
            <input
              type="search"
              placeholder="Search packages — e.g. thyroid, full body, diabetes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search test packages"
            />
          </div>

          <div className="category-chips" role="tablist" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={activeCategory === c}
                className={`chip ${activeCategory === c ? 'chip-active' : ''}`}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section packages-list-section">
        <div className="wrap">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p>No packages match "{query}". Try a different search term or category.</p>
            </div>
          ) : (
            <div className="package-grid">
              {filtered.map((p) => (
                <article className="package-card" key={p.id}>
                  <div className="package-card-head">
                    <span className="mono package-id">{p.id}</span>
                    {p.fasting && <span className="fasting-tag mono">Fasting required</span>}
                  </div>

                  <h3>{p.name}</h3>

                  <div className="package-meta">
                    <span>{p.parameters} parameters</span>
                    <span className="dot" />
                    <span className="mono">{p.turnaround}</span>
                  </div>

                  <ul className="package-includes">
                    {p.includes.slice(0, 4).map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>

                  <div className="package-card-foot">
                    <div className="package-price">
                      <span className="mono price-now">₹{p.price}</span>
                      <span className="mono price-mrp">₹{p.mrp}</span>
                    </div>
                    <button className="btn btn-dark btn-sm">Book now</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="cta-banner">
        <div className="wrap cta-banner-inner">
          <div>
            <h2>Not sure which package fits?</h2>
            <p>Talk to our care team — they'll help you pick the right tests for your needs.</p>
          </div>
          <a href="tel:1800123456" className="btn btn-primary">Call 1800-123-456</a>
        </div>
      </section>
    </>
  )
}
