'use client';

import { useCompare } from '@/app/context/CompareContext';
import { useMemo } from 'react';

export default function ClientCompareButton({ product }: { product: { id: string, name: string, imageUrl: string, category: string } }) {
  const { compareList, addToCompare, removeFromCompare } = useCompare();

  const isCompared = useMemo(() => compareList.some(p => p.id === product.id), [compareList, product.id]);

  if (isCompared) {
    return (
      <button onClick={() => removeFromCompare(product.id)} className="btn-secondary" style={{ width: '100%' }}>
        Remove from Compare
      </button>
    );
  }

  return (
    <button onClick={() => addToCompare(product)} className="btn-secondary" style={{ width: '100%' }}>
      Add to Compare
    </button>
  );
}
