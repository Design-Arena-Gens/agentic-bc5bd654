export type Store = {
  id: string;
  name: string;
  manager: string;
  location: string;
};

export type Product = {
  id: string;
  storeId: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  reorderPoint: number;
  sold: number;
  lastUpdated: string;
  supplier?: string;
  tags?: string[];
};

export type InventoryActivityType = "sale" | "restock" | "new" | "adjustment";

export type InventoryActivity = {
  id: string;
  storeId: string;
  productId: string;
  type: InventoryActivityType;
  quantity: number;
  message: string;
  timestamp: string;
};

export type StockAlert = {
  id: string;
  productId: string;
  level: "critical" | "warning";
  message: string;
  storeId: string;
};
