export default function Loading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center pt-28">
      <div className="flex flex-col items-center gap-4">
        <div className="h-px w-24 animate-pulse bg-gradient-to-r from-transparent via-[#b08d57] to-transparent" />
        <p className="font-serif-display text-lg tracking-[0.3em] text-[var(--page-subtle)]">
          Phismag
        </p>
      </div>
    </div>
  );
}
