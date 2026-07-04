'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Mailbox, LogOut, Settings, Hospital } from 'lucide-react';
import styles from './layout.module.css';

export default function AdminLayoutClient({ children, userName }: { children: React.ReactNode, userName: string }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'Inquiries', href: '/admin/inquiries', icon: <Mailbox size={20} /> },
    { name: 'Inventory', href: '/admin/products', icon: <Package size={20} /> },
    { name: 'Settings', href: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <Hospital size={28} className={styles.brandIcon} />
          <div className={styles.brandText}>
            <h2>Meditech</h2>
            <span>Enterprise Admin</span>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/admin');
            return (
              <Link 
                key={item.name} 
                href={item.href} 
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>{userName.charAt(0).toUpperCase()}</div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>{userName}</span>
              <span className={styles.userRole}>Administrator</span>
            </div>
          </div>
          <Link href="/api/auth/signout" className={styles.logoutBtn}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </Link>
          <Link href="/" className={styles.backBtn}>
            ← Back to Site
          </Link>
        </div>
      </aside>
      
      <main className={styles.mainContent}>
        <header className={styles.topHeader}>
          <div className={styles.searchBar}>
            <input type="text" placeholder="Search across dashboard..." />
          </div>
          <div className={styles.headerActions}>
            <button className={styles.iconBtn} aria-label="Notifications">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
            </button>
          </div>
        </header>
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}
