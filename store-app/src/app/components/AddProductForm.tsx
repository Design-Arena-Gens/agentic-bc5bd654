import type { Store } from "@/types";
import { FormEvent, useState } from "react";

type AddProductFormProps = {
  stores: Store[];
  defaultStoreId: string;
  onCreate: (product: {
    storeId: string;
    name: string;
    category: string;
    price: number;
    cost: number;
    stock: number;
    reorderPoint: number;
    tags: string[];
    supplier?: string;
  }) => void;
};

export function AddProductForm({
  stores,
  defaultStoreId,
  onCreate,
}: AddProductFormProps) {
  const [formState, setFormState] = useState({
    storeId: defaultStoreId,
    name: "",
    category: "",
    price: "",
    cost: "",
    stock: "",
    reorderPoint: "",
    supplier: "",
    tags: "",
  });

  const resetForm = () =>
    setFormState({
      storeId: defaultStoreId,
      name: "",
      category: "",
      price: "",
      cost: "",
      stock: "",
      reorderPoint: "",
      supplier: "",
      tags: "",
    });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.category.trim()) {
      return;
    }

    onCreate({
      storeId: formState.storeId,
      name: formState.name.trim(),
      category: formState.category.trim(),
      price: Number(formState.price || 0),
      cost: Number(formState.cost || 0),
      stock: Number(formState.stock || 0),
      reorderPoint: Number(formState.reorderPoint || 0),
      supplier: formState.supplier.trim() || undefined,
      tags: formState.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });
    resetForm();
  };

  return (
    <section className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50 p-6 shadow-sm">
      <header>
        <h2 className="text-lg font-semibold text-indigo-900">
          Add a new product
        </h2>
        <p className="mt-1 text-sm text-indigo-800/80">
          Capture key inventory details to start tracking performance instantly.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Store
          <select
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.storeId}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                storeId: event.target.value,
              }))
            }
          >
            {stores.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Product name
          <input
            required
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.name}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, name: event.target.value }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Category
          <input
            required
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.category}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                category: event.target.value,
              }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Supplier (optional)
          <input
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.supplier}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                supplier: event.target.value,
              }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Retail price ($)
          <input
            type="number"
            min="0"
            step="0.01"
            required
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.price}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, price: event.target.value }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Unit cost ($)
          <input
            type="number"
            min="0"
            step="0.01"
            required
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.cost}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, cost: event.target.value }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          On-hand stock
          <input
            type="number"
            min="0"
            required
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.stock}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, stock: event.target.value }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80">
          Reorder point
          <input
            type="number"
            min="0"
            required
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.reorderPoint}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                reorderPoint: event.target.value,
              }))
            }
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-indigo-900/80 md:col-span-2">
          Tags (comma separated)
          <input
            className="rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm text-indigo-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200"
            value={formState.tags}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, tags: event.target.value }))
            }
          />
        </label>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Create product
          </button>
        </div>
      </form>
    </section>
  );
}
