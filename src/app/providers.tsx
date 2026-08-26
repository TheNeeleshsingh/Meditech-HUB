'use client';

import { SessionProvider } from "next-auth/react";
import { CompareProvider } from "./context/CompareContext";
import { QuoteProvider } from "./context/QuoteContext";
import QuoteCartDrawer from "./components/QuoteCartDrawer";
import { useEffect, useState } from "react";

export function NextAuthProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <SessionProvider>
      <CompareProvider>
        <QuoteProvider>
          {mounted ? (
            <>
              {children}
              <QuoteCartDrawer />
            </>
          ) : (
            <div style={{ visibility: 'hidden' }}>{children}</div>
          )}
        </QuoteProvider>
      </CompareProvider>
    </SessionProvider>
  );
}
