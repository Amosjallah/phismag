"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PhismagImage } from "@/components/ui/phismag-image";
import { unsplashPhoto } from "@/lib/image-url";

const SLIDES = [
  {
    src: unsplashPhoto("photo-1617038260897-41a1f14a8ca0", 2800),
    label: "Sculptural gold",
    hint: "Jewellery atelier",
  },
  {
    src: unsplashPhoto("photo-1618221195710-dd6b41faaea6", 2800),
    label: "Curated interiors",
    hint: "Artistic décor",
  },
  {
    src: unsplashPhoto("photo-1555041469-a586c61ea9bc", 2800),
    label: "Architectural form",
    hint: "Furniture",
  },
  {
    src: unsplashPhoto("photo-1515562141207-7a88fb7ce338", 2800),
    label: "Light & lineage",
    hint: "Statement pieces",
  },
] as const;

const AUTO_MS = 6500;

const fade = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const len = SLIDES.length;

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + len) % len);
  }, [len]);

  useEffect(() => {
    const t = window.setInterval(() => go(1), AUTO_MS);
    return () => clearInterval(t);
  }, [go]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0908]">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative h-full w-full"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="relative h-full w-full"
                animate={{ scale: [1, 1.06] }}
                transition={{
                  duration: AUTO_MS / 1000,
                  ease: "linear",
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
              >
                <PhismagImage
                  src={SLIDES[index].src}
                  alt={SLIDES[index].label}
                  fill
                  priority={index === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                  quality={90}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[var(--page-bg)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,_rgba(176,141,87,0.12)_0%,_transparent_50%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(0,0,0,0.5)_100%)]" />
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/30 p-3 text-[var(--phismag-ivory)] backdrop-blur-md transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)] md:left-6 md:block"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/15 bg-black/30 p-3 text-[var(--phismag-ivory)] backdrop-blur-md transition hover:border-[var(--phismag-bronze)] hover:text-[var(--phismag-bronze)] md:right-6 md:block"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-4 pb-28 pt-32 sm:px-8 sm:pb-36">
        <motion.p
          className="text-xs uppercase tracking-[0.4em] text-[var(--phismag-bronze)]"
          variants={fade}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8 }}
        >
          Phismag · Accra · Worldwide
        </motion.p>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4"
          >
            <p className="text-[10px] uppercase tracking-[0.35em] text-[var(--phismag-ivory)]/70">
              {SLIDES[index].hint}
            </p>
            <p className="mt-1 font-serif-display text-2xl text-[var(--phismag-ivory)]/95 md:text-3xl">
              {SLIDES[index].label}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.h1
          className="mt-6 max-w-4xl font-serif-display text-4xl leading-[1.05] text-[var(--phismag-ivory)] sm:text-6xl md:text-7xl"
          variants={fade}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.9, delay: 0.08 }}
        >
          African Luxury
          <span className="block text-gradient-bronze">Reimagined</span>
        </motion.h1>
        <motion.p
          className="mt-6 max-w-xl text-base leading-relaxed text-[var(--page-subtle)] sm:text-lg"
          variants={fade}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.9, delay: 0.16 }}
        >
          Exclusive Jewellery, Artistic Décor &amp; Timeless Furniture
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          variants={fade}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.9, delay: 0.24 }}
        >
          <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/collections"
              className="luxury-btn-primary inline-block rounded-full border border-[var(--phismag-bronze)] bg-[var(--phismag-bronze)] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black"
            >
              Explore Collections
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/shop"
              className="luxury-btn-ghost inline-block rounded-full border border-white/25 bg-white/5 px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--phismag-ivory)] backdrop-blur-md"
            >
              Shop Luxury
            </Link>
          </motion.div>
        </motion.div>

        <div className="mt-12 flex items-center gap-3">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="group flex h-8 items-center py-2"
            >
              <span
                className={`h-0.5 rounded-full transition-all duration-500 ${
                  i === index
                    ? "w-10 bg-[var(--phismag-bronze)] shadow-[0_0_12px_rgba(176,141,87,0.5)]"
                    : "w-4 bg-white/25 group-hover:bg-white/45"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 sm:block"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <div className="h-10 w-px bg-gradient-to-b from-[var(--phismag-bronze)] to-transparent" />
      </motion.div>
    </section>
  );
}
