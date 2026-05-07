"use client";

import { motion } from "framer-motion";

export function ContactForm() {
  return (
    <motion.form
      className="glass-panel rounded-2xl p-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={(e) => e.preventDefault()}
    >
      <h2 className="font-serif-display text-2xl text-[var(--page-fg)]">
        Write to us
      </h2>
      <p className="mt-2 text-sm text-[var(--page-subtle)]">
        We respond within one business day.
      </p>
      <div className="mt-8 flex flex-col gap-4">
        <input
          required
          placeholder="Name"
          className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
        />
        <input
          required
          type="email"
          placeholder="Email"
          className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
        />
        <input
          placeholder="Phone (optional)"
          className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
        />
        <textarea
          required
          rows={5}
          placeholder="How may we assist?"
          className="rounded-xl border border-[var(--phismag-glass-border)] bg-transparent px-4 py-3 text-sm outline-none"
        />
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-[var(--phismag-bronze)] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black"
      >
        Send message
      </button>
    </motion.form>
  );
}
