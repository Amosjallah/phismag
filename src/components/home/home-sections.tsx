"use client";

import { PhismagImage } from "@/components/ui/phismag-image";
import Link from "next/link";
import { motion } from "framer-motion";
import { collections } from "@/lib/products";
import { ProductCard } from "@/components/shop/product-card";
import { products } from "@/lib/products";
import { ConsultationCTA } from "@/components/features/consultation-cta";
import { SITE } from "@/lib/site";
import { unsplashPhoto } from "@/lib/image-url";

const testimonials = [
  {
    quote:
      "Phismag doesn’t decorate a room—it composes it. The Volta vessel is the soul of our home.",
    name: "Helena R.",
    role: "Collector · New York",
  },
  {
    quote:
      "The Adinkra choker is architectural jewellery. I am stopped every time I wear it.",
    name: "Amara K.",
    role: "Creative Director · London",
  },
  {
    quote:
      "White-glove delivery to Geneva exceeded every European maison we’ve worked with.",
    name: "Mireille A.",
    role: "Interior Architect",
  },
];

const galleryLayout = [
  "aspect-[3/4]",
  "aspect-[5/6]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[5/4]",
] as const;

const gallery = [
  unsplashPhoto("photo-1618221195710-dd6b41faaea6"),
  unsplashPhoto("photo-1515562141207-7a88fb7ce338"),
  unsplashPhoto("photo-1555041469-a586c61ea9bc"),
  unsplashPhoto("photo-1586075010923-2dd4570fb338"),
  unsplashPhoto("photo-1617806118233-18e1de247200"),
  unsplashPhoto("photo-1586023492125-27b2c045efd7"),
];

export function HomeSections() {
  const jewellery = products.filter((p) => p.category === "jewellery").slice(0, 3);
  const decor = products.filter((p) => p.category === "decor").slice(0, 3);
  const furniture = products.filter((p) => p.category === "furniture").slice(0, 3);
  const best = [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--phismag-bronze)]">
              Featured Luxury Collections
            </p>
            <h2 className="mt-3 font-serif-display text-3xl text-[var(--page-fg)] md:text-4xl">
              Editorial seasons
            </h2>
          </div>
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.2em] text-[var(--page-subtle)] hover:text-[var(--phismag-bronze)]"
          >
            View all collections →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {collections.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[4/5]">
                <PhismagImage
                  src={c.image}
                  alt={c.title}
                  fill
                  priority={i === 0}
                  className="object-cover object-center transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${c.accent}`}
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--phismag-ivory)]/80">
                    {c.season}
                  </p>
                  <h3 className="mt-2 font-serif-display text-2xl text-[var(--phismag-ivory)]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--phismag-ivory)]/75">
                    {c.subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--phismag-glass-border)] bg-[var(--surface)] py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <SectionTitle
            kicker="Signature Jewellery Pieces"
            title="Sculpted for skin"
            href="/shop?category=jewellery"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {jewellery.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
        <SectionTitle
          kicker="Artistic Home Décor"
          title="Objects with narrative"
          href="/shop?category=decor"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {decor.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      <section className="wood-texture-bg py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <SectionTitle
            kicker="Premium Furniture Collection"
            title="Furniture as installation"
            href="/shop?category=furniture"
            light
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {furniture.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
        <SectionTitle
          kicker="Best Sellers"
          title="Chosen by collectors"
          href="/shop?sort=popular"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {best.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--phismag-glass-border)] py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <SectionTitle
            kicker="Luxury Lifestyle Gallery"
            title="Immersive interiors"
          />
          <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {gallery.map((src, i) => (
              <motion.div
                key={src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative mb-4 w-full break-inside-avoid overflow-hidden rounded-xl ${galleryLayout[i % galleryLayout.length]}`}
              >
                <PhismagImage
                  src={src}
                  alt="Phismag lifestyle interior"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
        <SectionTitle kicker="Testimonials" title="Trusted worldwide" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-panel rounded-2xl p-8"
            >
              <p className="font-serif-display text-xl leading-relaxed text-[var(--page-fg)]">
                “{t.quote}”
              </p>
              <footer className="mt-6 text-xs uppercase tracking-widest text-[var(--phismag-bronze)]">
                {t.name}
                <span className="mt-1 block font-normal text-[var(--page-subtle)]">
                  {t.role}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--phismag-glass-border)] bg-[var(--surface)] py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#141210]">
            <PhismagImage
              src={unsplashPhoto("photo-1615874959474-d609969a20ed", 2800)}
              alt="Phismag atelier craftsmanship"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--phismag-bronze)]">
              Brand Story
            </p>
            <h2 className="mt-4 font-serif-display text-3xl text-[var(--page-fg)] md:text-4xl">
              Born in Accra, composed for the world
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[var(--page-subtle)]">
              Phismag unites African material intelligence with global luxury
              codes—each piece is developed between master artisans, artists,
              and our in-house atelier in {SITE.location}. We believe true
              luxury is original, enduring, and unapologetically bold.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block text-xs uppercase tracking-[0.25em] text-[var(--phismag-bronze)] hover:underline"
            >
              Read our story →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-24 sm:px-8">
        <div className="glass-panel flex flex-col items-start justify-between gap-8 rounded-3xl p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--phismag-bronze)]">
              Newsletter
            </p>
            <h2 className="mt-3 font-serif-display text-2xl text-[var(--page-fg)]">
              Private drops &amp; atelier invitations
            </h2>
            <p className="mt-2 max-w-md text-sm text-[var(--page-subtle)]">
              Be first to access limited editions and capsule collections.
            </p>
          </div>
          <form
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="Email"
              className="flex-1 rounded-full border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[var(--phismag-bronze)] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-black"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <section className="border-t border-[var(--phismag-glass-border)] py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--phismag-bronze)]">
                @phismag
              </p>
              <h2 className="mt-2 font-serif-display text-2xl text-[var(--page-fg)]">
                Instagram gallery
              </h2>
            </div>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-widest text-[var(--page-subtle)] hover:text-[var(--phismag-bronze)]"
            >
              Follow →
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {gallery.slice(0, 6).map((src) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden rounded-lg"
              >
                <PhismagImage
                  src={src}
                  alt="Phismag on Instagram"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 17vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}

function SectionTitle({
  kicker,
  title,
  href,
  light,
}: {
  kicker: string;
  title: string;
  href?: string;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p
          className={`text-xs uppercase tracking-[0.3em] ${light ? "text-[var(--phismag-bronze)]" : "text-[var(--phismag-bronze)]"}`}
        >
          {kicker}
        </p>
        <h2
          className={`mt-3 font-serif-display text-3xl md:text-4xl ${light ? "text-[var(--phismag-ivory)]" : "text-[var(--page-fg)]"}`}
        >
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className={`text-xs uppercase tracking-[0.2em] hover:text-[var(--phismag-bronze)] ${light ? "text-[var(--phismag-ivory)]/70" : "text-[var(--page-subtle)]"}`}
        >
          Discover →
        </Link>
      )}
    </div>
  );
}
