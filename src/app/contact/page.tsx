'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './page.module.css';

function ContactForm() {
  const searchParams = useSearchParams();
  const initialProductId = searchParams.get('productId') || '';
  const productName = searchParams.get('productName') || '';
  const typeParam = searchParams.get('type') || 'GENERAL';

  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    hospital: '',
    phone: '',
    message: productName ? `I am interested in the ${productName} and would like to request more information or a quote.` : '',
    productId: initialProductId,
    inquiryType: typeParam.toUpperCase(),
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ customerName: '', email: '', hospital: '', phone: '', message: '', productId: '', inquiryType: 'GENERAL' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {status === 'success' && (
        <div className={styles.successMessage}>
          Thank you! Your inquiry has been submitted successfully. Our team will contact you shortly.
        </div>
      )}
      
      {status === 'error' && (
        <div className={styles.errorMessage}>
          An error occurred while submitting your inquiry. Please try again or call us directly.
        </div>
      )}

      {productName && (
        <div className={styles.productReference}>
          <strong>Inquiring about:</strong> {productName}
        </div>
      )}

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="customerName">Full Name *</label>
          <input type="text" id="customerName" name="customerName" required value={formData.customerName} onChange={handleChange} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="inquiryType">Inquiry Type *</label>
          <select id="inquiryType" name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
            <option value="GENERAL">General Inquiry</option>
            <option value="QUOTE">Request Quotation</option>
            <option value="DEMO">Schedule Demo</option>
            <option value="AMC">AMC Service</option>
            <option value="SUPPORT">Technical Support</option>
          </select>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="email">Email Address *</label>
          <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="phone">Phone Number *</label>
          <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="hospital">Hospital / Clinic Name</label>
        <input type="text" id="hospital" name="hospital" value={formData.hospital} onChange={handleChange} />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">Your Message / Requirements *</label>
        <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange}></textarea>
      </div>

      <button type="submit" className="btn-primary" disabled={status === 'loading'} style={{ width: '100%' }}>
        {status === 'loading' ? 'Submitting...' : 'Submit Inquiry'}
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>Get in touch with our experts for equipment quotes, technical support, or partnership inquiries.</p>
        </div>
      </div>

      <div className={`container ${styles.contactGrid}`}>
        <div className={styles.contactInfo}>
          <div className={styles.infoCard}>
            <h3>Corporate Headquarters</h3>
            <p>45 Medical Tech Park</p>
            <p>Okhla Industrial Area Phase-II</p>
            <p>New Delhi, 110020, India</p>
          </div>
          
          <div className={styles.infoCard}>
            <h3>Direct Contact</h3>
            <p><strong>Sales & Inquiries:</strong> +91 98765 43210</p>
            <p><strong>Technical Support:</strong> +91 98765 43211</p>
            <p><strong>Email:</strong> support@meditechhub.in</p>
          </div>
          
          <div className={styles.infoCard}>
            <h3>Business Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 9:00 AM - 2:00 PM</p>
            <p>Sunday: Closed</p>
            <p style={{ marginTop: '12px', fontSize: '0.9rem', color: 'var(--secondary)' }}>
              * 24/7 Support available for premium AMC clients
            </p>
          </div>
        </div>

        <div className={styles.formContainer}>
          <h2>Send us a Message</h2>
          <p className={styles.formSubtitle}>Fill out the form below and our sales representatives will get back to you within 24 hours.</p>
          <Suspense fallback={<div>Loading form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
