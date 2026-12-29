import { createClient } from "@supabase/supabase-js";

// The publishable key is designed for browser use; database access is protected by RLS.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://ivqhwrmitjwxzmchofii.supabase.co";
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_Xd6zoiORapEfp_DM0ieOmQ_zvN3PYi6";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
