/*
# Create products, consumables, and orders tables

## Purpose
Migrate the storefront from localStorage to a live Supabase database so all
visitors see the same data in real time.

## 1. New Tables

### products
- id (text, primary key) — human-readable slug like "dahle-12-plus"
- sku (text) — manufacturer reference / internal SKU
- name (text, not null) — product display name
- brand (text, not null) — manufacturer brand
- category (text, not null) — one of: destructeurs, demagnetiseur, presse-a-balles, matelasseur
- price_ht (numeric, not null) — price excluding VAT in EUR
- original_price_ht (numeric, nullable) — pre-promotion price
- din_level (text) — DIN 66399 security level (P-1..P-7)
- cut_type (text) — coupe type
- particle_size (text) — particle dimensions
- sheet_capacity (int) — sheets per pass
- bin_volume (int) — bin capacity in litres
- noise_level (int) — noise level in dB
- dimensions (text) — L x P x H in cm
- weight (numeric) — weight in kg
- options (text[]) — feature flags array
- destructible_materials (text[]) — materials the machine can destroy
- description (text) — short description
- detailed_description (text) — long-form description
- features (text[]) — marketing feature bullets
- image (text) — primary image URL
- images (text[]) — up to 4 image URLs
- badge (text, nullable) — optional badge label
- promotion (boolean, default false) — on promotion?
- in_stock (boolean, default true)
- stock_count (int, default 0)
- warranty (text) — warranty text
- created_at (timestamptz, default now())

### consumables
- id (uuid, primary key, default gen_random_uuid())
- type (text, not null) — one of: Sac, Lubrifiant, Container, Filtres & Fils
- ref (text, not null) — unique reference
- name (text, not null)
- spec_detail (text) — litrage / mL / designation
- photo_url (text) — image URL
- compatible_with (text[]) — compatible machine names
- cdt (text) — conditionnement / packaging
- price_ht (numeric, not null) — price HT in EUR
- created_at (timestamptz, default now())

### orders
- id (uuid, primary key, default gen_random_uuid())
- order_number (text, not null, unique) — human-readable like "CMD-2026-001"
- customer_name (text, not null)
- customer_email (text, not null)
- customer_phone (text)
- customer_company (text, nullable)
- shipping_address (text, nullable)
- items (jsonb, not null) — array of {productId, name, brand, priceHT, quantity}
- total_ht (numeric, not null)
- status (text, not null, default 'En attente') — one of: En attente, En préparation, Expédiée, Livrée
- created_at (timestamptz, default now())

## 2. Security (RLS + Grants)
- This is a no-auth single-tenant storefront: anon-key frontend must read AND write.
- Enable RLS on all 3 tables.
- Grant SELECT, INSERT, UPDATE, DELETE to anon + authenticated on all 3 tables.
- Policies use USING(true) / WITH CHECK(true) because data is intentionally public/shared (no sign-in).

## 3. Indexes
- products: index on category for catalog filtering
- products: index on brand for brand filtering
- consumables: index on type for tab filtering
- consumables: unique constraint on ref
- orders: index on order_number
- orders: index on status
*/

-- ===================== PRODUCTS =====================
CREATE TABLE IF NOT EXISTS products (
  id text PRIMARY KEY,
  sku text,
  name text NOT NULL,
  brand text NOT NULL,
  category text NOT NULL,
  price_ht numeric NOT NULL DEFAULT 0,
  original_price_ht numeric,
  din_level text,
  cut_type text,
  particle_size text,
  sheet_capacity integer DEFAULT 0,
  bin_volume integer DEFAULT 0,
  noise_level integer DEFAULT 0,
  dimensions text,
  weight numeric DEFAULT 0,
  options text[] DEFAULT '{}',
  destructible_materials text[] DEFAULT '{}',
  description text,
  detailed_description text,
  features text[] DEFAULT '{}',
  image text,
  images text[] DEFAULT '{}',
  badge text,
  promotion boolean DEFAULT false,
  in_stock boolean DEFAULT true,
  stock_count integer DEFAULT 0,
  warranty text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON products TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_products" ON products;
CREATE POLICY "anon_select_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_products" ON products;
CREATE POLICY "anon_insert_products" ON products FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_products" ON products;
CREATE POLICY "anon_update_products" ON products FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_products" ON products;
CREATE POLICY "anon_delete_products" ON products FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);

-- ===================== CONSUMABLES =====================
CREATE TABLE IF NOT EXISTS consumables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL,
  ref text NOT NULL UNIQUE,
  name text NOT NULL,
  spec_detail text,
  photo_url text,
  compatible_with text[] DEFAULT '{}',
  cdt text,
  price_ht numeric NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consumables ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON consumables TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_consumables" ON consumables;
CREATE POLICY "anon_select_consumables" ON consumables FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_consumables" ON consumables;
CREATE POLICY "anon_insert_consumables" ON consumables FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_consumables" ON consumables;
CREATE POLICY "anon_update_consumables" ON consumables FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_consumables" ON consumables;
CREATE POLICY "anon_delete_consumables" ON consumables FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_consumables_type ON consumables(type);

-- ===================== ORDERS =====================
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text,
  customer_company text,
  shipping_address text,
  items jsonb NOT NULL DEFAULT '[]',
  total_ht numeric NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'En attente',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_orders" ON orders;
CREATE POLICY "anon_select_orders" ON orders FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders" ON orders FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_orders" ON orders;
CREATE POLICY "anon_update_orders" ON orders FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_orders" ON orders;
CREATE POLICY "anon_delete_orders" ON orders FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
