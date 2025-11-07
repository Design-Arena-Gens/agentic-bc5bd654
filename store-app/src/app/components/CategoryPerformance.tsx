type CategoryDatum = {
  category: string;
  revenue: number;
  profit: number;
};

export function CategoryPerformance({
  data,
}: {
  data: CategoryDatum[];
}) {
  if (data.length === 0) {
    return (
      <section className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
        <header className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">
              Category performance
            </h2>
            <p className="text-sm text-neutral-500">
              Revenue and profit mix across key product categories.
            </p>
          </div>
        </header>
        <div className="mt-6 rounded-xl border border-neutral-100 bg-neutral-50 px-4 py-6 text-sm text-neutral-500">
          Add sales activity to unlock category insights.
        </div>
      </section>
    );
  }

  const maxRevenue = Math.max(...data.map((item) => item.revenue), 1);

  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">
            Category performance
          </h2>
          <p className="text-sm text-neutral-500">
            Revenue and profit mix across key product categories.
          </p>
        </div>
        <span className="text-xs uppercase tracking-wide text-neutral-400">
          30-day view
        </span>
      </header>
      <div className="mt-6 space-y-5">
        {data.map((item) => (
          <article key={item.category}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-neutral-800">
                {item.category}
              </span>
              <span className="text-xs text-neutral-500">
                ${item.revenue.toLocaleString()}
              </span>
            </div>
            <div className="mt-2 h-10 rounded-lg bg-neutral-100">
              <div
                className="flex h-full items-center justify-between rounded-lg bg-gradient-to-r from-indigo-500 via-indigo-400 to-sky-400 px-3 text-xs font-semibold text-white transition"
                style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
              >
                <span>Revenue</span>
                <span>${item.profit.toLocaleString()} profit</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
