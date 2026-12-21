/** Browser-safe Supabase project URL. Row reads are limited by RLS to status fields. */
export const SUPABASE_PUBLIC_URL = String(
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_SUPABASE_URL) ||
    "https://ywzylohuyppykhzfscnz.supabase.co",
).replace(/\/$/, "");

/**
 * Public anon key (not the service role). Used only to poll order_id + status.
 * Override with VITE_SUPABASE_ANON_KEY when rotating keys.
 */
export const SUPABASE_ANON_KEY = String(
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_SUPABASE_ANON_KEY) ||
    "REDACTED_SUPABASE_ANON_KEY",
).trim();
