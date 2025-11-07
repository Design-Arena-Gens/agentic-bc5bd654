"use client";

import { useMemo, useState } from "react";
import { ActivityTimeline } from "./components/ActivityTimeline";
import { AddProductForm } from "./components/AddProductForm";
import { AlertsPanel } from "./components/AlertsPanel";
import { CategoryPerformance } from "./components/CategoryPerformance";
import { ProductTable } from "./components/ProductTable";
import { StoreInsights } from "./components/StoreInsights";
import { StoreSwitcher } from "./components/StoreSwitcher";
import { SummaryCards } from "./components/SummaryCards";
import {
  initialActivities,
  initialAlerts,
  initialProducts,
  stores,
} from "@/data/seed";
import type { InventoryActivity, Product, StockAlert } from "@/types";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const createId = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(36)}`;

export default function Home() {
  const [selectedStoreId, setSelectedStoreId] = useState<string>(stores[0].id);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [activities, setActivities] =
    useState<InventoryActivity[]>(initialActivities);
  const [alerts, setAlerts] = useState<StockAlert[]>(initialAlerts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const store = useMemo(
    () => stores.find((entry) => entry.id === selectedStoreId) ?? stores[0],
    [selectedStoreId],
  );

  const storeProducts = useMemo(
    () => products.filter((product) => product.storeId === selectedStoreId),
    [products, selectedStoreId],
  );

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return storeProducts
      .filter((product) => {
        if (categoryFilter !== "all" && product.category !== categoryFilter) {
          return false;
        }
        if (!term) {
          return true;
        }
        return (
          product.name.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term) ||
          product.supplier?.toLowerCase().includes(term) ||
          product.tags?.some((tag) => tag.toLowerCase().includes(term))
        );
      })
      .sort((a, b) => b.sold * b.price - a.sold * a.price);
  }, [storeProducts, categoryFilter, search]);

  const categories = useMemo(() => {
    const unique = new Set(storeProducts.map((product) => product.category));
    return Array.from(unique).sort();
  }, [storeProducts]);

  const computedProducts = useMemo(() => {
    return filteredProducts.map((product) => {
      const revenue = product.sold * product.price;
      const profit = product.sold * (product.price - product.cost);
      const margin = revenue > 0 ? profit / revenue : 0;
      const inventoryValue = product.stock * product.cost;
      return { ...product, revenue, profit, margin, inventoryValue };
    });
  }, [filteredProducts]);

  const totalRevenue = useMemo(
    () =>
      storeProducts.reduce(
        (accumulator, product) => accumulator + product.sold * product.price,
        0,
      ),
    [storeProducts],
  );

  const totalProfit = useMemo(
    () =>
      storeProducts.reduce(
        (accumulator, product) =>
          accumulator + product.sold * (product.price - product.cost),
        0,
      ),
    [storeProducts],
  );

  const inventoryValue = useMemo(
    () =>
      storeProducts.reduce(
        (accumulator, product) => accumulator + product.stock * product.cost,
        0,
      ),
    [storeProducts],
  );

  const lowStockProducts = useMemo(
    () =>
      storeProducts.filter(
        (product) => product.stock === 0 || product.stock <= product.reorderPoint,
      ),
    [storeProducts],
  );

  const grossMargin =
    totalRevenue > 0 ? Math.max(totalProfit / totalRevenue, 0) : 0;

  const sellThrough = useMemo(() => {
    const soldUnits = storeProducts.reduce(
      (accumulator, product) => accumulator + product.sold,
      0,
    );
    const onHandUnits = storeProducts.reduce(
      (accumulator, product) => accumulator + product.stock,
      0,
    );
    const denominator = soldUnits + onHandUnits;
    if (denominator === 0) {
      return 0;
    }
    return soldUnits / denominator;
  }, [storeProducts]);

  const categoryPerformance = useMemo(() => {
    const metrics = new Map<
      string,
      { revenue: number; profit: number; category: string }
    >();
    storeProducts.forEach((product) => {
      const revenue = product.sold * product.price;
      const profit = product.sold * (product.price - product.cost);
      const existing = metrics.get(product.category);
      if (existing) {
        existing.revenue += revenue;
        existing.profit += profit;
      } else {
        metrics.set(product.category, {
          category: product.category,
          revenue,
          profit,
        });
      }
    });
    return Array.from(metrics.values()).sort(
      (a, b) => b.revenue - a.revenue,
    );
  }, [storeProducts]);

  const productLookup = useMemo(() => {
    const map: Record<string, Product> = {};
    products.forEach((product) => {
      map[product.id] = product;
    });
    return map;
  }, [products]);

  const storeActivities = useMemo(
    () =>
      activities
        .filter((activity) => activity.storeId === selectedStoreId)
        .sort(
          (a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
        )
        .slice(0, 8),
    [activities, selectedStoreId],
  );

  const storeAlerts = useMemo(
    () => alerts.filter((alert) => alert.storeId === selectedStoreId),
    [alerts, selectedStoreId],
  );

  const summaryMetrics = useMemo(
    () => [
      {
        id: "revenue",
        label: "Revenue (MTD)",
        value: formatCurrency(totalRevenue),
        delta: "+5.4% vs last month",
        sentiment: "up" as const,
        secondary: `${storeProducts.reduce(
          (accumulator, product) => accumulator + product.sold,
          0,
        )} units sold`,
      },
      {
        id: "profit",
        label: "Gross profit",
        value: formatCurrency(totalProfit),
        delta: "+2.1% margin lift",
        sentiment: totalProfit >= 0 ? ("up" as const) : ("down" as const),
        secondary: `Margin ${(grossMargin * 100).toFixed(1)}%`,
      },
      {
        id: "inventory",
        label: "Inventory value",
        value: formatCurrency(inventoryValue),
        delta: lowStockProducts.length
          ? `${lowStockProducts.length} products to review`
          : "Balanced coverage",
        sentiment: lowStockProducts.length ? ("down" as const) : ("neutral" as const),
        secondary: `On-hand ${
          storeProducts.reduce(
            (accumulator, product) => accumulator + product.stock,
            0,
          ) ?? 0
        } units`,
      },
      {
        id: "sell-through",
        label: "Sell-through rate",
        value: `${(sellThrough * 100).toFixed(1)}%`,
        delta: sellThrough > 0.5 ? "+ healthy velocity" : "Watch slow movers",
        sentiment: sellThrough > 0.5 ? ("up" as const) : ("neutral" as const),
        secondary:
          categoryPerformance[0]?.category &&
          `Lead category: ${categoryPerformance[0].category}`,
      },
    ],
    [
      totalRevenue,
      storeProducts,
      totalProfit,
      grossMargin,
      inventoryValue,
      lowStockProducts.length,
      sellThrough,
      categoryPerformance,
    ],
  );

  const topProduct = useMemo(() => {
    if (!storeProducts.length) {
      return null;
    }
    return [...storeProducts].sort(
      (a, b) => b.sold * (b.price - b.cost) - a.sold * (a.price - a.cost),
    )[0];
  }, [storeProducts]);

  const handleLogSale = (productId: string, quantity: number) => {
    if (quantity <= 0) return;
    setProducts((prev) =>
      prev.map((product) => {
        if (product.id !== productId) return product;
        const newStock = Math.max(product.stock - quantity, 0);
        const newSold = product.sold + quantity;
        return {
          ...product,
          stock: newStock,
          sold: newSold,
          lastUpdated: new Date().toISOString(),
        };
      }),
    );
    const product = productLookup[productId];
    setActivities((prev) => [
      {
        id: createId("activity"),
        productId,
        storeId: product?.storeId ?? selectedStoreId,
        type: "sale",
        quantity,
        message: `Logged sale of ${quantity} unit${quantity > 1 ? "s" : ""}.`,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);

    if (!product) {
      return;
    }
    if (product.stock - quantity <= product.reorderPoint) {
      setAlerts((prev) => {
        const alreadyAlerting = prev.some(
          (alert) =>
            alert.productId === productId && alert.storeId === product.storeId,
        );
        if (alreadyAlerting) {
          return prev;
        }
        return [
          {
            id: createId("alert"),
            productId,
            storeId: product.storeId,
            level: product.stock - quantity <= 0 ? "critical" : "warning",
            message:
              product.stock - quantity <= 0
                ? `${product.name} is out of stock. Prioritize restock.`
                : `${product.name} has hit the reorder point.`,
          },
          ...prev,
        ];
      });
    }
  };

  const handleRestock = (productId: string, quantity: number) => {
    if (quantity <= 0) return;
    const product = productLookup[productId];
    if (!product) return;
    const nextProduct: Product = {
      ...product,
      stock: product.stock + quantity,
      lastUpdated: new Date().toISOString(),
    };
    setProducts((prev) =>
      prev.map((entry) => (entry.id === productId ? nextProduct : entry)),
    );
    setActivities((prev) => [
      {
        id: createId("activity"),
        productId,
        storeId: product.storeId,
        type: "restock",
        quantity,
        message: `Restocked ${quantity} unit${quantity > 1 ? "s" : ""}.`,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
    setAlerts((prev) =>
      prev.filter(
        (alert) =>
          alert.productId !== productId || alert.storeId !== product.storeId,
      ),
    );
  };

  const handleCreateProduct = (payload: {
    storeId: string;
    name: string;
    category: string;
    price: number;
    cost: number;
    stock: number;
    reorderPoint: number;
    supplier?: string;
    tags: string[];
  }) => {
    const product: Product = {
      id: createId("prod"),
      storeId: payload.storeId,
      name: payload.name,
      category: payload.category,
      price: payload.price,
      cost: payload.cost,
      stock: payload.stock,
      reorderPoint: payload.reorderPoint,
      sold: 0,
      supplier: payload.supplier,
      tags: payload.tags,
      lastUpdated: new Date().toISOString(),
    };
    setProducts((prev) => [product, ...prev]);
    setActivities((prev) => [
      {
        id: createId("activity"),
        storeId: product.storeId,
        productId: product.id,
        type: "new",
        quantity: product.stock,
        message: `New product ${product.name} added to catalogue.`,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
    if (product.stock <= product.reorderPoint) {
      setAlerts((prev) => [
        {
          id: createId("alert"),
          productId: product.id,
          storeId: product.storeId,
          level: product.stock === 0 ? "critical" : "warning",
          message: `${product.name} was added near the reorder threshold.`,
        },
        ...prev,
      ]);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 py-10">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-16">
        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Retail Intelligence
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-neutral-900">
              Unified store performance console
            </h1>
            <p className="mt-1 max-w-xl text-sm text-neutral-500">
              Manage product catalogue health, monitor stock signals, and track
              profitability in real time across your storefront network.
            </p>
          </div>
          <StoreSwitcher
            stores={stores}
            selectedStoreId={selectedStoreId}
            onSelect={setSelectedStoreId}
          />
        </section>

        <SummaryCards metrics={summaryMetrics} />

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ProductTable
              products={computedProducts}
              categories={categories}
              search={search}
              category={categoryFilter}
              onSearch={setSearch}
              onCategoryChange={setCategoryFilter}
              onLogSale={handleLogSale}
              onRestock={handleRestock}
            />
          </div>
          <div className="flex flex-col gap-6">
            <AlertsPanel alerts={storeAlerts} products={productLookup} />
            <StoreInsights
              store={store}
              topProduct={topProduct}
              lowStockCount={storeAlerts.length}
              margin={grossMargin}
            />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <CategoryPerformance data={categoryPerformance} />
          <ActivityTimeline activities={storeActivities} products={productLookup} />
        </section>

        <AddProductForm
          stores={stores}
          defaultStoreId={selectedStoreId}
          onCreate={handleCreateProduct}
        />
      </main>
    </div>
  );
}
