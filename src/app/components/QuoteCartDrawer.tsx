'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, X, Trash2, Plus, Minus, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { useQuote } from '@/app/context/QuoteContext';
import styles from './QuoteCartDrawer.module.css';

export default function QuoteCartDrawer() {
  const { quoteItems, removeFromQuote, updateQuantity, clearQuote, isDrawerOpen, setIsDrawerOpen } = useQuote();

  if (!isDrawerOpen) return null;

  const totalQuantity = quoteItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className={styles.overlay} onClick={() => setIsDrawerOpen(false)}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <ShoppingBag size={22} className={styles.bagIcon} />
            <div>
              <h3>B2B Quote Cart</h3>
              <span className={styles.itemCount}>{totalQuantity} Equipment Selected</span>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={() => setIsDrawerOpen(false)} aria-label="Close quote cart">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className={styles.body}>
          {quoteItems.length === 0 ? (
            <div className={styles.emptyState}>
              <FileText size={48} className={styles.emptyIcon} />
              <h4>Your Quote Cart is Empty</h4>
              <p>Add medical equipment to your quote cart to request a consolidated bulk quotation.</p>
              <button onClick={() => setIsDrawerOpen(false)} className="btn-primary" style={{ marginTop: '16px' }}>
                Browse Medical Catalog
              </button>
            </div>
          ) : (
            <div className={styles.itemList}>
              <div className={styles.trustBanner}>
                <ShieldCheck size={16} /> Submit 1 consolidated RFQ for best distributor pricing.
              </div>

              {quoteItems.map((item) => (
                <div key={item.id} className={styles.itemCard}>
                  <img src={item.imageUrl} alt={item.name} className={styles.itemImg} />
                  <div className={styles.itemInfo}>
                    <span className={styles.categoryBadge}>{item.category}</span>
                    <h4 className={styles.itemName}>{item.name}</h4>
                    {item.brand && <span className={styles.brandName}>{item.brand}</span>}
                    <div className={styles.priceTag}>{item.priceDisplay || 'Price on Request'}</div>

                    {/* Quantity controls */}
                    <div className={styles.qtyControls}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className={styles.qtyVal}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <button
                    className={styles.removeBtn}
                    onClick={() => removeFromQuote(item.id)}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {quoteItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.footerSummary}>
              <span>{quoteItems.length} Products ({totalQuantity} Units total)</span>
              <button onClick={clearQuote} className={styles.clearBtn}>Clear All</button>
            </div>

            <Link
              href="/contact?type=BULK_QUOTE"
              className={`btn-primary ${styles.submitBtn}`}
              onClick={() => setIsDrawerOpen(false)}
            >
              Request Bulk Quotation <ArrowRight size={18} />
            </Link>

            <p className={styles.disclaimer}>
              ✓ Meditech HUB verified suppliers will provide formal PDF quotations with tax invoice & delivery timeline.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
