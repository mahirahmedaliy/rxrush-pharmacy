# Rx Rush Pharmacy

2D pharmacy simulator: 10 levels × 20 patients, 245 real product variants, quantity maths, interactions, pregnancy, injections, psychiatry and script checks.

- Static site — no build step. Deploy the folder as-is (Vercel: framework "Other").
- `config.js` holds the Supabase URL and anon key (safe in the browser; RLS protects data).
- `supabase/schema.sql` creates `profiles`, `progress` and `case_results` with row-level security.
- Progress saves to the device after every patient and syncs to Supabase when signed in.
