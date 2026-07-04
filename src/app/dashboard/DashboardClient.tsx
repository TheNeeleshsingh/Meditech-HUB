'use client';

import { useEffect, useState } from 'react';
import { Package, Mail, Clock, CheckCircle, FileText, ArrowRight } from 'lucide-react';
import styles from './page.module.css';

export default function DashboardClient({ userName, hospital }: { userName: string, hospital: string }) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className={styles.loading}>Loading your portal...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.welcomeBanner}>
        <div>
          <h1 className={styles.welcomeTitle}>Welcome back, {userName}</h1>
          <p className={styles.welcomeSubtitle}>{hospital ? `Managing procurement for ${hospital}` : 'Manage your medical equipment inquiries and saved products.'}</p>
        </div>
        <div className={styles.bannerDecor}></div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.iconWrapper} style={{ background: 'rgba(0, 180, 216, 0.1)', color: '#00B4D8' }}><Mail size={24} /></div>
          <div>
            <h3>Total Inquiries</h3>
            <p>{data?.stats?.totalInquiries || 0}</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.iconWrapper} style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}><Clock size={24} /></div>
          <div>
            <h3>Pending Quotes</h3>
            <p>{data?.stats?.pendingQuotes || 0}</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.iconWrapper} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}><CheckCircle size={24} /></div>
          <div>
            <h3>Demos Scheduled</h3>
            <p>{data?.stats?.demosScheduled || 0}</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.iconWrapper} style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899' }}><Package size={24} /></div>
          <div>
            <h3>Saved Products</h3>
            <p>{data?.stats?.savedCount || 0}</p>
          </div>
        </div>
      </div>

      <div className={styles.sectionsGrid}>
        <div className={styles.recentSection}>
          <div className={styles.sectionHeader}>
            <h2>Recent Inquiries</h2>
            <button className={styles.viewAllBtn}>View All <ArrowRight size={14} /></button>
          </div>
          <div className={styles.listContainer}>
            {data?.inquiries?.length === 0 ? (
              <p className={styles.emptyText}>You haven't submitted any inquiries yet.</p>
            ) : (
              data?.inquiries?.slice(0, 4).map((inq: any) => (
                <div key={inq.id} className={styles.listItem}>
                  <div className={styles.itemInfo}>
                    <div className={styles.itemIcon}><FileText size={18} /></div>
                    <div>
                      <h4>{inq.inquiryType} Request</h4>
                      <span>{new Date(inq.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <span className={`${styles.statusBadge} ${styles[inq.status.toLowerCase()] || ''}`}>
                    {inq.status.replace('_', ' ')}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className={styles.savedSection}>
          <div className={styles.sectionHeader}>
            <h2>Saved Equipment</h2>
            <button className={styles.viewAllBtn}>View Catalog <ArrowRight size={14} /></button>
          </div>
          <div className={styles.listContainer}>
            {data?.savedProducts?.length === 0 ? (
              <p className={styles.emptyText}>You haven't saved any equipment yet. Browse the catalog to bookmark items.</p>
            ) : (
              data?.savedProducts?.slice(0, 3).map((prod: any) => (
                <div key={prod.id} className={styles.productItem}>
                  <img src={prod.imageUrl} alt={prod.name} className={styles.prodImg} />
                  <div className={styles.prodDetails}>
                    <h4>{prod.name}</h4>
                    <span>{prod.category}</span>
                  </div>
                  <button className={styles.actionBtn}>View Details</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
