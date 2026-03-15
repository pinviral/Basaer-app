"use client";

import { AppProvider } from "@/contexts/AppContext";
import { useEffect } from "react";

export function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(registrationError => {
          console.error('SW registration failed: ', registrationError);
        });
      });
    }
  }, []);

  return <AppProvider>{children}</AppProvider>;
}
