'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Check } from 'lucide-react';
import { useQuote } from '@/app/context/QuoteContext';
import ClientCompareButton from './[id]/ClientCompareButton';
import styles from './page.module.css';

interface ProductCardActionsProps {
  product: {
    id: string;
    name: string;
    category: string;
    brand?: string;
    imageUrl: string;
    priceDisplay?: string;
    moq?: string;
  };
}

export default function ProductCardActions({ product }: ProductCardActionsProps) {
  const { addToQuote, isInQuote } = useQuote();

  const inQuote = isInQuote(product.id);

  return (
    <div className={styles.cardActionsGroup}>
      <Link
        href={`/contact?productId=${product.id}&productName=${encodeURIComponent(product.name)}&type=QUOTE`}
        className={`btn-primary ${styles.getQuoteMainBtn}`}
      >
        Get Best Quote
      </Link>

      <div className={styles.secondaryActions}>
        <button
          onClick={() =>
            addToQuote({
              id: product.id,
              name: product.name,
              category: product.category,
              brand: product.brand,
              imageUrl: product.imageUrl,
              priceDisplay: product.priceDisplay,
              moq: product.moq,
            })
          }
          className={`${styles.addQuoteBtn} ${inQuote ? styles.inQuote : ''}`}
          title={inQuote ? 'Added to Quote Cart' : 'Add to Quote Cart'}
        >
          {inQuote ? <Check size={15} /> : <ShoppingBag size={15} />}
          <span>{inQuote ? 'In Quote' : 'Add to Quote'}</span>
        </button>

        <ClientCompareButton
          product={{
            id: product.id,
            name: product.name,
            imageUrl: product.imageUrl,
            category: product.category,
          }}
        />
      </div>
    </div>
  );
}
