import type { Store } from "@/types";

type StoreSwitcherProps = {
  stores: Store[];
  selectedStoreId: string;
  onSelect: (storeId: string) => void;
};

export function StoreSwitcher({
  stores,
  selectedStoreId,
  onSelect,
}: StoreSwitcherProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm font-medium text-neutral-500">
        Viewing performance for
      </span>
      <div className="relative">
        <select
          className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold text-neutral-800 shadow-sm transition hover:border-neutral-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
          value={selectedStoreId}
          onChange={(event) => onSelect(event.target.value)}
        >
          {stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.name} · {store.location}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
