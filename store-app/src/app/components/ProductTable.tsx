import type { Product } from "@/types";
import { useState } from "react";

type ProductRow = Product & {
  revenue: number;
  profit: number;
  margin: number;
  inventoryValue: number;
};

type ProductTableProps = {
  products: ProductRow[];
  categories: string[];
  search: string;
  category: string;
  onSearch: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onLogSale: (productId: string, quantity: number) => void;
  onRestock: (productId: string, quantity: number) => void;
};

const statusConfig = {
  available:
    "inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600",
  reorder:
    "inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600",
  oos: "inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-600",
};

const quickQuantities = [1, 5, 10, 25];

export function ProductTable({
  products,
  categories,
  search,
  category,
  onSearch,
  onCategoryChange,
  onLogSale,
  onRestock,
}: ProductTableProps) {
  const [quickSaleQty, setQuickSaleQty] = useState<Record<string, number>>({});
  const [quickRestockQty, setQuickRestockQty] = useState<
    Record<string, number>
  >({});

  const getStatus = (product: ProductRow) => {
    if (product.stock === 0) {
      return {
        label: "Out of stock",
        className: statusConfig.oos,
      };
    }
    if (product.stock <= product.reorderPoint) {
      return {
        label: "Reorder soon",
        className: statusConfig.reorder,
      };
    }
    return {
      label: "In stock",
      className: statusConfig.available,
    };
  };

  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">
            Product catalogue
          </h2>
          <p className="text-sm text-neutral-500">
            Track stock movements, revenue, and margin health.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <input
              type="search"
              placeholder="Search products"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              className="w-52 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div>
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
              className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            >
              <option value="all">All categories</option>
              {categories.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <div className="mt-6 overflow-hidden rounded-xl border border-neutral-100">
        <table className="min-w-full divide-y divide-neutral-100 text-sm">
          <thead className="bg-neutral-50">
            <tr className="text-left text-xs uppercase tracking-wider text-neutral-500">
              <th className="px-4 py-3 font-semibold">Product</th>
              <th className="px-4 py-3 font-semibold">Stock</th>
              <th className="px-4 py-3 font-semibold">Revenue</th>
              <th className="px-4 py-3 font-semibold">Profit</th>
              <th className="px-4 py-3 font-semibold">Margin</th>
              <th className="px-4 py-3 font-semibold">Inventory value</th>
              <th className="px-4 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 bg-white">
            {products.map((product) => {
              const status = getStatus(product);
              return (
                <tr key={product.id} className="align-top">
                  <td className="px-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-neutral-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {product.category} · Updated{" "}
                        {new Date(product.lastUpdated).toLocaleDateString()}
                      </p>
                      {product.tags?.length ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {product.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-md bg-neutral-100 px-2 py-1 text-[11px] font-medium text-neutral-600"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-2">
                      <span className="text-sm font-semibold text-neutral-900">
                        {product.stock} units
                      </span>
                      <span className={status.className}>{status.label}</span>
                      <span className="text-xs text-neutral-500">
                        Reorder at {product.reorderPoint} • Sold {product.sold}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-semibold text-neutral-900">
                        ${product.revenue.toLocaleString()}
                      </span>
                      <span className="text-xs text-neutral-500">
                        @ ${product.price.toLocaleString()} retail
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-semibold text-neutral-900">
                        ${product.profit.toLocaleString()}
                      </span>
                      <span className="text-xs text-neutral-500">
                        Cost ${product.cost.toLocaleString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-semibold text-neutral-900">
                      {(product.margin * 100).toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm font-semibold text-neutral-900">
                      ${product.inventoryValue.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <select
                          className="w-20 rounded-md border border-neutral-200 px-2 py-1 text-xs text-neutral-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                          value={quickSaleQty[product.id] ?? quickQuantities[0]}
                          onChange={(event) =>
                            setQuickSaleQty((prev) => ({
                              ...prev,
                              [product.id]: Number(event.target.value),
                            }))
                          }
                        >
                          {quickQuantities.map((qty) => (
                            <option key={qty} value={qty}>
                              -{qty}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="rounded-md bg-neutral-900 px-3 py-1 text-xs font-semibold text-white transition hover:bg-neutral-700"
                          onClick={() =>
                            onLogSale(
                              product.id,
                              quickSaleQty[product.id] ?? quickQuantities[0],
                            )
                          }
                        >
                          Log sale
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          className="w-20 rounded-md border border-neutral-200 px-2 py-1 text-xs text-neutral-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                          value={
                            quickRestockQty[product.id] ?? quickQuantities[1]
                          }
                          onChange={(event) =>
                            setQuickRestockQty((prev) => ({
                              ...prev,
                              [product.id]: Number(event.target.value),
                            }))
                          }
                        >
                          {quickQuantities.map((qty) => (
                            <option key={qty} value={qty}>
                              +{qty}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="rounded-md border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
                          onClick={() =>
                            onRestock(
                              product.id,
                              quickRestockQty[product.id] ?? quickQuantities[1],
                            )
                          }
                        >
                          Restock
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {products.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm text-neutral-500">
            No products match the current filters.
          </div>
        ) : null}
      </div>
    </section>
  );
}
