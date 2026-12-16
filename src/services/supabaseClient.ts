import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as
  | string
  | undefined;

function isValidConfig(url?: string, key?: string): boolean {
  if (!url || !key) return false;
  if (url.includes('your-project-id') || key.includes('your-supabase-anon-key')) {
    return false;
  }
  return url.startsWith('http://') || url.startsWith('https://');
}

export const supabase: SupabaseClient | null = isValidConfig(
  supabaseUrl,
  supabaseAnonKey,
)
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

export function isSupabaseConfigured(): boolean {
  return supabase !== null;
}
