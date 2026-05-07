import { Suspense } from "react";
import { ShopPageClient } from "@/components/shop/shop-page-client";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center pt-28 text-sm text-[var(--page-subtle)]">
          Loading boutique…
        </div>
      }
    >
      <ShopPageClient />
    </Suspense>
  );
}
