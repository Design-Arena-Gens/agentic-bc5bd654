import type { InventoryActivity, Product } from "@/types";

type ActivityTimelineProps = {
  activities: InventoryActivity[];
  products: Record<string, Product>;
};

const activityColors = {
  sale: "bg-emerald-500",
  restock: "bg-indigo-500",
  new: "bg-sky-500",
  adjustment: "bg-amber-500",
};

export function ActivityTimeline({
  activities,
  products,
}: ActivityTimelineProps) {
  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <header>
        <h2 className="text-lg font-semibold text-neutral-900">
          Inventory activity
        </h2>
        <p className="text-sm text-neutral-500">
          Last 7 days of product movements across the store.
        </p>
      </header>
      <ol className="mt-4 space-y-4 text-sm">
        {activities.map((activity) => {
          const product = products[activity.productId];
          const timestamp = new Date(activity.timestamp);
          return (
            <li key={activity.id} className="flex gap-3">
              <span
                className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${activityColors[activity.type]}`}
              />
              <div className="flex-1">
                <p className="font-semibold text-neutral-900">
                  {product?.name ?? "—"}{" "}
                  <span className="font-normal text-neutral-500">
                    {activity.message}
                  </span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">
                  {activity.type === "sale" ? "Sold" : "Quantity"}{" "}
                  {activity.quantity}
                  {" · "}
                  {timestamp.toLocaleDateString()} at{" "}
                  {timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </li>
          );
        })}
        {activities.length === 0 ? (
          <li className="rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-6 text-neutral-500">
            No recent activity logged. Capture sales or restock actions to see
            momentum.
          </li>
        ) : null}
      </ol>
    </section>
  );
}
