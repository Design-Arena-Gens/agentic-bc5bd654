type Metric = {
  id: string;
  label: string;
  value: string;
  secondary?: string;
  delta?: string;
  sentiment?: "up" | "down" | "neutral";
};

const sentimentStyles: Record<
  NonNullable<Metric["sentiment"]>,
  string
> = {
  up: "text-emerald-600 bg-emerald-50",
  down: "text-rose-600 bg-rose-50",
  neutral: "text-neutral-600 bg-neutral-100",
};

export function SummaryCards({ metrics }: { metrics: Metric[] }) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <article
          key={metric.id}
          className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div className="flex items-start justify-between gap-4">
            <header>
              <p className="text-sm font-medium text-neutral-500">
                {metric.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-neutral-900">
                {metric.value}
              </p>
              {metric.secondary && (
                <p className="mt-1 text-sm text-neutral-500">
                  {metric.secondary}
                </p>
              )}
            </header>
            {metric.delta && metric.sentiment && (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${sentimentStyles[metric.sentiment]}`}
              >
                {metric.delta}
              </span>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
