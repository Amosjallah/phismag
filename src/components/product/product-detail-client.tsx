"use client";

import { useMemo, useState } from "react";
import { PhismagImage } from "@/components/ui/phismag-image";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/lib/types";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/product-card";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { usePreferences } from "@/context/preferences-context";
import { averageRating, getRelated } from "@/lib/products";
import { unsplashPhoto } from "@/lib/image-url";

export function AIRecommendations({ product }: { product: Product }) {
  const recs = useMemo(() => {
    const same = products.filter(
      (p) => p.slug !== product.slug && p.category === product.category,
    );
    const scored = same
      .map((p) => ({
        p,
        score:
          p.popularity +
          (p.materials.some((m) =>
            product.materials.some((pm) =>
              pm.toLowerCase().includes(m.split(" ")[0].toLowerCase()),
            ),
          )
            ? 15
            : 0),
      }))
      .sort((a, b) => b.score - a.score);
    return scored.slice(0, 3).map((s) => s.p);
  }, [product]);

  if (recs.length === 0) return null;

  return (
    <section className="mt-20 border-t border-[var(--phismag-glass-border)] pt-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--phismag-bronze)]">
            AI-curated for you
          </p>
          <h2 className="mt-2 font-serif-display text-2xl text-[var(--page-fg)]">
            Recommended pairings
          </h2>
          <p className="mt-2 max-w-lg text-sm text-[var(--page-subtle)]">
            Suggestions based on category affinity, materials, and collector
            behaviour — refined by our style model.
          </p>
        </div>
      </div>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {recs.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}

export function VirtualRoomPreview({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  if (product.category !== "furniture") return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-6 w-full rounded-full border border-[var(--phismag-glass-border)] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--page-fg)] transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)]"
      >
        Virtual room preview
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[160] flex items-center justify-center bg-black/80 px-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl p-4 md:p-6"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
            >
              <button
                type="button"
                className="absolute right-4 top-4 z-10 text-xs uppercase tracking-widest text-[var(--page-subtle)]"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
              <p className="mb-4 font-serif-display text-xl text-[var(--page-fg)]">
                Place {product.name} in situ
              </p>
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-black/40">
                <PhismagImage
                  src={unsplashPhoto("photo-1618221195710-dd6b41faaea6", 2800)}
                  alt="Interior room visualization"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 896px) 100vw, 896px"
                />
                <motion.div
                  className="absolute bottom-[12%] left-[18%] w-[42%] shadow-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10">
                    <PhismagImage
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 896px) 42vw, 380px"
                    />
                  </div>
                  <p className="mt-2 text-center text-[10px] uppercase tracking-widest text-[var(--phismag-ivory)]">
                    Concept visualization — not to scale
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function ProductDetailClient({ product }: { product: Product }) {
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const { formatPrice, t } = usePreferences();
  const cart = useCart();
  const { has, toggle } = useWishlist();
  const related = getRelated(product);
  const rating = averageRating(product);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-28 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-black/30"
          >
            <PhismagImage
              src={product.images[idx]}
              alt={product.name}
              fill
              priority
              className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <span className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-widest text-white backdrop-blur-md">
              Tap to zoom
            </span>
          </button>
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setIdx(i)}
                className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                  i === idx
                    ? "border-[var(--phismag-bronze)]"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <PhismagImage
                  src={src}
                  alt=""
                  fill
                  placeholder="empty"
                  className="object-cover object-center"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--phismag-bronze)]">
            {product.category}
          </p>
          <h1 className="mt-4 font-serif-display text-4xl text-[var(--page-fg)] md:text-5xl">
            {product.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <p className="text-2xl text-[var(--phismag-bronze)]">
              {formatPrice(product.priceGHS)}
            </p>
            {rating > 0 && (
              <span className="text-sm text-[var(--page-subtle)]">
                ★ {rating.toFixed(1)} · {product.reviews.length} reviews
              </span>
            )}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[var(--page-subtle)]">
            {product.description}
          </p>

          <div className="mt-8 grid gap-4 rounded-2xl border border-[var(--phismag-glass-border)] bg-[var(--surface)] p-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)]">
                Materials
              </p>
              <p className="mt-2 text-[var(--page-fg)]">
                {product.materials.join(" · ")}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)]">
                Dimensions
              </p>
              <p className="mt-2 text-[var(--page-fg)]">{product.dimensions}</p>
            </div>
            {product.weight && (
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)]">
                  Weight
                </p>
                <p className="mt-2 text-[var(--page-fg)]">{product.weight}</p>
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)]">
                Craftsmanship
              </p>
              <p className="mt-2 text-[var(--page-fg)]">
                {product.craftsmanship}
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--phismag-glass-border)] pt-4">
              <span className="text-[var(--page-subtle)]">Availability</span>
              <span className="text-[var(--page-fg)]">
                {product.stock <= 3
                  ? `Only ${product.stock} atelier allocation${product.stock > 1 ? "s" : ""}`
                  : `${product.stock} in rotation`}
              </span>
            </div>
          </div>

          <div className="glass-panel mt-6 rounded-2xl p-4 text-sm text-[var(--page-subtle)]">
            <span className="text-[var(--phismag-bronze)]">✦ </span>
            {t("worldwideShipping")}: insured freight, white-glove available on
            furniture. Duties &amp; import taxes may apply per destination.
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => cart.addItem(product)}
              className="flex-1 rounded-full bg-[var(--phismag-bronze)] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:brightness-110 min-w-[200px]"
            >
              {t("addToCart")}
            </button>
            <button
              type="button"
              onClick={() => toggle(product)}
              className={`rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                has(product.slug)
                  ? "border-[var(--phismag-bronze)] text-[var(--phismag-bronze)]"
                  : "border-[var(--phismag-glass-border)] text-[var(--page-fg)] hover:border-[var(--phismag-bronze)]"
              }`}
            >
              Wishlist
            </button>
          </div>

          <VirtualRoomPreview product={product} />
        </div>
      </div>

      {product.reviews.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif-display text-2xl text-[var(--page-fg)]">
            Collector reviews
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {product.reviews.map((r) => (
              <li
                key={r.id}
                className="glass-panel rounded-2xl p-6 text-sm text-[var(--page-subtle)]"
              >
                <p className="text-[var(--phismag-bronze)]">
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </p>
                <p className="mt-3 text-[var(--page-fg)]">{r.text}</p>
                <p className="mt-4 text-xs uppercase tracking-widest">
                  {r.author}
                  {r.location && (
                    <span className="text-[var(--page-subtle)]">
                      {" "}
                      · {r.location}
                    </span>
                  )}
                  <span className="block font-normal text-[var(--page-subtle)]">
                    {r.date}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <AIRecommendations product={product} />

      {related.length > 0 && (
        <section className="mt-20 border-t border-[var(--phismag-glass-border)] pt-16">
          <h2 className="font-serif-display text-2xl text-[var(--page-fg)]">
            Related works
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <AnimatePresence>
        {zoom && (
          <motion.div
            className="fixed inset-0 z-[170] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoom(false)}
          >
            <motion.div
              className="relative max-h-full max-w-5xl"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/5] w-[min(90vw,900px)] bg-black">
                <PhismagImage
                  src={product.images[idx]}
                  alt={product.name}
                  fill
                  quality={92}
                  placeholder="empty"
                  className="object-contain object-center"
                  sizes="(max-width: 900px) 90vw, 900px"
                />
              </div>
              <p className="mt-4 text-center text-xs text-[var(--page-subtle)]">
                Pinch or scroll to explore — click outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
