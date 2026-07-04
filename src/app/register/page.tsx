'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, User, Building, Phone, AlertCircle, CheckCircle, HeartPulse, ShieldCheck, Award, ArrowRight, Eye, EyeOff } from 'lucide-react';
import styles from '../login/page.module.css';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    hospital: '',
    phone: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || 'Registration failed');
      setLoading(false);
    } else {
      setSuccess(true);
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    }
  };

  return (
    <div className={styles.authContainer}>
      {/* Left Side - Showcase */}
      <div className={styles.authShowcase}>
        <div className={styles.showcaseOverlay}></div>
        <div className={styles.showcaseContent}>
          <div className={styles.brand}>
            <HeartPulse size={40} className={styles.brandIcon} />
            <h2>Meditech <span className={styles.brandHighlight}>HUB</span></h2>
          </div>
          
          <div className={styles.showcaseText}>
            <h1>Join the Premier Healthcare Network</h1>
            <p>Empowering hospitals and clinics with state-of-the-art medical equipment, streamlined procurement, and 24/7 enterprise support.</p>
          </div>

          <div className={styles.trustIndicators}>
            <div className={styles.trustBadge}>
              <ShieldCheck size={24} />
              <div>
                <h4>Secure Portal</h4>
                <span>End-to-End Encryption</span>
              </div>
            </div>
            <div className={styles.trustBadge}>
              <Award size={24} />
              <div>
                <h4>FDA Approved</h4>
                <span>Certified Equipment</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className={styles.authFormArea}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h2>Request Access</h2>
            <p>Create your enterprise procurement account.</p>
          </div>

          {error && (
            <div className={styles.errorAlert}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className={styles.errorAlert} style={{ background: '#d1fae5', color: '#059669', borderColor: '#a7f3d0' }}>
              <CheckCircle size={18} />
              <span>Request approved! Redirecting to secure login...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.authForm}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div className={styles.inputGroup} style={{ flex: 1 }}>
                <label>Contact Person</label>
                <div className={styles.inputWrapper}>
                  <User size={18} className={styles.inputIcon} />
                  <input 
                    type="text" 
                    placeholder="Dr. Sarah Jenkins" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className={styles.inputGroup} style={{ flex: 1 }}>
                <label>Phone Number</label>
                <div className={styles.inputWrapper}>
                  <Phone size={18} className={styles.inputIcon} />
                  <input 
                    type="tel" 
                    placeholder="+1 (555) 000-0000" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                  />
                </div>
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Hospital / Clinic Name</label>
              <div className={styles.inputWrapper}>
                <Building size={18} className={styles.inputIcon} />
                <input 
                  type="text" 
                  placeholder="Metropolitan General Hospital" 
                  value={formData.hospital}
                  onChange={(e) => setFormData({...formData, hospital: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Enterprise Email</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} className={styles.inputIcon} />
                <input 
                  type="email" 
                  placeholder="procurement@hospital.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>Secure Password</label>
              <div className={styles.inputWrapper}>
                <Lock size={18} className={styles.inputIcon} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                  minLength={6}
                />
                <button 
                  type="button" 
                  className={styles.eyeBtn} 
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading || success}>
              {loading ? 'Processing Request...' : 'Create Enterprise Account'}
              {!loading && !success && <ArrowRight size={18} className={styles.btnIcon} />}
            </button>
          </form>

          <div className={styles.formFooter}>
            <p>Already have portal access? <Link href="/login">Sign In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
