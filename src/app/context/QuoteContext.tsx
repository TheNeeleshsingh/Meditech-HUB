'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface QuoteItem {
  id: string;
  name: string;
  category: string;
  brand?: string;
  imageUrl: string;
  priceDisplay?: string;
  moq?: string;
  quantity: number;
}

interface QuoteContextType {
  quoteItems: QuoteItem[];
  addToQuote: (product: Omit<QuoteItem, 'quantity'> & { quantity?: number }) => void;
  removeFromQuote: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearQuote: () => void;
  isInQuote: (productId: string) => boolean;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('meditech_quote_cart');
      if (saved) {
        setQuoteItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load quote cart from localStorage', e);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem('meditech_quote_cart', JSON.stringify(quoteItems));
      } catch (e) {
        console.error('Failed to save quote cart to localStorage', e);
      }
    }
  }, [quoteItems, isInitialized]);

  const addToQuote = (product: Omit<QuoteItem, 'quantity'> & { quantity?: number }) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
    setIsDrawerOpen(true);
  };

  const removeFromQuote = (productId: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromQuote(productId);
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearQuote = () => {
    setQuoteItems([]);
  };

  const isInQuote = (productId: string) => {
    return quoteItems.some((item) => item.id === productId);
  };

  return (
    <QuoteContext.Provider
      value={{
        quoteItems,
        addToQuote,
        removeFromQuote,
        updateQuantity,
        clearQuote,
        isInQuote,
        isDrawerOpen,
        setIsDrawerOpen,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return context;
}
