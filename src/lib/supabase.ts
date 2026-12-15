import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const supabaseAnonKey = import.meta.env["VITE_SUPABASE_ANON_KEY"] as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Configurația Supabase lipsește. Completează VITE_SUPABASE_URL și VITE_SUPABASE_ANON_KEY în .env.local.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export const CAR_IMAGES_BUCKET = "car-images";

export function carImageUrl(storagePath: string): string {
  return supabase.storage.from(CAR_IMAGES_BUCKET).getPublicUrl(storagePath).data.publicUrl;
}
