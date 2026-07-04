'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, HeartPulse, AlertCircle, ShieldCheck, Award, ArrowRight, Eye, EyeOff } from 'lucide-react';
import styles from './page.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await signIn('credentials', {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      const sessionRes = await fetch('/api/auth/session');
      const session = await sessionRes.json();
      
      if (session?.user?.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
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
            <h1>Enterprise Medical Equipment Procurement</h1>
            <p>Access the world's leading healthcare technology platform. Manage inquiries, track quotations, and discover premium medical devices.</p>
          </div>

          <div className={styles.trustIndicators}>
            <div className={styles.trustBadge}>
              <ShieldCheck size={24} />
              <div>
                <h4>ISO Certified</h4>
                <span>Global Standards</span>
              </div>
            </div>
            <div className={styles.trustBadge}>
              <Award size={24} />
              <div>
                <h4>500+ Hospitals</h4>
                <span>Trusted Partners</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className={styles.authFormArea}>
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <h2>Welcome Back</h2>
            <p>Sign in to your enterprise procurement portal.</p>
          </div>

          {error && (
            <div className={styles.errorAlert}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.authForm}>
            <div className={styles.inputGroup}>
              <label>Enterprise Email</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} className={styles.inputIcon} />
                <input 
                  type="email" 
                  placeholder="doctor@hospital.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <div className={styles.passwordHeader}>
                <label>Password</label>
                <Link href="/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
              </div>
              <div className={styles.inputWrapper}>
                <Lock size={18} className={styles.inputIcon} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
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

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Authenticating...' : 'Access Enterprise Portal'}
              {!loading && <ArrowRight size={18} className={styles.btnIcon} />}
            </button>
          </form>

          <div className={styles.formFooter}>
            <p>New to Meditech HUB? <Link href="/register">Request Access</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
