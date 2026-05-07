import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The vision behind Phismag — African creativity, global luxury, and uncompromising craft.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-8">
      <p className="text-xs uppercase tracking-[0.35em] text-[var(--phismag-bronze)]">
        Phismag
      </p>
      <h1 className="mt-6 font-serif-display text-4xl text-[var(--page-fg)] md:text-5xl">
        Luxury is a language — we speak it with African fluency
      </h1>
      <p className="mt-8 text-sm leading-relaxed text-[var(--page-subtle)]">
        Phismag was founded on a simple conviction: the future of global luxury
        is not homogenized — it is plural, rooted, and visionary. From our
        atelier in Tesano, Greater Accra, we design jewellery that reads like
        sculpture, décor that behaves like installation art, and furniture
        that holds space with the quiet confidence of heirlooms.
      </p>
      <p className="mt-6 text-sm leading-relaxed text-[var(--page-subtle)]">
        Our craftsmen and artists collaborate across disciplines — metalwork,
        textiles, joinery, and patina — to produce limited works for collectors
        who value originality over novelty. Every piece is a dialogue between
        African material intelligence and contemporary international design
        language.
      </p>
      <h2 className="mt-14 font-serif-display text-2xl text-[var(--page-fg)]">
        Global positioning
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-[var(--page-subtle)]">
        We serve clients on five continents with insured shipping, transparent
        lead times, and concierge commissioning. Phismag is not an
        export-oriented cliché — it is a luxury house with a Ghanaian pulse and
        a world-class finish.
      </p>
      <h2 className="mt-14 font-serif-display text-2xl text-[var(--page-fg)]">
        Artistic inspiration
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-[var(--page-subtle)]">
        We draw from Adinkra symbolism, coastal horizons, modernist galleries,
        and the tactility of raw earth. The result is a brand universe that
        feels cinematic: bold silhouettes, matte blacks, ivory negative space,
        and bronze as a through-line — metal as punctuation across every
        category.
      </p>
      <blockquote className="mt-14 border-l-2 border-[var(--phismag-bronze)] pl-6 font-serif-display text-xl italic text-[var(--page-fg)]">
        “We do not chase trends. We archive beauty for the next generation.”
      </blockquote>
    </article>
  );
}
