import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">S+</span>
            <span className="brand-name">SmartLogix</span>
          </div>
          <p className="footer-note">
            NABL &amp; CAP accredited diagnostic labs. Results you and your doctor can act on.
          </p>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="/test-packages">Health Packages</a></li>
            <li><a href="#">Individual Tests</a></li>
            <li><a href="#">Home Sample Collection</a></li>
            <li><a href="#">Corporate Checkups</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About SmartLogix</a></li>
            <li><a href="#">Lab Accreditation</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li className="mono">1800-123-456</li>
            <li className="mono">care@smartlogix.example</li>
            <li>Mon–Sun, 6 AM – 10 PM</li>
          </ul>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <span>© 2026 SmartLogix Diagnostics. All reports are reviewed by certified pathologists.</span>
        <div className="footer-legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}
