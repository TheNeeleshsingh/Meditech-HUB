'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, Check, FileText, Calendar, Download } from 'lucide-react';
import { useQuote } from '@/app/context/QuoteContext';
import ClientCompareButton from './ClientCompareButton';
import styles from './page.module.css';

interface DetailCardActionsProps {
  product: {
    id: string;
    name: string;
    category: string;
    brand?: string;
    imageUrl: string;
    priceDisplay?: string;
    moq?: string;
    brochureUrl?: string;
  };
}

export default function DetailCardActions({ product }: DetailCardActionsProps) {
  const { addToQuote, isInQuote } = useQuote();

  const inQuote = isInQuote(product.id);

  return (
    <div className={styles.actions}>
      <Link
        href={`/contact?productId=${product.id}&productName=${encodeURIComponent(product.name)}&type=QUOTE`}
        className="btn-primary"
        style={{ fontSize: '1rem', fontWeight: 700, padding: '14px 28px', textAlign: 'center' }}
      >
        GET BEST QUOTE
      </Link>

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
        className={`${styles.addQuoteDetailBtn} ${inQuote ? styles.inQuoteDetail : ''}`}
      >
        {inQuote ? <Check size={18} /> : <ShoppingBag size={18} />}
        <span>{inQuote ? 'Added to Quote Cart' : 'Add to Quote Cart'}</span>
      </button>

      <Link
        href={`/contact?productId=${product.id}&productName=${encodeURIComponent(product.name)}&type=DEMO`}
        className="btn-secondary"
        style={{ textAlign: 'center' }}
      >
        <Calendar size={16} /> Schedule Demo
      </Link>

      {product.brochureUrl && product.brochureUrl !== '#' && (
        <a
          href={product.brochureUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ textAlign: 'center' }}
        >
          <Download size={16} /> Download Brochure (PDF)
        </a>
      )}

      <ClientCompareButton
        product={{
          id: product.id,
          name: product.name,
          imageUrl: product.imageUrl,
          category: product.category,
        }}
      />
    </div>
  );
}
