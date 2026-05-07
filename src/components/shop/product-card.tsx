"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/types";
import { usePreferences } from "@/context/preferences-context";
import { useWishlist } from "@/context/wishlist-context";
import { PhismagImage } from "@/components/ui/phismag-image";

const CARD_SIZES =
  "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw";

export const COMPACT_CARD_SIZES =
  "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 20vw";

export function ProductCard({
  product,
  index = 0,
  sizes = CARD_SIZES,
  priority = false,
  variant = "default",
}: {
  product: Product;
  index?: number;
  sizes?: string;
  priority?: boolean;
  variant?: "default" | "compact";
}) {
  const { formatPrice } = usePreferences();
  const { has, toggle } = useWishlist();

  const compact = variant === "compact";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: compact ? -3 : -4 }}
      className="group relative"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div
          className={`relative overflow-hidden rounded-2xl bg-[#141210] ${
            compact ? "aspect-[3/4] rounded-xl" : "aspect-[3/4]"
          }`}
        >
          <PhismagImage
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            className="object-cover object-center transition duration-700 ease-out group-hover:scale-105"
            sizes={sizes}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
          {product.isNewArrival && (
            <span
              className={`absolute rounded-full border border-white/20 bg-black/40 uppercase tracking-widest text-[var(--phismag-ivory)] backdrop-blur-md ${
                compact
                  ? "left-2 top-2 px-2 py-0.5 text-[8px]"
                  : "left-4 top-4 px-3 py-1 text-[10px]"
              }`}
            >
              New
            </span>
          )}
          <div
            className={`absolute flex items-end justify-between gap-2 ${
              compact ? "bottom-2 left-2 right-2" : "bottom-4 left-4 right-4"
            }`}
          >
            <div className="min-w-0">
              <p
                className={`font-serif-display leading-tight text-[var(--phismag-ivory)] ${
                  compact ? "text-sm sm:text-base" : "text-xl"
                }`}
              >
                {product.name}
              </p>
              <p
                className={`mt-0.5 text-[var(--phismag-bronze)] ${
                  compact ? "text-xs" : "text-sm"
                }`}
              >
                {formatPrice(product.priceGHS)}
              </p>
            </div>
          </div>
        </div>
      </Link>
      <button
        type="button"
        aria-label="Wishlist"
        onClick={(e) => {
          e.preventDefault();
          toggle(product);
        }}
        className={`absolute flex items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${
          compact
            ? "right-2 top-2 h-8 w-8"
            : "right-4 top-4 h-10 w-10"
        } ${
          has(product.slug)
            ? "border-[var(--phismag-bronze)] bg-[var(--phismag-bronze)]/20 text-[var(--phismag-bronze)]"
            : "border-white/20 bg-black/30 text-white hover:border-[var(--phismag-bronze)]"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={compact ? 15 : 18}
          height={compact ? 15 : 18}
          viewBox="0 0 24 24"
          fill={has(product.slug) ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 21s-6-4.35-9-8.5C.5 9.36 2 6 5 6c2.5 0 4 2 4 2s1.5-2 4-2c3 0 4.5 3.36 2 6.5-3 4.15-9 8.5-9 8.5Z" />
        </svg>
      </button>
    </motion.article>
  );
}
