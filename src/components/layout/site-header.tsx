"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import {
  usePreferences,
  type CurrencyCode,
  type LocaleCode,
} from "@/context/preferences-context";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalQuantity } = useCart();
  const { items } = useWishlist();
  const {
    currency,
    setCurrency,
    locale,
    setLocale,
    theme,
    setTheme,
    t,
  } = usePreferences();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  const openCart = () => {
    window.dispatchEvent(new Event("phismag:open-cart"));
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "glass-panel border-b border-[var(--phismag-glass-border)] py-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8">
          <motion.div whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
            <Link
              href="/"
              className="font-serif-display text-xl tracking-[0.28em] text-[var(--page-fg)] sm:text-2xl"
            >
              PHISMAG
            </Link>
          </motion.div>

          <nav className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-luxury-link group relative py-1 text-xs uppercase tracking-[0.2em] transition-colors duration-300 hover:text-[var(--phismag-bronze)] ${
                    active
                      ? "text-[var(--phismag-bronze)]"
                      : "text-[var(--page-subtle)]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[var(--phismag-bronze)] transition-all duration-300 ease-out ${
                      active ? "w-full opacity-100" : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-1 rounded-full border border-[var(--phismag-glass-border)] bg-[var(--surface)] px-1 py-0.5 md:flex">
              {(["GHS", "USD", "EUR"] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`rounded-full px-2 py-1 text-[10px] font-medium uppercase tracking-wider transition-colors ${
                    currency === c
                      ? "bg-[var(--phismag-bronze)] text-black"
                      : "text-[var(--page-subtle)] hover:text-[var(--page-fg)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-0.5 rounded-full border border-[var(--phismag-glass-border)] bg-[var(--surface)] p-0.5 md:flex">
              {(["en", "fr"] as LocaleCode[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLocale(l)}
                  className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-wider ${
                    locale === l
                      ? "bg-[var(--page-fg)] text-[var(--page-bg)]"
                      : "text-[var(--page-subtle)] hover:text-[var(--page-fg)]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--phismag-glass-border)] text-[var(--page-subtle)] transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)] sm:flex"
            >
              {theme === "dark" ? "◐" : "◑"}
            </button>

            <button
              type="button"
              aria-label={t("search")}
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--phismag-glass-border)] text-[var(--page-subtle)] transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.2-3.2" strokeLinecap="round" />
              </svg>
            </button>

            <Link
              href="/shop?wishlist=1"
              aria-label={t("wishlist")}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--phismag-glass-border)] text-[var(--page-subtle)] transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 21s-6-4.35-9-8.5C.5 9.36 2 6 5 6c2.5 0 4 2 4 2s1.5-2 4-2c3 0 4.5 3.36 2 6.5-3 4.15-9 8.5-9 8.5Z" />
              </svg>
              {items.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--phismag-bronze)] px-1 text-[9px] font-semibold text-black">
                  {items.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label={t("cart")}
              onClick={openCart}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--phismag-glass-border)] text-[var(--page-subtle)] transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 7h15l-1.5 9h-12z" />
                <path d="M6 7 5 3H2" strokeLinecap="round" />
                <circle cx="9" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              {totalQuantity > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--phismag-bronze)] px-1 text-[9px] font-semibold text-black">
                  {totalQuantity}
                </span>
              )}
            </button>

            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--phismag-glass-border)] text-[var(--page-fg)] lg:hidden"
              aria-label="Menu"
              onClick={() => setOpen(true)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[120] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              className="absolute right-0 top-0 flex h-full w-[min(100%,320px)] flex-col gap-6 border-l border-[var(--phismag-glass-border)] bg-[var(--elevated)] p-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
            >
              <p className="font-serif-display text-lg tracking-widest">Menu</p>
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] text-[var(--page-subtle)]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-auto flex flex-wrap gap-2 border-t border-[var(--phismag-glass-border)] pt-6">
                {(["GHS", "USD", "EUR"] as CurrencyCode[]).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      currency === c
                        ? "border-[var(--phismag-bronze)] text-[var(--phismag-bronze)]"
                        : "border-[var(--phismag-glass-border)]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[130] flex items-start justify-center bg-black/75 px-4 pt-28 backdrop-blur-md sm:pt-36"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 z-0"
            aria-label="Close search"
            onClick={onClose}
          />
          <motion.form
            role="search"
            className="glass-panel relative z-10 w-full max-w-2xl rounded-2xl p-6 shadow-2xl"
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!q.trim()) return;
              window.location.href = `/shop?q=${encodeURIComponent(q.trim())}`;
            }}
          >
            <label className="block text-xs uppercase tracking-[0.25em] text-[var(--page-subtle)]">
              Search the atelier
            </label>
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Jewellery, décor, furniture…"
              className="mt-4 w-full border-b border-[var(--phismag-glass-border)] bg-transparent py-2 text-lg text-[var(--page-fg)] outline-none placeholder:text-[var(--page-subtle)]"
            />
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="text-xs uppercase tracking-widest text-[var(--page-subtle)]"
              >
                Close
              </button>
              <button
                type="submit"
                className="rounded-full bg-[var(--phismag-bronze)] px-6 py-2 text-xs font-semibold uppercase tracking-widest text-black"
              >
                Search
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
