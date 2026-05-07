"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { SITE } from "@/lib/site";

const quick = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/checkout", label: "Checkout" },
];

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="mt-24 border-t border-[var(--phismag-glass-border)] bg-[var(--elevated)]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-serif-display text-2xl tracking-[0.25em]">
            PHISMAG
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--page-subtle)]">
            African luxury reimagined — jewellery, décor, and furniture crafted
            for collectors worldwide. Atelier in {SITE.location}.
          </p>
          <div className="mt-6 flex gap-4">
            {[
              { href: SITE.instagram, label: "Instagram" },
              { href: `mailto:${SITE.email}`, label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)] hover:underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--page-subtle)]">
            Quick links
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {quick.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-[var(--page-fg)] hover:text-[var(--phismag-bronze)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--page-subtle)]">
            Concierge
          </p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--page-subtle)]">
            <li>
              <a href={SITE.phoneHref} className="hover:text-[var(--page-fg)]">
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-[var(--page-fg)]"
              >
                {SITE.email}
              </a>
            </li>
            <li>{SITE.location}</li>
            <li>
              <a
                href={SITE.url}
                className="hover:text-[var(--page-fg)]"
                target="_blank"
                rel="noreferrer"
              >
                www.phismag.online
              </a>
            </li>
          </ul>

          <p className="mt-8 text-xs uppercase tracking-[0.25em] text-[var(--page-subtle)]">
            Newsletter
          </p>
          <form
            className="mt-3 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              setEmail("");
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 rounded-full border border-[var(--phismag-glass-border)] bg-transparent px-4 py-2 text-sm outline-none placeholder:text-[var(--page-subtle)]"
            />
            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-[var(--phismag-bronze)] px-5 py-2 text-xs font-semibold uppercase tracking-widest text-black"
            >
              Join
            </motion.button>
          </form>
          {sent && (
            <p className="mt-2 text-xs text-[var(--phismag-bronze)]">
              Thank you. Welcome to the inner circle.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-[var(--phismag-glass-border)] py-6 text-center text-[11px] uppercase tracking-[0.2em] text-[var(--page-subtle)]">
        © {new Date().getFullYear()} Phismag. Crafted in Ghana · Shipped
        worldwide.
      </div>
    </footer>
  );
}
