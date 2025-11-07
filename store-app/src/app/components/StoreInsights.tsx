import type { Product, Store } from "@/types";

type StoreInsightsProps = {
  store: Store;
  topProduct: Product | null;
  lowStockCount: number;
  margin: number;
};

export function StoreInsights({
  store,
  topProduct,
  lowStockCount,
  margin,
}: StoreInsightsProps) {
  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">
            Store snapshot
          </h2>
          <p className="text-sm text-neutral-500">
            Manager briefing for {store.name}.
          </p>
        </div>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
          {store.location}
        </span>
      </header>
      <dl className="mt-4 grid gap-4 text-sm">
        <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
          <dt className="text-neutral-500">Store manager</dt>
          <dd className="text-neutral-900">{store.manager}</dd>
        </div>
        <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
          <dt className="text-neutral-500">Gross margin</dt>
          <dd className="text-neutral-900">{(margin * 100).toFixed(1)}%</dd>
        </div>
        <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
          <dt className="text-neutral-500">Top performer</dt>
          <dd className="text-neutral-900">
            {topProduct ? (
              <>
                {topProduct.name} · {topProduct.sold} units sold
              </>
            ) : (
              "No sales data yet"
            )}
          </dd>
        </div>
        <div className="rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-3">
          <dt className="text-neutral-500">Open stock alerts</dt>
          <dd className="text-neutral-900">{lowStockCount}</dd>
        </div>
      </dl>
    </section>
  );
}
