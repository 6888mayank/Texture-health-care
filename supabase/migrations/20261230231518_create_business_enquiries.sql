/*
# Create business_enquiries table for MTDP website

1. Purpose
- Stores submissions from the "Business Enquiry" contact form on the Maa Tapti Dairy Products marketing site.
- The site is a single-tenant, no-login marketing page: any visitor may submit an enquiry.

2. New Tables
- `business_enquiries`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - person submitting the enquiry
  - `business_name` (text, nullable) - visitor's business (optional)
  - `phone` (text, not null) - contact phone number
  - `email` (text, nullable) - contact email (optional)
  - `product_requirement` (text, not null) - which dairy products they need
  - `message` (text, nullable) - free-form message
  - `created_at` (timestamptz, default now())

3. Security
- Enable Row Level Security on `business_enquiries`.
- No SELECT policy: visitors can only INSERT (they can read back nothing, protecting other visitors' data).
- INSERT policy scoped to `anon, authenticated` since the site has no sign-in.
- Grant INSERT only on the writable columns (not `id`, not `created_at`) so submissions cannot tamper with them.

4. Notes
- Site owners read enquiries via the Supabase dashboard or service role; public read access is intentionally not granted.
*/

CREATE TABLE IF NOT EXISTS business_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  business_name text,
  phone text NOT NULL,
  email text,
  product_requirement text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE business_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, business_name, phone, email, product_requirement, message)
  ON business_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit enquiries" ON business_enquiries;
CREATE POLICY "Public can submit enquiries"
ON business_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);