'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useQuote } from '@/app/context/QuoteContext';
import { ShieldCheck, CheckCircle, FileText, Send, Building2, MapPin, Calendar, IndianRupee } from 'lucide-react';
import styles from './page.module.css';

function ContactForm() {
  const searchParams = useSearchParams();
  const { quoteItems, clearQuote } = useQuote();

  const initialProductId = searchParams.get('productId') || '';
  const productName = searchParams.get('productName') || '';
  const typeParam = searchParams.get('type') || 'GENERAL';

  const isBulkQuote = typeParam === 'BULK_QUOTE' && quoteItems.length > 0;

  const defaultMsg = isBulkQuote
    ? `Requesting consolidated bulk quotation for ${quoteItems.length} selected medical equipment items: ${quoteItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}.`
    : productName
    ? `I am interested in procuring the ${productName} and would like to request an official quotation, specifications, and delivery timeline.`
    : 'I would like to consult with your medical procurement team regarding hospital equipment.';

  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    hospital: '',
    phone: '',
    quantity: '1',
    location: '',
    procurementTimeline: '1-2 Weeks',
    budget: '',
    message: defaultMsg,
    productId: initialProductId,
    inquiryType: isBulkQuote ? 'BULK_QUOTE' : typeParam.toUpperCase(),
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (isBulkQuote) {
      setFormData(prev => ({
        ...prev,
        inquiryType: 'BULK_QUOTE',
        message: `Requesting consolidated bulk quotation for ${quoteItems.length} selected medical equipment items:\n\n` +
          quoteItems.map((item, idx) => `${idx + 1}. ${item.name} (${item.brand || 'Generic'}) - Qty: ${item.quantity} [Category: ${item.category}]`).join('\n')
      }));
    }
  }, [isBulkQuote, quoteItems]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const payload = {
        ...formData,
        itemsJson: isBulkQuote ? JSON.stringify(quoteItems) : undefined
      };

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus('success');
        if (isBulkQuote) {
          clearQuote();
        }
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
          <CheckCircle size={24} />
          <div>
            <strong>Inquiry Submitted Successfully!</strong>
            <p>Our senior medical procurement consultant will send an official PDF quotation & contact you within 2 to 4 business hours.</p>
          </div>
        </div>
      )}
      
      {status === 'error' && (
        <div className={styles.errorMessage}>
          An error occurred while submitting your RFQ. Please try again or call our direct procurement line +91 98765 43210.
        </div>
      )}

      {/* Selected Products Banner */}
      {isBulkQuote ? (
        <div className={styles.productReference}>
          <FileText size={18} />
          <div>
            <strong>Bulk Quote Cart ({quoteItems.length} Products):</strong>
            <ul style={{ margin: '6px 0 0 16px', padding: 0, fontSize: '0.85rem' }}>
              {quoteItems.map(i => (
                <li key={i.id}>{i.quantity} × {i.name}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : productName ? (
        <div className={styles.productReference}>
          <FileText size={18} />
          <div>
            <strong>Inquiring For Equipment:</strong> {productName}
          </div>
        </div>
      ) : null}

      {/* Personal & Organization Details */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="customerName">Full Name *</label>
          <input type="text" id="customerName" name="customerName" required value={formData.customerName} onChange={handleChange} placeholder="e.g. Dr. Rajesh Sharma" />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="hospital">Hospital / Clinic / Organization Name *</label>
          <input type="text" id="hospital" name="hospital" required value={formData.hospital} onChange={handleChange} placeholder="e.g. Apollo Super Speciality Hospital" />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="email">Email Address *</label>
          <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="procurement@hospital.com" />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="phone">Mobile / Phone Number *</label>
          <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
        </div>
      </div>

      {/* Procurement Logistics Details */}
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="location">City & State (Delivery Location)</label>
          <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. New Delhi, Delhi" />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="procurementTimeline">Expected Procurement Timeline</label>
          <select id="procurementTimeline" name="procurementTimeline" value={formData.procurementTimeline} onChange={handleChange}>
            <option value="Immediate (1-3 Days)">Immediate (1-3 Days)</option>
            <option value="1-2 Weeks">1-2 Weeks</option>
            <option value="Within 1 Month">Within 1 Month</option>
            <option value="1-3 Months">1-3 Months (Hospital Expansion)</option>
            <option value="Tender / Budget Planning">Tender / Budget Planning</option>
          </select>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="quantity">Quantity Required</label>
          <input type="number" id="quantity" name="quantity" min="1" value={formData.quantity} onChange={handleChange} />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="budget">Approximate Budget (Optional)</label>
          <input type="text" id="budget" name="budget" value={formData.budget} onChange={handleChange} placeholder="e.g. ₹5,00,000" />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="inquiryType">Inquiry Type *</label>
        <select id="inquiryType" name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
          <option value="QUOTE">Request Official Quotation (RFQ)</option>
          <option value="BULK_QUOTE">Request Consolidated Bulk Quotation</option>
          <option value="DEMO">Schedule Clinical Equipment Demo</option>
          <option value="AMC">AMC / Annual Maintenance Service</option>
          <option value="GENERAL">General Medical Consultation</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">Detailed Requirements / Specifications *</label>
        <textarea id="message" name="message" rows={5} required value={formData.message} onChange={handleChange}></textarea>
      </div>

      <button type="submit" className="btn-primary" disabled={status === 'loading'} style={{ width: '100%', padding: '14px', fontSize: '1rem', fontWeight: 700 }}>
        {status === 'loading' ? 'Submitting Quotation Request...' : 'SUBMIT REQUEST FOR QUOTATION (RFQ)'}
      </button>

      <p className={styles.privacyNote}>
        <ShieldCheck size={14} /> Your contact information is kept strictly confidential & shared only with verified Meditech HUB distributor representatives.
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className="container">
          <h1 className={styles.title}>B2B Medical Procurement Support & Quotations</h1>
          <p className={styles.subtitle}>
            Submit your equipment RFQ to receive competitive distributor price quotes, technical brochures, GST invoices, and delivery estimates.
          </p>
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
            <h3>Direct Procurement Lines</h3>
            <p><strong>Sales & Quotations:</strong> +91 98765 43210</p>
            <p><strong>Technical & AMC Support:</strong> +91 98765 43211</p>
            <p><strong>Email:</strong> rfq@meditechhub.in</p>
          </div>
          
          <div className={styles.infoCard}>
            <h3>Procurement Assistance Hours</h3>
            <p>Monday - Saturday: 9:00 AM - 7:00 PM IST</p>
            <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--primary)' }}>
              ✓ Emergency ICU & OT replacement orders dispatched within 24 hours.
            </p>
          </div>
        </div>

        <div className={styles.formContainer}>
          <h2>Request Official Price Quotation</h2>
          <p className={styles.formSubtitle}>Fill in your hospital details below to receive direct B2B quote documentation.</p>
          <Suspense fallback={<div>Loading RFQ Form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
