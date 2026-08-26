'use client';

import { useCompare } from '@/app/context/CompareContext';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './page.module.css';
import { formatPriceRange } from '@/lib/formatters';
import ProductImage from '../products/ProductImage';

type ProductFull = {
  id: string;
  name: string;
  brand: string;
  modelNumber?: string;
  category: string;
  subcategory?: string;
  imageUrl: string;
  availability: string;
  features: string;
  specifications: string;
  minPrice?: number;
  maxPrice?: number;
  priceDisplay?: string;
  moq?: string;
  leadTime?: string;
  warranty?: string;
  supplierName?: string;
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
        const res = await fetch(`/api/products?ids=${compareList.map(p => p.id).join(',')}`);
        if (res.ok) {
          const data = await res.json();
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
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading equipment comparison...</div>;
  }

  if (products.length === 0) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center', minHeight: '60vh' }}>
        <h1 style={{ marginBottom: '20px' }}>Compare Medical Equipment</h1>
        <p style={{ marginBottom: '30px', color: 'var(--text-muted)' }}>You have no products selected for comparison.</p>
        <Link href="/products" className="btn-primary">Browse Medical Catalog</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 0', minHeight: '80vh' }}>
      <h1 className={styles.title}>Side-by-Side Equipment Comparison</h1>
      <p className={styles.subtitle}>Detailed specification analysis to assist hospital procurement decision-making.</p>

      <div className={styles.compareGrid} style={{ gridTemplateColumns: `200px repeat(${products.length}, 1fr)` }}>
        {/* Header Row */}
        <div className={styles.rowHeader}>Product</div>
        {products.map(p => (
          <div key={p.id} className={styles.cellHeader}>
            <button onClick={() => removeFromCompare(p.id)} className={styles.removeBtn} title="Remove from compare">×</button>
            <div style={{ width: '100%', height: '140px', position: 'relative', marginBottom: '10px' }}>
              <ProductImage src={p.imageUrl} alt={p.name} category={p.category} fill style={{ objectFit: 'contain' }} />
            </div>
            <Link href={`/products/${p.id}`} className={styles.productName}>{p.name}</Link>
          </div>
        ))}

        {/* Approx Market Price Row */}
        <div className={styles.rowHeader}>Approx. Price</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell} style={{ fontWeight: 800, color: 'var(--secondary, #0d9488)', fontSize: '1.1rem' }}>
            {formatPriceRange(p.minPrice, p.maxPrice, p.priceDisplay)}
          </div>
        ))}

        {/* Brand Row */}
        <div className={styles.rowHeader}>Brand & Model</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell}>
            <strong>{p.brand}</strong>
            {p.modelNumber && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Model: {p.modelNumber}</div>}
          </div>
        ))}

        {/* Category Row */}
        <div className={styles.rowHeader}>Category</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell}>
            {p.category}
            {p.subcategory && <div style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>({p.subcategory})</div>}
          </div>
        ))}

        {/* MOQ & Lead Time */}
        <div className={styles.rowHeader}>MOQ & Delivery</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell}>
            <div><strong>MOQ:</strong> {p.moq || '1 Unit'}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Lead: {p.leadTime || '5–10 Days'}</div>
          </div>
        ))}

        {/* Warranty Row */}
        <div className={styles.rowHeader}>Warranty</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell}>
            {p.warranty || '1 Year OEM Warranty'}
          </div>
        ))}

        {/* Availability Row */}
        <div className={styles.rowHeader}>Availability</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell}>
            <span className={`${styles.statusBadge} ${p.availability === 'In Stock' || p.availability === 'IN_STOCK' ? styles.stockIn : p.availability === 'Out of Stock' ? styles.stockOut : styles.stockPre}`}>
              {(p.availability || 'IN_STOCK').replace('_', ' ')}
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

        {/* Action Row */}
        <div className={styles.rowHeader}>Action</div>
        {products.map(p => (
          <div key={p.id} className={styles.cell} style={{ textAlign: 'center' }}>
            <Link
              href={`/contact?productId=${p.id}&productName=${encodeURIComponent(p.name)}&type=QUOTE`}
              className="btn-primary"
              style={{ padding: '8px 14px', fontSize: '0.85rem' }}
            >
              Get Best Quote
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
