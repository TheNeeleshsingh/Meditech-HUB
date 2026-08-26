'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';
import { useCompare } from '@/app/context/CompareContext';
import { useQuote } from '@/app/context/QuoteContext';
import { useSession, signOut } from 'next-auth/react';
import { FileText, ShoppingBag } from 'lucide-react';

const LogoSVG = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.logoIcon}>
    <path d="M12 2V6M12 18V22M6 12H2M22 12H18M19.0711 4.92893L16.2426 7.75736M7.75736 16.2426L4.92893 19.0711M19.0711 19.0711L16.2426 16.2426M7.75736 7.75736L4.92893 4.92893" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default function Navbar() {
  const { compareList } = useCompare();
  const { quoteItems, setIsDrawerOpen } = useQuote();
  const { data: session } = useSession();

  const totalQuoteItems = quoteItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo}>
          <LogoSVG />
          <span>Meditech <span style={{ color: 'var(--secondary)' }}>HUB</span></span>
        </Link>
        
        <nav className={styles.navLinks}>
          <Link href="/">Overview</Link>
          <Link href="/products">Equipment</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Support</Link>
          
          <Link href="/compare" className={styles.compareLink}>
            Compare {compareList.length > 0 && <span className={styles.badge}>{compareList.length}</span>}
          </Link>
        </nav>

        <div className={styles.navActions}>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className={styles.quoteCartBtn}
            title="Open Quote Cart"
          >
            <ShoppingBag size={18} />
            <span>Quote Cart</span>
            {totalQuoteItems > 0 && <span className={styles.cartBadge}>{totalQuoteItems}</span>}
          </button>

          <ThemeToggle />
          <Link href="/contact?type=QUOTE" className={`btn-primary ${styles.getQuoteBtn}`}>Get Best Quote</Link>

          {session ? (
            <div className={styles.adminMenu}>
              <Link href={session.user.role === 'ADMIN' ? '/admin' : '/dashboard'} className={styles.adminLink}>
                {session.user.role === 'ADMIN' ? 'Admin Portal' : 'Client Portal'}
              </Link>
              <button onClick={() => signOut({ callbackUrl: '/' })} className={styles.signOutBtn}>Sign Out</button>
            </div>
          ) : (
            <Link href="/login" className={styles.adminLink} style={{ marginLeft: '12px' }}>Sign In</Link>
          )}
        </div>
      </div>
    </header>
  );
}
