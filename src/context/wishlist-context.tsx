"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/types";

type WishlistContextValue = {
  slugs: Set<string>;
  items: Product[];
  toggle: (product: Product) => void;
  has: (slug: string) => boolean;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [map, setMap] = useState<Record<string, Product>>({});

  const slugs = useMemo(() => new Set(Object.keys(map)), [map]);
  const items = useMemo(() => Object.values(map), [map]);

  const toggle = useCallback((product: Product) => {
    setMap((prev) => {
      const next = { ...prev };
      if (next[product.slug]) delete next[product.slug];
      else next[product.slug] = product;
      return next;
    });
  }, []);

  const has = useCallback(
    (slug: string) => Boolean(map[slug]),
    [map],
  );

  const value = useMemo(
    () => ({ slugs, items, toggle, has }),
    [slugs, items, toggle, has],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
