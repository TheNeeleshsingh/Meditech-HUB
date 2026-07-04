import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  Award,
  CheckCircle,
  HeartPulse,
  Activity,
  Users,
  Clock,
  Lock,
  Phone,
  FileText,
  Building,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'Our Legacy of Healthcare Innovation | Meditech HUB',
  description: 'Learn about Meditech HUB\'s legacy, our journey of healthcare innovation since 2020, our core values, and our mission to simplify medical equipment procurement across India.',
};

export default function AboutPage() {
  return (
    <div className={styles.pageContainer}>
      {/* 1. HERO SECTION */}
      <section className={`${styles.section} ${styles.hero}`}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>Our Legacy</div>
            <h1 className={styles.heroTitle}>
              Transforming Healthcare Through Trusted Medical Technology
            </h1>
            <p className={styles.heroSubtitle}>
              Meditech HUB has been dedicated to connecting hospitals, clinics, and healthcare providers with world-class medical equipment that improves patient outcomes and operational excellence.
            </p>
            <div className={styles.missionBlock}>
              <strong>Our Mission:</strong> To democratize access to advanced healthcare technology across India by providing reliable, high-quality medical equipment and world-class biomedical engineering support.
            </div>
            
            <div className={styles.heroMetrics}>
              <div className={styles.metricMiniCard}>
                <span className={styles.metricMiniVal}>500+</span>
                <span className={styles.metricMiniLabel}>Equipment Installations</span>
              </div>
              <div className={styles.metricMiniCard}>
                <span className={styles.metricMiniVal}>150+</span>
                <span className={styles.metricMiniLabel}>Healthcare Partners</span>
              </div>
              <div className={styles.metricMiniCard}>
                <span className={styles.metricMiniVal}>98%</span>
                <span className={styles.metricMiniLabel}>Client Satisfaction</span>
              </div>
              <div className={styles.metricMiniCard}>
                <span className={styles.metricMiniVal}>24/7</span>
                <span className={styles.metricMiniLabel}>Technical Support</span>
              </div>
            </div>
          </div>

          <div className={styles.heroImageWrapper}>
            <img
              src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop"
              alt="Medical Professionals with Technology"
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* 2. OUR JOURNEY TIMELINE */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Timeline</span>
            <h2 className={styles.sectionTitle}>Our Journey of Innovation</h2>
            <p className={styles.sectionSubtitle}>
              A track record of scaling healthcare solutions and improving clinical procurement workflows across India.
            </p>
          </div>

          <div className={styles.timelineWrapper}>
            <div className={styles.timelineLine}></div>

            {/* 2020 */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineNode}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineYear}>2020</div>
                  <h3 className={styles.timelineTitle}>Foundation of Meditech HUB</h3>
                  <p className={styles.timelineDesc}>
                    Established with a foundational mission to streamline medical equipment distribution for local clinics and community healthcare centers.
                  </p>
                </div>
              </div>
            </div>

            {/* 2021 */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineNode}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineYear}>2021</div>
                  <h3 className={styles.timelineTitle}>Expanded Diagnostic Portfolio</h3>
                  <p className={styles.timelineDesc}>
                    Partnered with global medical device manufacturers to supply high-end ultrasound, diagnostic imaging, and telemetry monitoring systems.
                  </p>
                </div>
              </div>
            </div>

            {/* 2022 */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineNode}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineYear}>2022</div>
                  <h3 className={styles.timelineTitle}>Hospital Procurement Solutions</h3>
                  <p className={styles.timelineDesc}>
                    Entered the institutional procurement solutions market, providing custom turnkey setups for newly constructed multi-specialty hospitals.
                  </p>
                </div>
              </div>
            </div>

            {/* 2023 */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineNode}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineYear}>2023</div>
                  <h3 className={styles.timelineTitle}>Multi-City Service Scaling</h3>
                  <p className={styles.timelineDesc}>
                    Expanded logistics, warehousing, and AMC engineering service networks to support healthcare clients across more than 20 Indian cities.
                  </p>
                </div>
              </div>
            </div>

            {/* 2024 */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineNode}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineYear}>2024</div>
                  <h3 className={styles.timelineTitle}>Digital Procurement Platform</h3>
                  <p className={styles.timelineDesc}>
                    Launched our unified digital portal, enabling hospitals to request quotes, compare technical specifications, and manage AMC schedules online.
                  </p>
                </div>
              </div>
            </div>

            {/* 2025 */}
            <div className={styles.timelineItem}>
              <div className={styles.timelineNode}></div>
              <div className={styles.timelineContent}>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineYear}>2025</div>
                  <h3 className={styles.timelineTitle}>Enterprise Marketplace Launch</h3>
                  <p className={styles.timelineDesc}>
                    Introduced a comprehensive multi-vendor B2B medical equipment marketplace, connecting verified buyers with premium global OEMs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY HEALTHCARE ORGANIZATIONS TRUST US */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Quality & Credibility</span>
            <h2 className={styles.sectionTitle}>Why Healthcare Organizations Trust Us</h2>
            <p className={styles.sectionSubtitle}>
              We maintain rigid quality standards to ensure clinical safety, cost efficiency, and peace of mind for procurement teams.
            </p>
          </div>

          <div className={styles.trustGrid}>
            {/* Card 1 */}
            <div className={styles.trustCard}>
              <div className={styles.trustHeader}>
                <Award className={styles.trustIcon} size={28} />
                <h3 className={styles.trustTitle}>ISO Certified Processes</h3>
              </div>
              <p className={styles.trustDesc}>
                Our operations conform strictly to ISO 9001:2015 and ISO 13485:2016 quality systems for medical device distribution and servicing.
              </p>
            </div>

            {/* Card 2 */}
            <div className={styles.trustCard}>
              <div className={styles.trustHeader}>
                <ShieldCheck className={styles.trustIcon} size={28} />
                <h3 className={styles.trustTitle}>Verified Equipment Suppliers</h3>
              </div>
              <p className={styles.trustDesc}>
                We verify and source directly from official manufacturers, eliminating middlemen to guarantee authentic components and equipment.
              </p>
            </div>

            {/* Card 3 */}
            <div className={styles.trustCard}>
              <div className={styles.trustHeader}>
                <Building className={styles.trustIcon} size={28} />
                <h3 className={styles.trustTitle}>OEM Warranty Support</h3>
              </div>
              <p className={styles.trustDesc}>
                Every high-value device comes backed by full OEM warranties, original factory documentation, and dedicated warranty claims processing.
              </p>
            </div>

            {/* Card 4 */}
            <div className={styles.trustCard}>
              <div className={styles.trustHeader}>
                <Activity className={styles.trustIcon} size={28} />
                <h3 className={styles.trustTitle}>Biomedical Engineering Team</h3>
              </div>
              <p className={styles.trustDesc}>
                Our in-house team of certified biomedical engineers handles installation, routine calibration, and emergency troubleshooting.
              </p>
            </div>

            {/* Card 5 */}
            <div className={styles.trustCard}>
              <div className={styles.trustHeader}>
                <Lock className={styles.trustIcon} size={28} />
                <h3 className={styles.trustTitle}>Secure Procurement Workflow</h3>
              </div>
              <p className={styles.trustDesc}>
                Protect your institutional budget with secure escrow payments, transparent quoting processes, and legally compliant contracts.
              </p>
            </div>

            {/* Card 6 */}
            <div className={styles.trustCard}>
              <div className={styles.trustHeader}>
                <Clock className={styles.trustIcon} size={28} />
                <h3 className={styles.trustTitle}>Dedicated Post-Sales Support</h3>
              </div>
              <p className={styles.trustDesc}>
                Minimize clinical downtime with structured Annual Maintenance Contracts (AMC), guaranteed turnaround times, and 24/7 helpdesk lines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR IMPACT */}
      <section className={`${styles.section} ${styles.impactBg}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Impact in Numbers</span>
            <h2 className={styles.sectionTitle}>Our Track Record of Care</h2>
            <p className={styles.sectionSubtitle}>
              By equipping hospitals and clinics, we touch patient lives and support clinical personnel daily.
            </p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Hospitals Served</div>
              <p className={styles.statDesc}>Top-tier institutions and clinic groups</p>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>2,500+</div>
              <div className={styles.statLabel}>Medical Devices Delivered</div>
              <p className={styles.statDesc}>From surgical hand-tools to MRI systems</p>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>10,000+</div>
              <div className={styles.statLabel}>Service Requests Resolved</div>
              <p className={styles.statDesc}>Ensuring zero operational disruption</p>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>98.4%</div>
              <div className={styles.statLabel}>Customer Satisfaction</div>
              <p className={styles.statDesc}>Based on institutional annual feedback</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR CORE VALUES */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Corporate Philosophy</span>
            <h2 className={styles.sectionTitle}>Our Core Values</h2>
            <p className={styles.sectionSubtitle}>
              These foundational beliefs govern how we interact with manufacturers, clinical partners, and each other.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            {/* Integrity */}
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <ShieldCheck size={28} />
              </div>
              <h3 className={styles.valueTitle}>Integrity</h3>
              <p className={styles.valueDesc}>
                We prioritize transparent pricing, authentic parts, and fair bidding across all digital transactions.
              </p>
            </div>

            {/* Innovation */}
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <TrendingUp size={28} />
              </div>
              <h3 className={styles.valueTitle}>Innovation</h3>
              <p className={styles.valueDesc}>
                Simplifying complex procurement setups through modern, automated digital systems and catalog tools.
              </p>
            </div>

            {/* Patient Safety */}
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <HeartPulse size={28} />
              </div>
              <h3 className={styles.valueTitle}>Patient Safety</h3>
              <p className={styles.valueDesc}>
                Ensuring all systems undergo clinical validation, testing, and standard calibration before deployment.
              </p>
            </div>

            {/* Reliability */}
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Award size={28} />
              </div>
              <h3 className={styles.valueTitle}>Reliability</h3>
              <p className={styles.valueDesc}>
                Being a trusted anchor during emergency repair setups and continuous clinical service demands.
              </p>
            </div>

            {/* Long-Term Partnerships */}
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <Users size={28} />
              </div>
              <h3 className={styles.valueTitle}>Long-Term Partnerships</h3>
              <p className={styles.valueDesc}>
                We support procurement and engineering teams long after initial equipment sales and setups.
              </p>
            </div>

            {/* Excellence */}
            <div className={styles.valueCard}>
              <div className={styles.valueIconWrapper}>
                <CheckCircle size={28} />
              </div>
              <h3 className={styles.valueTitle}>Excellence</h3>
              <p className={styles.valueDesc}>
                Committed to delivering world-class service levels and maintaining highly calibrated device performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CLIENT TESTIMONIALS */}
      <section className={`${styles.section} ${styles.testimonialsBg}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Client Feedback</span>
            <h2 className={styles.sectionTitle}>What Healthcare Leaders Say</h2>
            <p className={styles.sectionSubtitle}>
              Hear from administrative, procurement, and technical leads who use Meditech HUB.
            </p>
          </div>

          <div className={styles.testimonialsGrid}>
            {/* Testimonial 1 */}
            <div className={styles.testimonialCard}>
              <p className={styles.quoteText}>
                "The procurement process with Meditech HUB has cut down our equipment sourcing lead time by 40%. Their digital platform and transparent bidding are game-changers."
              </p>
              <div className={styles.authorMeta}>
                <div className={styles.authorAvatar}>RM</div>
                <div className={styles.authorDetails}>
                  <h4>Dr. Ramesh Mehta</h4>
                  <span>Chief Administrator, Metro General Hospital</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className={styles.testimonialCard}>
              <p className={styles.quoteText}>
                "Sourcing multi-vendor equipment used to be a logistics nightmare. Meditech HUB consolidated our orders, verified the warranties, and handled setup seamlessly."
              </p>
              <div className={styles.authorMeta}>
                <div className={styles.authorAvatar}>SR</div>
                <div className={styles.authorDetails}>
                  <h4>Sunita Roy</h4>
                  <span>VP Procurement, Apex Healthcare Group</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className={styles.testimonialCard}>
              <p className={styles.quoteText}>
                "As an engineer, I appreciate their rigorous QC. The equipment arrives fully calibrated, and their post-sales biomedical support team is top-tier."
              </p>
              <div className={styles.authorMeta}>
                <div className={styles.authorAvatar}>AS</div>
                <div className={styles.authorDetails}>
                  <h4>Anil Sharma</h4>
                  <span>Senior Biomedical Engineer, City Heart Institute</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FUTURE VISION */}
      <section className={styles.section}>
        <div className="container">
          <div className={`container ${styles.visionGrid}`}>
            <div>
              <h2 className={styles.visionTitle}>The Future of Healthcare Procurement</h2>
              <div className={styles.visionText}>
                <p>
                  At Meditech HUB, our vision is to build India's most trusted and efficient digital healthcare procurement ecosystem. By removing friction from equipment sourcing, quotation requests, and after-sales maintenance, we empower medical professionals to focus on what matters most: saving lives.
                </p>
                <p className={styles.visionHighlight}>
                  We are continuously innovating our B2B marketplace to integrate smart order tracking, automated AMC renewals, and predictive maintenance alerts. We believe that by digitizing the supply chain, we can help reduce clinical operational costs and improve care accessibility in every corner of the country.
                </p>
              </div>
            </div>
            <div className={styles.visionImageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop"
                alt="Modern Laboratory and Technology"
                className={styles.visionImage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION */}
      <section className={`${styles.section} ${styles.cta}`}>
        <div className={`container ${styles.ctaContent}`}>
          <h2 className={styles.ctaTitle}>Partner With Meditech HUB</h2>
          <p className={styles.ctaSubtitle}>
            Equip your facility with world-class medical technology. Get transparent quotations, expert calibration, and dedicated service.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/products" className="btn-secondary">
              Browse Equipment
            </Link>
            <Link href="/contact" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Contact Sales <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
