import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { OPEN_CATALOG_GROUP } from "./constants";

const correctedKaroNames: Record<string, string> = {
  "JM-D-1": "JM-D1",
  "JM-D-6": "JM-D6",
  "JM-B-1": "JM-B1",
  "JM-B-6": "JM-B6",
  "JM-C-1": "JM-C1",
  "JM-C-6": "JM-C6",
  "JM-A-1": "JM-A1",
  "JM-A-6": "JM-A6",
  "XSJ-A-1": "XSJ-A1",
  "XSJ-A-5": "XSJ-A5",
};

const karoProductImages: Record<string, string> = {
  "JM-A1": "/images/karo-halı/jm-a1.jpg",
  "JM-A6": "/images/karo-halı/jm-a6.jpg",
  "JM-B1": "/images/karo-halı/jm-b1.jpg",
  "JM-B6": "/images/karo-halı/jm-b6.jpg",
  "JM-C1": "/images/karo-halı/jm-c1.jpg",
  "JM-C6": "/images/karo-halı/jm-c6.jpg",
  "JM-D1": "/images/karo-halı/jm-d1.jpg",
  "JM-D6": "/images/karo-halı/jm-d6.jpg",
  "XSJ-A1": "/images/karo-halı/xsj-a1.jpg",
  "XSJ-A5": "/images/karo-halı/xsj-a5.jpg",
};

const categoryImages: Record<string, string> = {
  "Karo Halı": "/images/categories/karo-halı.jpg",
  "Quality Senator": "/images/categories/quality-senator.jpg",
  "Quality Rainbow": "/images/categories/quality-rainbow.jpg",
  "Quality Hummer(Platinum)": "/images/categories/quality-hummer.jpg",
};

async function versionImageSources(
  sources: Iterable<string>,
): Promise<Map<string, string>> {
  const entries = await Promise.all(
    [...new Set(sources)].map(async (src) => {
      const filePath = path.join(
        process.cwd(),
        "public",
        ...src.split("/").filter(Boolean),
      );
      const contents = await readFile(filePath);
      const version = createHash("sha256")
        .update(contents)
        .digest("hex")
        .slice(0, 16);

      return [src, `${src}?v=${version}`] as const;
    }),
  );

  return new Map(entries);
}

export type CatalogProduct = {
  id: string;
  name: string;
  inStock: boolean;
  image?: string;
};

export type CatalogGroup = {
  name: string;
  products: CatalogProduct[];
  image?: string;
};

type StockRecord = {
  article: string;
  name: string;
  type: string;
  quantity: number;
};

function isStockRecord(value: unknown): value is StockRecord {
  if (!value || typeof value !== "object") return false;

  const record = value as Record<string, unknown>;
  return (
    typeof record.article === "string" &&
    typeof record.name === "string" &&
    typeof record.type === "string" &&
    typeof record.quantity === "number" &&
    Number.isFinite(record.quantity)
  );
}

export async function readCatalog(): Promise<CatalogGroup[]> {
  const filePath = path.join(process.cwd(), "data", "stock.json");
  const source = (await readFile(filePath, "utf8"))
    .replace(/^\uFEFF/, "")
    .replace(/(\d)\u00a0(?=\d)/g, "$1");

  let data: unknown;
  try {
    data = JSON.parse(source);
  } catch {
    throw new Error(
      "data/stock.json is invalid JSON after handling its BOM and numeric thousands separators.",
    );
  }

  if (!Array.isArray(data)) {
    throw new Error("data/stock.json must contain an array of stock records.");
  }

  const versionedImages = await versionImageSources(
    Object.values(karoProductImages),
  );
  const groups = new Map<
    string,
    Map<string, CatalogProduct>
  >();

  for (const [index, value] of data.entries()) {
    if (!isStockRecord(value)) {
      throw new Error(`Invalid stock record at index ${index} in data/stock.json.`);
    }

    const normalizedName = value.name.trim();
    const productKey = normalizedName;
    const displayName =
      value.type === OPEN_CATALOG_GROUP
        ? correctedKaroNames[normalizedName] ?? normalizedName
        : normalizedName;
    const imageSource =
      value.type === OPEN_CATALOG_GROUP
        ? karoProductImages[displayName]
        : undefined;
    const image = imageSource ? versionedImages.get(imageSource) : undefined;

    const products = groups.get(value.type) ?? new Map();
    const product = products.get(productKey);
    products.set(productKey, {
      id: createHash("sha256")
        .update(JSON.stringify([value.type, normalizedName]))
        .digest("hex"),
      name: product?.name ?? displayName,
      inStock: (product?.inStock ?? false) || value.quantity > 0,
      ...(image ? { image } : {}),
    });
    groups.set(value.type, products);
  }

  return [...groups].map(([name, products]) => ({
    name,
    products: [...products.values()],
    ...(categoryImages[name] ? { image: categoryImages[name] } : {}),
  }));
}