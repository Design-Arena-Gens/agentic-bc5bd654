import type { Product, StockAlert } from "@/types";

type AlertsPanelProps = {
  alerts: StockAlert[];
  products: Record<string, Product>;
};

const alertStyles = {
  critical:
    "border-rose-100 bg-rose-50 text-rose-700 ring-rose-200/70 dark:text-rose-600",
  warning:
    "border-amber-100 bg-amber-50 text-amber-700 ring-amber-200/70 dark:text-amber-600",
};

export function AlertsPanel({ alerts, products }: AlertsPanelProps) {
  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">
            Stock alerts
          </h2>
          <p className="text-sm text-neutral-500">
            Prioritize replenishment before you miss sales opportunities.
          </p>
        </div>
        <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600">
          {alerts.length} open
        </span>
      </header>
      <div className="mt-4 space-y-3">
        {alerts.map((alert) => {
          const product = products[alert.productId];
          return (
            <article
              key={alert.id}
              className={`rounded-xl border px-4 py-3 text-sm shadow-sm ring-1 ${alertStyles[alert.level]}`}
            >
              <p className="font-semibold">
                {product?.name ?? "Unknown product"}{" "}
                <span className="font-normal text-neutral-500">
                  ({product?.stock ?? 0} units on hand)
                </span>
              </p>
              <p className="mt-1 text-neutral-700">{alert.message}</p>
              <p className="mt-2 text-xs uppercase tracking-wide text-neutral-500">
                Reorder threshold: {product?.reorderPoint ?? "—"} units
              </p>
            </article>
          );
        })}
        {alerts.length === 0 ? (
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-6 text-sm text-emerald-700">
            Inventory levels look healthy. Keep monitoring trends weekly.
          </div>
        ) : null}
      </div>
    </section>
  );
}
