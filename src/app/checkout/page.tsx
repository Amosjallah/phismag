"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/context/cart-context";
import { usePreferences } from "@/context/preferences-context";

export default function CheckoutPage() {
  const { lines, subtotalGHS, clear } = useCart();
  const { formatPrice, t } = usePreferences();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-32 text-center">
        <p className="font-serif-display text-2xl text-[var(--page-fg)]">
          Your cart is empty
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block text-sm uppercase tracking-widest text-[var(--phismag-bronze)] underline"
        >
          Continue to boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1100px] px-4 pb-24 pt-28 sm:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-[var(--phismag-bronze)]">
        Secure checkout
      </p>
      <h1 className="mt-4 font-serif-display text-4xl text-[var(--page-fg)]">
        {t("checkout")}
      </h1>
      <p className="mt-4 text-sm text-[var(--page-subtle)]">
        This is a frontend demonstration. Connect your payment provider (e.g.
        Paystack, Stripe) for production.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
        <motion.form
          className="space-y-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={(e) => {
            e.preventDefault();
            clear();
            alert("Thank you — order received (demo).");
          }}
        >
          <h2 className="font-serif-display text-xl text-[var(--page-fg)]">
            Shipping
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="First name"
              className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
            <input
              required
              placeholder="Last name"
              className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
          </div>
          <input
            required
            placeholder="Address line 1"
            className="w-full rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="City"
              className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
            <input
              required
              placeholder="Country"
              className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-[var(--page-subtle)]">
            <input type="checkbox" required className="accent-[var(--phismag-bronze)]" />
            I understand duties &amp; import taxes may apply for international
            orders.
          </label>

          <h2 className="pt-8 font-serif-display text-xl text-[var(--page-fg)]">
            Payment
          </h2>
          <input
            placeholder="Card number (demo)"
            className="w-full rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              placeholder="MM/YY"
              className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
            <input
              placeholder="CVC"
              className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-[var(--phismag-bronze)] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-black"
          >
            Pay {formatPrice(subtotalGHS)}
          </button>
        </motion.form>

        <aside className="glass-panel h-fit rounded-2xl p-8">
          <h2 className="font-serif-display text-xl text-[var(--page-fg)]">
            Order summary
          </h2>
          <ul className="mt-6 space-y-4 text-sm">
            {lines.map((line) => (
              <li
                key={line.product.slug}
                className="flex justify-between gap-4 text-[var(--page-subtle)]"
              >
                <span>
                  {line.product.name} × {line.quantity}
                </span>
                <span className="shrink-0 text-[var(--page-fg)]">
                  {formatPrice(line.product.priceGHS * line.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-between border-t border-[var(--phismag-glass-border)] pt-6 font-serif-display text-xl text-[var(--page-fg)]">
            <span>Total</span>
            <span>{formatPrice(subtotalGHS)}</span>
          </div>
          <p className="mt-4 text-xs text-[var(--page-subtle)]">
            {t("worldwideShipping")} — tracking shared within 24h of dispatch.
          </p>
        </aside>
      </div>
    </div>
  );
}
