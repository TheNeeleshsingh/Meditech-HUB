import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from 'next/link';
import { LayoutDashboard, Bookmark, History, FileText, Settings, LogOut, HeartPulse } from 'lucide-react';
import styles from '../admin/layout.module.css'; // Reusing the premium admin layout styles

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  const navItems = [
    { name: 'Overview', href: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Saved Equipment', href: '/dashboard/saved', icon: <Bookmark size={20} /> },
    { name: 'My Inquiries', href: '/dashboard/inquiries', icon: <History size={20} /> },
    { name: 'Brochures', href: '/dashboard/downloads', icon: <FileText size={20} /> },
    { name: 'Profile', href: '/dashboard/profile', icon: <Settings size={20} /> },
  ];

  return (
    <div className={styles.adminLayout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <HeartPulse size={28} className={styles.brandIcon} />
          <div className={styles.brandText}>
            <h2>Meditech</h2>
            <span>Client Portal</span>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className={styles.navLink}>
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.avatar}>{session.user.name?.charAt(0).toUpperCase()}</div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>{session.user.name}</span>
              <span className={styles.userRole}>{(session.user as any).hospital || 'Medical Client'}</span>
            </div>
          </div>
          <Link href="/api/auth/signout" className={styles.logoutBtn}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </Link>
          <Link href="/" className={styles.backBtn}>
            ← Back to Catalog
          </Link>
        </div>
      </aside>
      
      <main className={styles.mainContent}>
        <header className={styles.topHeader}>
          <div className={styles.searchBar}>
            <input type="text" placeholder="Search your portal..." />
          </div>
        </header>
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}
