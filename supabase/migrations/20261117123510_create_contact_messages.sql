/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key)
  - `type` (text: 'contact' or 'devis')
  - `name` (text, sender's full name)
  - `email` (text, sender's email)
  - `phone` (text, optional phone)
  - `company` (text, optional company name)
  - `message` (text, the message body)
  - `product_id` (text, optional — references products.id for devis requests)
  - `product_name` (text, optional — denormalized product name for devis)
  - `product_image` (text, optional — denormalized product image URL for devis)
  - `status` (text: 'nouveau', 'lu', 'traite' — default 'nouveau')
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `contact_messages`.
- Grant SELECT, INSERT, UPDATE, DELETE to `anon, authenticated` (no-auth storefront app: anon submits, admin reads).
- 4 separate policies (one per CRUD verb), all public since the storefront has no sign-in.
3. Notes
- This is a single-tenant app (no user accounts). Anyone visiting the site can submit a contact or devis message.
- The admin interface reads these messages. The storefront inserts new messages.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL DEFAULT 'contact' CHECK (type IN ('contact', 'devis')),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  message text NOT NULL,
  product_id text,
  product_name text,
  product_image text,
  status text NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau', 'lu', 'traite')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_messages" ON contact_messages;
CREATE POLICY "anon_select_messages" ON contact_messages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_messages" ON contact_messages;
CREATE POLICY "anon_insert_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_messages" ON contact_messages;
CREATE POLICY "anon_update_messages" ON contact_messages FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_messages" ON contact_messages;
CREATE POLICY "anon_delete_messages" ON contact_messages FOR DELETE
  TO anon, authenticated USING (true);
