"use client";

import { useEffect } from "react";
import { CartProvider } from "./cart-context";
import { PreferencesProvider, usePreferences } from "./preferences-context";
import { WishlistProvider } from "./wishlist-context";

function ThemeSync({ children }: { children: React.ReactNode }) {
  const { theme } = usePreferences();
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.phismagTheme = theme;
    root.classList.toggle("phismag-light", theme === "light");
  }, [theme]);
  return <>{children}</>;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeSync>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </ThemeSync>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <PreferencesProvider>
      <Shell>{children}</Shell>
    </PreferencesProvider>
  );
}
