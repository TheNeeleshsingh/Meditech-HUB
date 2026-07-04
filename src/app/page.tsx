import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <div className={`${styles.badge} animate-fade-in-up`}>ISO 9001:2015 Certified</div>
            <h1 className={`${styles.heroTitle} animate-fade-in-up`} style={{ animationDelay: '0.1s' }}>
              Next-Generation Medical <br/><span className={styles.highlight}>Technology Solutions</span>
            </h1>
            <p className={`${styles.heroSubtitle} animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
              Equipping top-tier healthcare facilities with precision diagnostic, life-support, and monitoring systems. Engineering the future of patient care.
            </p>
            <div className={`${styles.heroActions} animate-fade-in-up`} style={{ animationDelay: '0.3s' }}>
              <Link href="/products" className="btn-primary">Explore Equipment</Link>
              <Link href="/products" className="btn-secondary">View Product Catalog</Link>
            </div>
          </div>
          
          <div className={`${styles.heroFloatingCards} animate-fade-in-up`} style={{ animationDelay: '0.5s' }}>
            <div className={`${styles.floatingCard} glass-panel`}>
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
              </div>
              <div className={styles.cardData}>
                <h4>99.9%</h4>
                <p>Uptime Reliability</p>
              </div>
            </div>
            <div className={`${styles.floatingCard} glass-panel`} style={{ marginTop: '40px' }}>
              <div className={styles.cardIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <div className={styles.cardData}>
                <h4>24/7</h4>
                <p>AMC Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS STRIP */}
      <section className={styles.statsStrip}>
        <div className={`container ${styles.statsGrid}`}>
          <div className={styles.statItem}>
            <h3 className={styles.glowText}>500+</h3>
            <p>Hospitals Equipped</p>
          </div>
          <div className={styles.statItem}>
            <h3 className={styles.glowText}>15+</h3>
            <p>Years Experience</p>
          </div>
          <div className={styles.statItem}>
            <h3 className={styles.glowText}>2,000+</h3>
            <p>Installations</p>
          </div>
          <div className={styles.statItem}>
            <h3 className={styles.glowText}>50+</h3>
            <p>Expert Engineers</p>
          </div>
        </div>
      </section>

      {/* TRUSTED PARTNERS MARQUEE */}
      <section className={styles.partnersSection}>
        <div className="container">
          <p className={styles.partnersLabel}>Trusted by world-class healthcare institutions</p>
        </div>
        <div className={styles.marqueeContainer}>
          <div className={styles.marquee}>
            <span>Apollo Hospitals</span>
            <span className={styles.dot}>•</span>
            <span>Fortis Healthcare</span>
            <span className={styles.dot}>•</span>
            <span>Max Super Speciality</span>
            <span className={styles.dot}>•</span>
            <span>AIIMS</span>
            <span className={styles.dot}>•</span>
            <span>Manipal Hospitals</span>
            <span className={styles.dot}>•</span>
            <span>Medanta The Medicity</span>
            <span className={styles.dot}>•</span>
            <span>Cleveland Clinic</span>
            <span className={styles.dot}>•</span>
            <span>Mayo Clinic</span>
          </div>
          <div className={styles.marquee} aria-hidden="true">
            <span>Apollo Hospitals</span>
            <span className={styles.dot}>•</span>
            <span>Fortis Healthcare</span>
            <span className={styles.dot}>•</span>
            <span>Max Super Speciality</span>
            <span className={styles.dot}>•</span>
            <span>AIIMS</span>
            <span className={styles.dot}>•</span>
            <span>Manipal Hospitals</span>
            <span className={styles.dot}>•</span>
            <span>Medanta The Medicity</span>
            <span className={styles.dot}>•</span>
            <span>Cleveland Clinic</span>
            <span className={styles.dot}>•</span>
            <span>Mayo Clinic</span>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className={styles.certifications}>
        <div className={`container ${styles.certGrid}`}>
          <div className={`${styles.certCard} hover-lift`}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            <h4>ISO 13485:2016</h4>
            <p>Medical Device Quality Management</p>
          </div>
          <div className={`${styles.certCard} hover-lift`}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
            <h4>FDA Approved</h4>
            <p>Cleared for clinical diagnostics</p>
          </div>
          <div className={`${styles.certCard} hover-lift`}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--neon-cyan)" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <h4>CE Certified</h4>
            <p>European health and safety standards</p>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className={styles.about}>
        <div className={`container ${styles.aboutGrid}`}>
          <div className={styles.aboutImages}>
            <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?q=80&w=1000&auto=format&fit=crop" alt="Medical Experts" className={styles.mainImage} />
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop" alt="Laboratory" className={styles.overlayImage} />
          </div>
          <div className={styles.aboutText}>
            <h2 className={styles.sectionTitle}>Setting the Standard in <br/>Medical Excellence</h2>
            <p className={styles.sectionLead}>
              Meditech HUB bridges the gap between revolutionary medical technology and daily clinical practice. 
            </p>
            <p className={styles.sectionBody}>
              Our comprehensive portfolio encompasses everything from high-field MRI scanners to precision surgical instruments. We don't just supply equipment; we architect healthcare environments. Every product is backed by rigorous ISO-certified quality assurance and our elite team of biomedical engineers.
            </p>
            <div className={styles.featureList}>
              <div className={styles.featureItem}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                Rapid Emergency Dispatch
              </div>
              <div className={styles.featureItem}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                FDA & CE Certified Catalog
              </div>
              <div className={styles.featureItem}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                Secure Enterprise Procurement
              </div>
            </div>
            <Link href="/about" className={styles.textLink}>Learn more about our legacy →</Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS SHOWCASE */}
      <section className={styles.featuredShowcase}>
        <div className="container">
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.preTitle}>Flagship Technology</span>
            <h2 className={styles.sectionTitle}>Featured Equipment</h2>
            <p className={styles.sectionSubtitle}>Discover our most advanced, top-of-the-line medical systems.</p>
          </div>
          
          <div className={styles.showcaseGrid}>
            <Link href="/products" className={`${styles.showcaseCard} glass-panel hover-lift`}>
              <div className={styles.showcaseImageWrapper}>
                <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" alt="Advanced MRI System" className={styles.showcaseImg} />
                <div className={styles.showcaseGlow}></div>
              </div>
              <div className={styles.showcaseContent}>
                <span className={styles.badge} style={{ marginBottom: '12px' }}>New Arrival</span>
                <h3>Quantum Ultra 3T MRI</h3>
                <p>High-resolution magnetic resonance imaging with AI-assisted artifact reduction and ultra-fast scanning protocols.</p>
                <span className={styles.textLink} style={{ color: 'var(--neon-cyan)', display: 'inline-block', marginTop: '16px' }}>View Specifications →</span>
              </div>
            </Link>

            <Link href="/products" className={`${styles.showcaseCard} glass-panel hover-lift`}>
              <div className={styles.showcaseImageWrapper}>
                <img src="https://images.unsplash.com/photo-1583912263050-b83ba7918cd0?q=80&w=800&auto=format&fit=crop" alt="ICU Ventilator" className={styles.showcaseImg} />
                <div className={styles.showcaseGlow}></div>
              </div>
              <div className={styles.showcaseContent}>
                <span className={styles.badge} style={{ marginBottom: '12px' }}>Bestseller</span>
                <h3>AeroVent Pro ICU</h3>
                <p>Advanced life-support ventilator with adaptive breathing algorithms and continuous telemetry monitoring.</p>
                <span className={styles.textLink} style={{ color: 'var(--neon-cyan)', display: 'inline-block', marginTop: '16px' }}>View Specifications →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.sectionHeaderCenter}>
            <span className={styles.preTitle}>Our Portfolio</span>
            <h2 className={styles.sectionTitle}>Enterprise Clinical Solutions</h2>
            <p className={styles.sectionSubtitle}>Explore our specialized divisions engineered for comprehensive hospital coverage.</p>
          </div>
          
          <div className={styles.categoryGrid}>
            <Link href="/products?category=imaging" className={`${styles.categoryCard} hover-lift`}>
              <div className={styles.catIconWrapper}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle></svg>
              </div>
              <h3>Diagnostic Imaging</h3>
              <p>High-resolution MRI, CT, and Digital X-Ray systems.</p>
            </Link>
            <Link href="/products?category=life-support" className={`${styles.categoryCard} hover-lift`}>
              <div className={styles.catIconWrapper}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9C8.8 1 15.2 1 19.1 4.9C23 8.8 23 15.2 19.1 19.1C15.2 23 8.8 23 4.9 19.1Z"></path><path d="M2 12H22"></path><path d="M12 2V22"></path></svg>
              </div>
              <h3>Life-Support Systems</h3>
              <p>Critical care ventilators and advanced anesthesia delivery.</p>
            </Link>
            <Link href="/products?category=monitoring" className={`${styles.categoryCard} hover-lift`}>
              <div className={styles.catIconWrapper}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
              </div>
              <h3>Patient Monitors</h3>
              <p>Real-time vital signs and continuous ECG telemetry.</p>
            </Link>
            <Link href="/products?category=suction" className={`${styles.categoryCard} hover-lift`}>
              <div className={styles.catIconWrapper}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <h3>Suction Machines</h3>
              <p>High-vacuum surgical and airway clearance pumps.</p>
            </Link>
            <Link href="/products?category=oxygen" className={`${styles.categoryCard} hover-lift`}>
              <div className={styles.catIconWrapper}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>
              </div>
              <h3>Oxygen Concentrators</h3>
              <p>Continuous flow medical-grade respiratory solutions.</p>
            </Link>
            <Link href="/products?category=surgical" className={`${styles.categoryCard} hover-lift`}>
              <div className={styles.catIconWrapper}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
              </div>
              <h3>Surgical Instruments</h3>
              <p>German stainless steel scalpels, forceps, and retractors.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL */}
      <section className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionHeaderCenter}>
            <h2 className={styles.sectionTitle}>Trusted by Industry Leaders</h2>
          </div>
          
          <div className={styles.carouselWrapper}>
            <div className={styles.carousel}>
              <div className={styles.testimonialCard}>
                <div className={styles.quoteIcon}>"</div>
                <p className={styles.quote}>The Quantum MRI Scanner we procured from Meditech HUB has revolutionized our diagnostic capabilities. The image clarity is unmatched, and their AMC response time is phenomenal.</p>
                <div className={styles.authorMeta}>
                  <div className={styles.authorAvatar}>RK</div>
                  <div>
                    <h4>Dr. Rajesh Kumar</h4>
                    <span>Chief Radiologist, Apollo Clinics</span>
                  </div>
                </div>
              </div>
              <div className={styles.testimonialCard}>
                <div className={styles.quoteIcon}>"</div>
                <p className={styles.quote}>Upgrading our ICU with AeroVent Pro ventilators was seamless thanks to Meditech HUB. The equipment is highly reliable during critical patient care situations.</p>
                <div className={styles.authorMeta}>
                  <div className={styles.authorAvatar}>SD</div>
                  <div>
                    <h4>Dr. Sneha Desai</h4>
                    <span>Head of Critical Care, Fortis</span>
                  </div>
                </div>
              </div>
              <div className={styles.testimonialCard}>
                <div className={styles.quoteIcon}>"</div>
                <p className={styles.quote}>We rely exclusively on Meditech for our OR instruments. The durability of their German stainless steel surgical sets is absolutely world-class.</p>
                <div className={styles.authorMeta}>
                  <div className={styles.authorAvatar}>AM</div>
                  <div>
                    <h4>Dr. Amit Mehta</h4>
                    <span>Lead Surgeon, Max Healthcare</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className={styles.cta}>
        <div className={`container ${styles.ctaContent}`}>
          <h2>Ready to Upgrade Your Facility?</h2>
          <p>Partner with Meditech HUB for next-generation equipment and dedicated enterprise support.</p>
          <Link href="/contact" className="btn-primary" style={{ background: 'var(--surface)', color: 'var(--primary)', marginTop: '30px', display: 'inline-block' }}>
            Contact Enterprise Sales
          </Link>
        </div>
      </section>
    </div>
  );
}
