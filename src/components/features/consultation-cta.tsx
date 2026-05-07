"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function ConsultationCTA() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section className="mx-auto max-w-[1400px] px-4 pb-24 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--phismag-glass-border)] bg-gradient-to-br from-[#1a1510] to-black p-10 md:p-16">
          <div className="relative z-10 max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--phismag-bronze)]">
              Private consultation
            </p>
            <h2 className="mt-4 font-serif-display text-3xl text-[var(--phismag-ivory)] md:text-4xl">
              Commission &amp; interior curation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--page-subtle)]">
              Book a luxury consultation for bespoke jewellery, spatial styling,
              or furniture lead times. Our atelier team serves clients across
              continents.
            </p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="mt-8 rounded-full bg-[var(--phismag-bronze)] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black"
            >
              Request appointment
            </button>
          </div>
          <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[var(--phismag-bronze)]/15 blur-3xl" />
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.form
              className="glass-panel relative w-full max-w-lg rounded-2xl p-8"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onSubmit={(e) => {
                e.preventDefault();
                setOpen(false);
              }}
            >
              <button
                type="button"
                className="absolute right-4 top-4 text-xs uppercase tracking-widest text-[var(--page-subtle)]"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
              <h3 className="font-serif-display text-2xl text-[var(--page-fg)]">
                Consultation request
              </h3>
              <p className="mt-2 text-sm text-[var(--page-subtle)]">
                We will confirm your session within one business day.
              </p>
              <div className="mt-6 space-y-4">
                <input
                  required
                  placeholder="Full name"
                  className="w-full rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
                />
                <select className="w-full rounded-xl border border-[var(--phismag-glass-border)] bg-[var(--elevated)] px-4 py-3 text-sm outline-none">
                  <option>Jewellery commission</option>
                  <option>Interior curation</option>
                  <option>Furniture timeline</option>
                </select>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project"
                  className="w-full rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[var(--phismag-bronze)] py-3 text-xs font-semibold uppercase tracking-widest text-black"
              >
                Submit request
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
