"use client";

import { PhismagImage } from "@/components/ui/phismag-image";
import Link from "next/link";
import { motion } from "framer-motion";
import { collections } from "@/lib/products";

export default function CollectionsPage() {
  return (
    <div className="pb-24 pt-28">
      <header className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--phismag-bronze)]">
          Collections
        </p>
        <h1 className="mt-4 font-serif-display text-4xl text-[var(--page-fg)] md:text-6xl">
          Seasonal narratives
        </h1>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--page-subtle)]">
          Each collection is an editorial arc — jewellery, décor, and furniture
          conceived as a single atmosphere. Discover the current stories below.
        </p>
      </header>

      <div className="mt-16 flex flex-col gap-24">
        {collections.map((c, i) => (
          <motion.section
            key={c.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
              <div className="relative aspect-[21/9] min-h-[320px] overflow-hidden rounded-3xl">
                <PhismagImage
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover object-center"
                  sizes="100vw"
                  priority={i === 0}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${c.accent}`}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[var(--phismag-ivory)]/80">
                    {c.season}
                  </p>
                  <h2 className="mt-3 font-serif-display text-3xl text-[var(--phismag-ivory)] md:text-5xl">
                    {c.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-sm text-[var(--phismag-ivory)]/85">
                    {c.subtitle}
                  </p>
                  <Link
                    href="/shop"
                    className="mt-8 inline-flex w-fit rounded-full border border-white/30 bg-white/10 px-6 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--phismag-ivory)] backdrop-blur-md transition hover:bg-white/20"
                  >
                    Shop the edit
                  </Link>
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
