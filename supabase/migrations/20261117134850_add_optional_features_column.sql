/*
# Add optional_features column to products table

1. Changes
- Add `optional_features` text[] column to `products` (array of optional characteristic strings).
- Default: empty array '{}'.
2. Security
- No RLS or policy changes. Existing grants on `products` still apply.
3. Notes
- This column stores optional product characteristics that don't fit in the standard spec table (e.g. "Capteur de proximité", "Écran LCD", "Connectivité réseau").
- Displayed in the "Options" tab of the product detail page.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS optional_features text[] DEFAULT '{}';
