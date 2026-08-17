import { Suspense } from "react";
import { ProductsView } from "./products-view";

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-shell py-14 text-sm text-ink-soft">Loading…</div>}>
      <ProductsView />
    </Suspense>
  );
}
