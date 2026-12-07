/*
 * INVENT UAE — runtime configuration
 * ----------------------------------
 * Paste your Supabase project values below (Supabase dashboard → Project Settings → API).
 *
 *   supabaseUrl      "Project URL", e.g. https://abcdefghijk.supabase.co
 *   supabaseAnonKey  the "publishable" key (or legacy "anon" key). It is SAFE to put in the browser:
 *                    Row Level Security in schema.sql decides what each user can read/write.
 *
 * NEVER paste the "service_role" / "secret" key here — it bypasses all security.
 *
 * Leave both empty to run the app in local demo mode (everything stays in the browser).
 */
window.INVENT_CONFIG = {
  supabaseUrl: "https://tjkxfhyctpbjqdsnqhxy.supabase.co",
  supabaseAnonKey: "sb_publishable_DxCgX0pAgjKv-0-DxjEeEA_1Q71jkt1",
  privacyUrl: "",         // optional: link to your privacy policy page, shown at sign-up
  aiAssistant: true       // real AI assistant (needs the "assistant" Edge Function + ANTHROPIC_API_KEY secret)
};
