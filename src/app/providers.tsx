'use client';

import { SessionProvider } from "next-auth/react";
import { CompareProvider } from "./context/CompareContext";
import { useEffect, useState } from "react";

export function NextAuthProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <SessionProvider>
      <CompareProvider>
        {mounted ? children : <div style={{ visibility: 'hidden' }}>{children}</div>}
      </CompareProvider>
    </SessionProvider>
  );
}
