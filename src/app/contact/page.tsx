import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit Phismag in Tesano or reach our concierge for worldwide delivery.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-28 sm:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-[var(--phismag-bronze)]">
        Concierge
      </p>
      <h1 className="mt-4 font-serif-display text-4xl text-[var(--page-fg)] md:text-5xl">
        We are never more than a message away
      </h1>
      <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--page-subtle)]">
        For commissions, press, or private appointments at our Tesano atelier,
        write to us. We ship worldwide with insured carriers and white-glove
        partners in major cities.
      </p>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <ContactForm />

        <div className="flex flex-col gap-8">
          <div className="glass-panel rounded-2xl p-8 text-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--phismag-bronze)]">
              Atelier &amp; showroom
            </p>
            <p className="mt-4 text-[var(--page-fg)]">{SITE.location}</p>
            <p className="mt-4">
              <a
                href={SITE.phoneHref}
                className="text-[var(--phismag-bronze)] hover:underline"
              >
                {SITE.phone}
              </a>
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${SITE.email}`}
                className="text-[var(--page-subtle)] hover:text-[var(--page-fg)]"
              >
                {SITE.email}
              </a>
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)] hover:underline"
              >
                Instagram
              </a>
              <a
                href={SITE.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs uppercase tracking-widest text-[var(--phismag-bronze)] hover:underline"
              >
                Website
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--phismag-glass-border)]">
            <iframe
              title="Phismag location — Tesano, Greater Accra"
              src="https://www.google.com/maps?q=Tesano+Greater+Accra+Ghana&output=embed"
              className="h-[320px] w-full grayscale contrast-[1.05] invert-[0.08] dark:invert-[0.85]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="border-t border-[var(--phismag-glass-border)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--page-subtle)]">
              Map: Tesano, Greater Accra — adjust pin in Google Maps when you
              have a verified business listing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
