import fs from "fs";
import path from "path";

export type ProductStatus = "IDEA" | "DEVELOPING" | "ACTIVE" | "PAUSED" | "ENDED" | "ABANDONED";

export type ProductCategory = "APP" | "SITE" | "MCP" | "EXTENSION" | "LIBRARY" | "TOOL" | "NOTES" | "SAMPLE";

export type ImageDevice = "pc" | "mobile" | "other";

export interface ProductImage {
  src: string;
  alt: string;
  device: ImageDevice;
  thumbnail: boolean;
}

export interface StatusChange {
  from: ProductStatus | null;
  to: ProductStatus | null;
  /** YYYY-MM-DD */
  at: string;
  note?: string;
}

export interface Product {
  schemaVersion: 1;
  id: string;
  name: string;
  description: string;
  longDescription: string | null;
  category: ProductCategory;
  status: ProductStatus | null;
  /** 新しい順 */
  statusHistory: StatusChange[];
  stacks: string[];
  repositoryUrl: string | null;
  productUrl: string | null;
  /** YYYY-MM-DD */
  startedAt: string | null;
  /** YYYY-MM-DD */
  releasedAt: string | null;
  themeColor: string | null;
  /** 例: /products/<id>/icon.png */
  icon: string | null;
  images: ProductImage[];
  order: number;
}

const PRODUCTS_DIR = path.join(process.cwd(), "content/products");

let cache: Product[] | null = null;

function readProducts(): Product[] {
  if (cache) return cache;
  const files = fs.readdirSync(PRODUCTS_DIR).filter((f) => f.endsWith(".json"));
  const products = files.map((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, file), "utf8")) as Product;
    if (data.schemaVersion !== 1) {
      throw new Error(`content/products/${file}: 未対応の schemaVersion です（${String(data.schemaVersion)}）`);
    }
    return data;
  });
  products.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  cache = products;
  return products;
}

export function getProducts(): Product[] {
  return readProducts();
}

export function getProduct(id: string): Product | undefined {
  return readProducts().find((p) => p.id === id);
}

/** 更新順の並び替えに使う日付。どちらも無ければ null */
export function getUpdatedAt(product: Pick<Product, "releasedAt" | "startedAt">): string | null {
  return product.releasedAt ?? product.startedAt;
}
