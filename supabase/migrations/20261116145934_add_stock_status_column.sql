/*
# Add stock_status column to products table

1. Changes
- Add `stock_status` text column to `products` with CHECK constraint limiting to three values: "En stock", "Sur commande", "Rupture".
- Default value: "En stock".
- Backfill existing rows: rows with `in_stock = true` → "En stock", `in_stock = false` → "Sur commande".
2. Security
- No RLS or policy changes. Existing grants on `products` still apply.
3. Notes
- `in_stock` and `stock_count` columns are kept for backward compatibility but the app will use `stock_status` going forward.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS stock_status text NOT NULL DEFAULT 'En stock'
  CHECK (stock_status IN ('En stock', 'Sur commande', 'Rupture'));

-- Backfill from existing in_stock column
UPDATE products SET stock_status = CASE
  WHEN in_stock = true THEN 'En stock'
  WHEN in_stock = false THEN 'Sur commande'
  ELSE 'En stock'
END
WHERE stock_status IS NULL OR stock_status = '';
