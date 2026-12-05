import type { Product, CategoryId, DinLevel, StockStatus } from '@/data/catalog';
import type { ConsumableTab, ConsumableItem } from '@/data/consumables';

// ---- DB row types ----

export interface ProductRow {
  id: string;
  sku: string | null;
  name: string;
  brand: string;
  category: string;
  price_ht: number;
  original_price_ht: number | null;
  din_level: string | null;
  cut_type: string | null;
  particle_size: string | null;
  sheet_capacity: number;
  bin_volume: number;
  noise_level: number;
  dimensions: string | null;
  weight: number;
  options: string[];
  destructible_materials: string[];
  description: string | null;
  detailed_description: string | null;
  features: string[];
  optional_features: string[];
  image: string | null;
  images: string[];
  badge: string | null;
  promotion: boolean;
  in_stock: boolean;
  stock_count: number;
  stock_status: string | null;
  warranty: string | null;
}

export interface ConsumableRow {
  id: string;
  type: string;
  ref: string;
  name: string;
  spec_detail: string | null;
  photo_url: string | null;
  compatible_with: string[];
  cdt: string | null;
  price_ht: number;
}

export interface OrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  customer_company: string | null;
  shipping_address: string | null;
  items: Array<{ productId: string; name: string; brand: string; priceHT: number; quantity: number }>;
  total_ht: number;
  status: string;
  created_at: string;
}

// ---- Mappers: DB row → frontend model ----

const CONSUMABLE_TYPE_MAP: Record<string, ConsumableTab> = {
  Sac: 'sac',
  Lubrifiant: 'lubrifiant',
  Container: 'container',
  'Filtres & Fils': 'filtres',
};

const CONSUMABLE_TYPE_REVERSE_MAP: Record<ConsumableTab, string> = {
  sac: 'Sac',
  lubrifiant: 'Lubrifiant',
  container: 'Container',
  filtres: 'Filtres & Fils',
};

export function rowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    sku: row.sku ?? row.id,
    name: row.name,
    brand: row.brand,
    categoryId: row.category as CategoryId,
    dinLevel: (row.din_level ?? 'P-1') as DinLevel,
    capacitySheets: row.sheet_capacity,
    cutType: row.cut_type ?? '',
    binLiters: row.bin_volume,
    priceHT: Number(row.price_ht),
    originalPriceHT: row.original_price_ht != null ? Number(row.original_price_ht) : undefined,
    promotion: row.promotion,
    noiseLevelDb: row.noise_level,
    options: row.options ?? [],
    canDestroy: row.destructible_materials ?? [],
    description: row.description ?? '',
    detailedDescription: row.detailed_description ?? '',
    features: row.features ?? [],
    optionalFeatures: row.optional_features ?? [],
    particleSizeMm: row.particle_size ?? 'N/A',
    dimensionsCm: row.dimensions ?? '',
    weightKg: Number(row.weight),
    warranty: row.warranty ?? '2 ans',
    stockStatus: (row.stock_status ?? (row.in_stock ? 'En stock' : 'Sur commande')) as StockStatus,
    inStock: row.in_stock,
    stockCount: row.stock_count,
    imageQuery: '',
    image: row.image ?? '',
    images: row.images ?? [],
    badge: row.badge ?? undefined,
  };
}

export function productToRow(product: Product): Omit<ProductRow, 'created_at'> {
  return {
    id: product.id,
    sku: product.sku ?? product.id,
    name: product.name,
    brand: product.brand,
    category: product.categoryId,
    price_ht: product.priceHT,
    original_price_ht: product.originalPriceHT ?? null,
    din_level: product.dinLevel,
    cut_type: product.cutType,
    particle_size: product.particleSizeMm,
    sheet_capacity: product.capacitySheets,
    bin_volume: product.binLiters,
    noise_level: product.noiseLevelDb,
    dimensions: product.dimensionsCm,
    weight: product.weightKg,
    options: product.options,
    destructible_materials: product.canDestroy,
    description: product.description,
    detailed_description: product.detailedDescription,
    features: product.features,
    optional_features: product.optionalFeatures ?? [],
    image: product.image,
    images: product.images,
    badge: product.badge ?? null,
    promotion: product.promotion,
    in_stock: product.inStock,
    stock_count: product.stockCount,
    stock_status: product.stockStatus,
    warranty: product.warranty,
  };
}

export function rowToConsumableItem(row: ConsumableRow): ConsumableItem {
  return {
    ref: row.ref,
    name: row.name,
    image: row.photo_url ?? '',
    compatibleWith: row.compatible_with ?? [],
    conditionnement: row.cdt ?? '',
    priceHT: Number(row.price_ht),
    detail: row.spec_detail ?? '',
  };
}

export function rowToConsumableTab(row: ConsumableRow): ConsumableTab {
  return CONSUMABLE_TYPE_MAP[row.type] ?? 'sac';
}

export function consumableTabToType(tab: ConsumableTab): string {
  return CONSUMABLE_TYPE_REVERSE_MAP[tab];
}
