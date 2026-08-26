'use client';

import React, { useState } from 'react';
import { ChevronRight, Filter, PanelLeftClose, PanelLeftOpen, CheckCircle, ShieldCheck, Award } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';

interface CatalogLayoutClientProps {
  categories: string[];
  currentCategory?: string;
  currentSubcategory?: string;
  brandQuery?: string;
  brandsList: string[];
  sortOption: string;
  searchQuery?: string;
  children: React.ReactNode;
}

export default function CatalogLayoutClient({
  categories,
  currentCategory,
  currentSubcategory,
  brandQuery,
  brandsList,
  sortOption,
  searchQuery,
  children
}: CatalogLayoutClientProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const buildUrl = (cat?: string, subcat?: string, brand?: string, sort?: string) => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (cat) params.set('category', cat);
    if (subcat) params.set('subcategory', subcat);
    if (brand) params.set('brand', brand);
    if (sort) params.set('sort', sort);
    return `/products?${params.toString()}`;
  };

  return (
    <div className={`${styles.mainLayout} ${isCollapsed ? styles.layoutCollapsed : ''}`}>
      {/* Desktop Sidebar */}
      <aside className={`${styles.sidebar} ${isCollapsed ? styles.sidebarCollapsed : ''}`}>
        {!isCollapsed ? (
          <>
            {/* Collapse Toggle Button Header */}
            <div className={styles.collapseHeader}>
              <span className={styles.sidebarHeaderLabel}>
                <Filter size={16} /> Product Categories
              </span>
              <button
                onClick={() => setIsCollapsed(true)}
                className={styles.toggleCollapseBtn}
                title="Minimize sidebar to view more equipment"
              >
                <PanelLeftClose size={18} />
                <span>Minimize</span>
              </button>
            </div>

            {/* Categories Box */}
            <div className={styles.sidebarBox}>
              <ul className={styles.categoryList}>
                <li>
                  <Link
                    href={buildUrl(undefined, undefined, brandQuery, sortOption)}
                    className={`${styles.catLink} ${!currentCategory ? styles.activeCat : ''}`}
                  >
                    <span>All Catalog Equipment</span>
                    <ChevronRight size={14} />
                  </Link>
                </li>
                {categories.map((cat) => {
                  const isActive = currentCategory?.toLowerCase() === cat.toLowerCase();
                  return (
                    <li key={cat}>
                      <Link
                        href={buildUrl(cat, undefined, brandQuery, sortOption)}
                        className={`${styles.catLink} ${isActive ? styles.activeCat : ''}`}
                      >
                        <span>{cat}</span>
                        <ChevronRight size={14} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Brand Filter Box */}
            {brandsList.length > 0 && (
              <div className={styles.sidebarBox} style={{ marginTop: '20px' }}>
                <h3 className={styles.sidebarTitle}>Brand / Manufacturer</h3>
                <ul className={styles.brandList}>
                  <li>
                    <Link
                      href={buildUrl(currentCategory, currentSubcategory, undefined, sortOption)}
                      className={`${styles.brandLink} ${!brandQuery ? styles.activeBrand : ''}`}
                    >
                      All Brands
                    </Link>
                  </li>
                  {brandsList.slice(0, 10).map((brandName) => (
                    <li key={brandName}>
                      <Link
                        href={buildUrl(currentCategory, currentSubcategory, brandName, sortOption)}
                        className={`${styles.brandLink} ${brandQuery === brandName ? styles.activeBrand : ''}`}
                      >
                        {brandName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Trust Banner */}
            <div className={styles.sidebarTrustCard}>
              <h4>Why Buy via Meditech HUB?</h4>
              <ul>
                <li><CheckCircle size={14} /> Direct OEM Quotations</li>
                <li><ShieldCheck size={14} /> Verified Distributor Network</li>
                <li><Award size={14} /> Indian Market Support & AMC</li>
              </ul>
            </div>
          </>
        ) : (
          /* Minimized Sidebar View */
          <div className={styles.minimizedSidebarBox}>
            <button
              onClick={() => setIsCollapsed(false)}
              className={styles.expandSidebarBtn}
              title="Expand categories sidebar"
            >
              <PanelLeftOpen size={20} />
              <span>Expand Filters</span>
            </button>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <main className={styles.catalogContent}>
        {/* Minimized Quick Expand Bar if sidebar is collapsed */}
        {isCollapsed && (
          <div className={styles.collapsedNoticeBar}>
            <button onClick={() => setIsCollapsed(false)} className={styles.quickExpandBtn}>
              <Filter size={15} /> Show Product Categories ({categories.length})
            </button>
            <span className={styles.collapsedNoticeText}>
              Sidebar minimized — full width view active for equipment cards.
            </span>
          </div>
        )}

        {children}
      </main>
    </div>
  );
}
