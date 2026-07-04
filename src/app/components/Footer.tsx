import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <div className={styles.logo}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.logoIcon}>
              <path d="M12 2V6M12 18V22M6 12H2M22 12H18M19.0711 4.92893L16.2426 7.75736M7.75736 16.2426L4.92893 19.0711M19.0711 19.0711L16.2426 16.2426M7.75736 7.75736L4.92893 4.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Meditech <span style={{ color: 'var(--secondary)' }}>HUB</span></span>
          </div>
          <p className={styles.brandText}>
            Delivering precision medical technology to hospitals and clinics across India. Empowering healthcare professionals with enterprise-grade clinical solutions.
          </p>
          <div className={styles.certifications}>
            <span className={styles.certBadge}>ISO 9001:2015</span>
            <span className={styles.certBadge}>FDA Compliant</span>
            <span className={styles.certBadge}>CE Marked</span>
          </div>
        </div>

        <div className={styles.footerColumn}>
          <h3>Equipment</h3>
          <Link href="/products?category=imaging">Diagnostic Imaging</Link>
          <Link href="/products?category=life-support">Life-Support Systems</Link>
          <Link href="/products?category=monitoring">Patient Monitors</Link>
          <Link href="/products?category=surgical">Surgical Instruments</Link>
        </div>

        <div className={styles.footerColumn}>
          <h3>Company</h3>
          <Link href="/about">About Us</Link>
          <Link href="/services">AMC Services</Link>
          <Link href="/contact">Contact Support</Link>
          <Link href="/admin/login">Partner Portal</Link>
        </div>

        <div className={styles.footerNewsletter}>
          <h3>Stay Updated</h3>
          <p>Subscribe to our newsletter for the latest advancements in medical technology.</p>
          <form className={styles.newsletterForm}>
            <input type="email" placeholder="Corporate Email Address" required />
            <button type="submit">→</button>
          </form>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Meditech HUB Medical Systems. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
