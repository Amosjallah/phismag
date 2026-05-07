import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-[var(--phismag-bronze)]">
        404
      </p>
      <h1 className="mt-4 font-serif-display text-3xl text-[var(--page-fg)] md:text-4xl">
        This chapter is still being written
      </h1>
      <Link
        href="/"
        className="mt-8 rounded-full border border-[var(--phismag-bronze)] px-6 py-2 text-xs uppercase tracking-widest text-[var(--phismag-bronze)]"
      >
        Return home
      </Link>
    </div>
  );
}
