"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="glass-panel w-[min(100vw-3rem,340px)] overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="border-b border-[var(--phismag-glass-border)] bg-black/20 px-4 py-3">
              <p className="font-serif-display text-lg">Concierge Live</p>
              <p className="text-xs text-[var(--page-subtle)]">
                Typically replies within minutes · 10:00–19:00 GMT
              </p>
            </div>
            <div className="h-40 space-y-2 overflow-y-auto px-4 py-3 text-sm text-[var(--page-subtle)]">
              <p>
                <span className="text-[var(--phismag-bronze)]">Phismag · </span>
                Welcome. How may we assist with sizing, commissions, or global
                delivery?
              </p>
            </div>
            <form
              className="flex gap-2 border-t border-[var(--phismag-glass-border)] p-3"
              onSubmit={(e) => {
                e.preventDefault();
                setMessage("");
              }}
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 rounded-full border border-[var(--phismag-glass-border)] bg-transparent px-3 py-2 text-sm outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-[var(--phismag-bronze)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--phismag-bronze)] text-black shadow-lg"
        aria-label="Open live chat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M21 12a8 8 0 0 1-8 8H9l-5 3 2-4a8 8 0 1 1 15-7Z" />
        </svg>
      </motion.button>
    </div>
  );
}
