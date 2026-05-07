"use client";

import { PhismagImage } from "@/components/ui/phismag-image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "@/context/cart-context";
import { usePreferences } from "@/context/preferences-context";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const { lines, removeItem, setQuantity, subtotalGHS, totalQuantity } =
    useCart();
  const { formatPrice, t } = usePreferences();

  useEffect(() => {
    const openFn = () => setOpen(true);
    window.addEventListener("phismag:open-cart", openFn);
    return () => window.removeEventListener("phismag:open-cart", openFn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[140]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-label="Close cart"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[var(--phismag-glass-border)] bg-[var(--elevated)] shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            <div className="flex items-center justify-between border-b border-[var(--phismag-glass-border)] px-6 py-5">
              <div>
                <p className="font-serif-display text-xl tracking-wide">
                  {t("cart")}
                </p>
                <p className="text-xs text-[var(--page-subtle)]">
                  {totalQuantity} {totalQuantity === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-widest text-[var(--page-subtle)] hover:text-[var(--page-fg)]"
              >
                Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {lines.length === 0 ? (
                <p className="mt-12 text-center text-sm text-[var(--page-subtle)]">
                  Your cart awaits its first heirloom.
                </p>
              ) : (
                <ul className="flex flex-col gap-6">
                  {lines.map((line) => (
                    <li
                      key={line.product.slug}
                      className="flex gap-4 border-b border-[var(--phismag-glass-border)] pb-6"
                    >
                      <Link
                        href={`/product/${line.product.slug}`}
                        onClick={() => setOpen(false)}
                        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-black/20"
                      >
                        <PhismagImage
                          src={line.product.images[0]}
                          alt={line.product.name}
                          fill
                          placeholder="empty"
                          className="object-cover object-center"
                          sizes="96px"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${line.product.slug}`}
                          onClick={() => setOpen(false)}
                          className="font-serif-display text-lg leading-tight hover:text-[var(--phismag-bronze)]"
                        >
                          {line.product.name}
                        </Link>
                        <p className="mt-1 text-sm text-[var(--phismag-bronze)]">
                          {formatPrice(line.product.priceGHS)}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <div className="flex items-center rounded-full border border-[var(--phismag-glass-border)]">
                            <button
                              type="button"
                              className="px-3 py-1 text-sm"
                              onClick={() =>
                                setQuantity(
                                  line.product.slug,
                                  line.quantity - 1,
                                )
                              }
                            >
                              −
                            </button>
                            <span className="min-w-[2ch] text-center text-sm">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              className="px-3 py-1 text-sm"
                              onClick={() =>
                                setQuantity(
                                  line.product.slug,
                                  line.quantity + 1,
                                )
                              }
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(line.product.slug)}
                            className="text-xs uppercase tracking-widest text-[var(--page-subtle)] hover:text-red-400"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-[var(--phismag-glass-border)] px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--page-subtle)]">Subtotal</span>
                <span className="font-serif-display text-xl">
                  {formatPrice(subtotalGHS)}
                </span>
              </div>
              <p className="mt-2 text-xs text-[var(--page-subtle)]">
                {t("worldwideShipping")}. Duties &amp; taxes calculated at
                checkout.
              </p>
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className="mt-5 flex w-full items-center justify-center rounded-full bg-[var(--phismag-bronze)] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:brightness-110"
              >
                {t("checkout")}
              </Link>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="mt-3 block text-center text-xs uppercase tracking-widest text-[var(--page-subtle)] hover:text-[var(--page-fg)]"
              >
                Continue shopping
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
