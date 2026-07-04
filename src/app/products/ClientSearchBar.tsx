'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import styles from './page.module.css';

export default function ClientSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get('category');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [availability, setAvailability] = useState(searchParams.get('availability') || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (currentCategory) params.set('category', currentCategory);
    if (search) params.set('q', search);
    if (brand) params.set('brand', brand);
    if (availability) params.set('availability', availability);

    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className={styles.commandCenterWrapper}>
      <form onSubmit={handleSearch} className={`${styles.searchCommandCenter} glass-panel`}>
        <div className={styles.searchInputGroup}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.searchIcon}>
            <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Search enterprise medical equipment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.commandInput}
          />
        </div>

        <div className={styles.searchFilters}>
          <select value={brand} onChange={(e) => setBrand(e.target.value)} className={styles.commandSelect}>
            <option value="">All Brands</option>
            <option value="Siemens">Siemens Healthineers</option>
            <option value="GE">GE Healthcare</option>
            <option value="Philips">Philips Medical</option>
            <option value="Medtronic">Medtronic</option>
            <option value="Olympus">Olympus</option>
            <option value="Mindray">Mindray</option>
          </select>

          <select value={availability} onChange={(e) => setAvailability(e.target.value)} className={styles.commandSelect}>
            <option value="">All Stock Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Pre-order">Pre-order / Lead Time</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

          <button type="submit" className="btn-primary">Search</button>
        </div>
      </form>
    </div>
  );
}
