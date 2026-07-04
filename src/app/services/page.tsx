import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Service & Maintenance - Meditech HUB',
  description: 'Enterprise medical equipment AMC, Repair, Calibration, and Installation support services.',
}

export default function ServicesPage() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.badge}>Enterprise Support</div>
          <h1 className={styles.heroTitle}>Service & Maintenance</h1>
          <p className={styles.heroSubtitle}>Ensuring your medical equipment operates at peak performance. We offer comprehensive enterprise support for hospitals and clinics nationwide.</p>
        </div>
      </section>

      <section className="container" style={{ padding: '100px 0' }}>
        <div className={styles.servicesGrid}>
          {/* AMC */}
          <div className={`${styles.serviceCard} hover-lift`}>
            <div className={styles.iconWrapper}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <h2>Annual Maintenance Contracts (AMC)</h2>
            <p>Comprehensive coverage for your most critical assets. Our AMC plans include regular preventative maintenance, priority emergency response, and free spare part replacements for covered equipment.</p>
          </div>
          
          {/* Repair */}
          <div className={`${styles.serviceCard} hover-lift`}>
            <div className={styles.iconWrapper}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>
            </div>
            <h2>Emergency Repair Services</h2>
            <p>24/7 on-call technical support and rapid dispatch of certified biomedical engineers to your facility. We ensure minimal downtime for life-support and diagnostic machinery.</p>
          </div>

          {/* Installation */}
          <div className={`${styles.serviceCard} hover-lift`}>
            <div className={styles.iconWrapper}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            </div>
            <h2>Installation & Training</h2>
            <p>Expert installation of complex machinery (MRI, CT Scanners, Ventilators) compliant with international safety standards. Includes full operational training for your hospital staff.</p>
          </div>

          {/* Calibration */}
          <div className={`${styles.serviceCard} hover-lift`}>
            <div className={styles.iconWrapper}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            </div>
            <h2>Calibration Services</h2>
            <p>Precision calibration of patient monitors, defibrillators, and lab equipment to ensure 100% accuracy in clinical readings and compliance with medical auditing boards.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Need Immediate Technical Support?</h2>
          <p>Our biomedical engineers are standing by to assist your facility.</p>
          <div className={styles.ctaButtons}>
            <Link href="/contact?type=SUPPORT" className="btn-primary" style={{ background: 'var(--surface)', color: 'var(--primary)' }}>Request Support</Link>
            <Link href="/contact?type=AMC" className="btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>Inquire About AMC</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
