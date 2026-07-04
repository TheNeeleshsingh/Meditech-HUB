'use client';

import { useCompare } from '@/app/context/CompareContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

type ProductFull = {
  id: string;
  name: string;
  brand: string;
  category: string;
  imageUrl: string;
  availability: string;
  features: string;
  specifications: string;
};

export default function ComparePage() {
  const { compareList, removeFromCompare } = useCompare();
  const [products, setProducts] = useState<ProductFull[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      if (compareList.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      
      try {
        // Fetch all selected products
        const res = await fetch(`/api/products?ids=${compareList.map(p => p.id).join(',')}`);
        if (res.ok) {
          const data = await res.json();
          // Keep the order of the compare list
          const ordered = compareList.map(cl => data.find((d: ProductFull) => d.id === cl.id)).filter(Boolean);
          setProducts(ordered);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    fetchProducts();
  }, [compareList]);

  if (loading) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading comparison...</div>;
  }

  if (products.length === 0) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={{ marginBottom: '20px' }}>Compare Products</h1>
        <p style={{ marginBottom: '30px', color: 'var(--text-muted)' }}>You have no products selected for comparison.</p>
        <Link href="/products" className="btn-primary">Browse Catalog</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 0', minHeight: '80vh' }}>
      <h1 className={styles.title}>Compare Equipment</h1>
      <p className={styles.subtitle}>Side-by-side analysis of your selected machines.</p>

      <div className={styles.compareGrid} style={{ gridTemplateColumns: `200px repeat(${products.length}, 1fr)` }}>
        {/* Header Row */}
        <div className={styles.rowHeader}>Product</div>
        {products.map(p => (
          <div key={p.id} className={styles.cellHeader}>
            <button onClick={() => removeFromCompare(p.id)} className={styles.removeBtn}>×</button>
            <img src={p.imageUrl} alt={p.name} className={styles.productImg} />
            <Link href={`/products/${p.id}`} className={styles.productName}>{p.name}</Link>
          </div>
        ))}

        {/* Brand Row */}
        <div className={styles.rowHeader}>Brand</div>
        {products.map(p => <div key={p.id} className={styles.cell}>{p.brand}</div>)}

        {/* Category Row */}
        <div className={styles.rowHeader}>Category</div>
        {products.map(p => <div key={p.id} className={styles.cell}>{p.category}</div>)}

        {/* Availability Row */}
        <div className={styles.rowHeader}>Availability</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell}>
            <span className={`${styles.statusBadge} ${p.availability === 'In Stock' ? styles.stockIn : p.availability === 'Out of Stock' ? styles.stockOut : styles.stockPre}`}>
              {p.availability || 'In Stock'}
            </span>
          </div>
        ))}

        {/* Features Row */}
        <div className={styles.rowHeader}>Key Features</div>
        {products.map(p => {
          const feats = JSON.parse(p.features || '[]');
          return (
            <div key={p.id} className={styles.cell}>
              <ul className={styles.featureList}>
                {feats.map((f: string, i: number) => <li key={i}>• {f}</li>)}
              </ul>
            </div>
          );
        })}

        {/* Specifications Row */}
        <div className={styles.rowHeader}>Specifications</div>
        {products.map(p => {
          const specs = JSON.parse(p.specifications || '[]');
          return (
            <div key={p.id} className={styles.cell}>
              {specs.map((s: any, i: number) => (
                <div key={i} className={styles.specItem}>
                  <strong>{s.label}:</strong> {s.value}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
