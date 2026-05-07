"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CurrencyCode = "GHS" | "USD" | "EUR";

const RATES: Record<CurrencyCode, number> = {
  GHS: 1,
  USD: 0.065,
  EUR: 0.06,
};

export type LocaleCode = "en" | "fr";

const DICT: Record<
  LocaleCode,
  Record<string, string>
> = {
  en: {
    shop: "Shop",
    collections: "Collections",
    about: "About",
    contact: "Contact",
    cart: "Cart",
    wishlist: "Wishlist",
    search: "Search",
    worldwideShipping: "Worldwide shipping",
    addToCart: "Add to cart",
    checkout: "Checkout",
  },
  fr: {
    shop: "Boutique",
    collections: "Collections",
    about: "À propos",
    contact: "Contact",
    cart: "Panier",
    wishlist: "Favoris",
    search: "Rechercher",
    worldwideShipping: "Livraison mondiale",
    addToCart: "Ajouter au panier",
    checkout: "Commander",
  },
};

type ThemeMode = "dark" | "light";

type PreferencesContextValue = {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  locale: LocaleCode;
  setLocale: (l: LocaleCode) => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  formatPrice: (amountGHS: number) => string;
  t: (key: keyof (typeof DICT)["en"]) => string;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>("GHS");
  const [locale, setLocale] = useState<LocaleCode>("en");
  const [theme, setTheme] = useState<ThemeMode>("dark");

  const formatPrice = useCallback(
    (amountGHS: number) => {
      const converted = amountGHS * RATES[currency];
      if (currency === "GHS") {
        return new Intl.NumberFormat("en-GH", {
          style: "currency",
          currency: "GHS",
          maximumFractionDigits: 0,
        }).format(amountGHS);
      }
      return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-US", {
        style: "currency",
        currency,
        maximumFractionDigits: currency === "EUR" ? 0 : 0,
      }).format(converted);
    },
    [currency, locale],
  );

  const t = useCallback(
    (key: keyof (typeof DICT)["en"]) => {
      return DICT[locale][key] ?? DICT.en[key];
    },
    [locale],
  );

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      locale,
      setLocale,
      theme,
      setTheme,
      formatPrice,
      t,
    }),
    [currency, locale, theme, formatPrice, t],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences must be used within PreferencesProvider");
  return ctx;
}
