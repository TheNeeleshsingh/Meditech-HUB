'use client';

import React, { useState } from 'react';
import { Filter, X, Check } from 'lucide-react';
import styles from './FilterDrawerMobile.module.css';

interface FilterDrawerProps {
  categories: string[];
  currentCategory?: string;
  currentBrand?: string;
  brands: string[];
  currentSort?: string;
  searchQuery?: string;
}

export default function FilterDrawerMobile({
  categories,
  currentCategory,
  currentBrand,
  brands,
  currentSort,
  searchQuery
}: FilterDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const buildUrl = (cat?: string, brand?: string, sort?: string) => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (cat) params.set('category', cat);
    if (brand) params.set('brand', brand);
    if (sort) params.set('sort', sort);
    return `/products?${params.toString()}`;
  };

  return (
    <>
      <button className={styles.triggerBtn} onClick={() => setIsOpen(true)}>
        <Filter size={18} />
        <span>Filter & Sort Equipment</span>
      </button>

      {isOpen && (
        <div className={styles.overlay} onClick={() => setIsOpen(false)}>
          <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.header}>
              <h3>Catalog Filters</h3>
              <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className={styles.body}>
              <div className={styles.section}>
                <h4>Category</h4>
                <a
                  href={buildUrl(undefined, currentBrand, currentSort)}
                  className={`${styles.filterOption} ${!currentCategory ? styles.active : ''}`}
                >
                  All Categories {!currentCategory && <Check size={16} />}
                </a>
                {categories.map((cat) => (
                  <a
                    key={cat}
                    href={buildUrl(cat, currentBrand, currentSort)}
                    className={`${styles.filterOption} ${currentCategory === cat ? styles.active : ''}`}
                  >
                    {cat} {currentCategory === cat && <Check size={16} />}
                  </a>
                ))}
              </div>

              {brands.length > 0 && (
                <div className={styles.section}>
                  <h4>Brand / Manufacturer</h4>
                  <a
                    href={buildUrl(currentCategory, undefined, currentSort)}
                    className={`${styles.filterOption} ${!currentBrand ? styles.active : ''}`}
                  >
                    All Brands {!currentBrand && <Check size={16} />}
                  </a>
                  {brands.map((b) => (
                    <a
                      key={b}
                      href={buildUrl(currentCategory, b, currentSort)}
                      className={`${styles.filterOption} ${currentBrand === b ? styles.active : ''}`}
                    >
                      {b} {currentBrand === b && <Check size={16} />}
                    </a>
                  ))}
                </div>
              )}

              <div className={styles.section}>
                <h4>Sort By</h4>
                {[
                  { label: 'Relevance', value: 'relevance' },
                  { label: 'Price: Low to High', value: 'price_asc' },
                  { label: 'Price: High to Low', value: 'price_desc' },
                  { label: 'Newest Arrivals', value: 'newest' },
                ].map((s) => (
                  <a
                    key={s.value}
                    href={buildUrl(currentCategory, currentBrand, s.value)}
                    className={`${styles.filterOption} ${currentSort === s.value ? styles.active : ''}`}
                  >
                    {s.label} {currentSort === s.value && <Check size={16} />}
                  </a>
                ))}
              </div>
            </div>

            <div className={styles.footer}>
              <button onClick={() => setIsOpen(false)} className="btn-primary" style={{ width: '100%' }}>
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
