"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { products } from "@/lib/products";
import type { Category } from "@/lib/types";
import { ProductCard, COMPACT_CARD_SIZES } from "@/components/shop/product-card";
import { useWishlist } from "@/context/wishlist-context";

const categories: { id: Category | "all" | "new" | "bestsellers"; label: string }[] =
  [
    { id: "all", label: "All" },
    { id: "jewellery", label: "Jewellery" },
    { id: "decor", label: "Décor" },
    { id: "furniture", label: "Furniture" },
    { id: "new", label: "New Arrivals" },
    { id: "bestsellers", label: "Best Sellers" },
  ];

export function ShopPageClient() {
  const params = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const sort = params.get("sort") || "popular";
  const wishlistOnly = params.get("wishlist") === "1";
  const { items } = useWishlist();

  const [priceMax, setPriceMax] = useState(500000);

  const filtered = useMemo(() => {
    let list = [...products];

    if (wishlistOnly) {
      const set = new Set(items.map((i) => i.slug));
      list = list.filter((p) => set.has(p.slug));
    }

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    const urlCat = params.get("category");
    if (
      urlCat &&
      ["jewellery", "decor", "furniture"].includes(urlCat)
    ) {
      list = list.filter((p) => p.category === urlCat);
    }

    if (urlCat === "new") {
      list = list.filter((p) => p.isNewArrival);
    } else if (urlCat === "bestsellers") {
      list = list.filter((p) => p.isBestSeller);
    }

    list = list.filter((p) => p.priceGHS <= priceMax);

    if (sort === "price-asc") {
      list.sort((a, b) => a.priceGHS - b.priceGHS);
    } else if (sort === "price-desc") {
      list.sort((a, b) => b.priceGHS - a.priceGHS);
    } else {
      list.sort((a, b) => b.popularity - a.popularity);
    }

    return list;
  }, [q, sort, priceMax, wishlistOnly, items, params]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-28 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl"
      >
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--phismag-bronze)]">
          Boutique
        </p>
        <h1 className="mt-4 font-serif-display text-4xl text-[var(--page-fg)] md:text-5xl">
          The Phismag marketplace
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--page-subtle)]">
          Filter by category, sort by curator score or investment, and save
          pieces to your wishlist.
        </p>
      </motion.div>

      <div className="mt-10 flex flex-col gap-8 lg:flex-row">
        <aside className="glass-panel h-fit shrink-0 rounded-2xl p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(176,141,87,0.08)] lg:w-56">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--page-subtle)]">
            Categories
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {categories.map((c) => {
              const href =
                c.id === "all"
                  ? "/shop"
                  : c.id === "new" || c.id === "bestsellers"
                    ? `/shop?category=${c.id}`
                    : `/shop?category=${c.id}`;
              return (
                <li key={c.id}>
                  <a
                    href={href}
                    className={`text-sm transition hover:text-[var(--phismag-bronze)] ${
                      (c.id === "all" && !params.get("category")) ||
                      params.get("category") === c.id
                        ? "text-[var(--phismag-bronze)]"
                        : "text-[var(--page-fg)]"
                    }`}
                  >
                    {c.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-xs uppercase tracking-[0.2em] text-[var(--page-subtle)]">
            Max price (GHS)
          </p>
          <input
            type="range"
            min={2000}
            max={500000}
            step={1000}
            value={priceMax}
            onChange={(e) => setPriceMax(Number(e.target.value))}
            className="mt-3 w-full accent-[var(--phismag-bronze)]"
          />
          <p className="mt-2 text-sm text-[var(--phismag-bronze)]">
            Up to {priceMax.toLocaleString()} GHS
          </p>
        </aside>

        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[var(--page-subtle)]">
              {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs uppercase tracking-widest text-[var(--page-subtle)]">
                Sort
              </span>
              {[
                { id: "popular", label: "Popularity" },
                { id: "price-asc", label: "Price ↑" },
                { id: "price-desc", label: "Price ↓" },
              ].map((s) => {
                const qs = new URLSearchParams(params.toString());
                qs.set("sort", s.id);
                return (
                  <a
                    key={s.id}
                    href={`/shop?${qs.toString()}`}
                    className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wider ${
                      sort === s.id
                        ? "border-[var(--phismag-bronze)] text-[var(--phismag-bronze)]"
                        : "border-[var(--phismag-glass-border)] text-[var(--page-subtle)]"
                    }`}
                  >
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>

          {wishlistOnly && items.length === 0 && (
            <p className="mt-12 text-center text-sm text-[var(--page-subtle)]">
              Your wishlist is empty. Explore the{" "}
              <a href="/shop" className="text-[var(--phismag-bronze)] underline">
                boutique
              </a>
              .
            </p>
          )}

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5">
            {filtered.map((p, i) => (
              <ProductCard
                key={p.slug}
                product={p}
                index={i}
                variant="compact"
                sizes={COMPACT_CARD_SIZES}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
