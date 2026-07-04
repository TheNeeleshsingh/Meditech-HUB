'use client';

import { createContext, useContext, useState, useEffect } from 'react';

type ProductBrief = { id: string; name: string; imageUrl: string; category: string };

interface CompareContextType {
  compareList: ProductBrief[];
  addToCompare: (product: ProductBrief) => void;
  removeFromCompare: (id: string) => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareList, setCompareList] = useState<ProductBrief[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('compareList');
    if (saved) {
      setCompareList(JSON.parse(saved));
    }
  }, []);

  const addToCompare = (product: ProductBrief) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      if (prev.length >= 3) {
        alert("You can only compare up to 3 products at a time.");
        return prev;
      }
      const updated = [...prev, product];
      localStorage.setItem('compareList', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromCompare = (id: string) => {
    setCompareList(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem('compareList', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
}
