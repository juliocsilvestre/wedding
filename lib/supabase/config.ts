export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function isDevPreview(): boolean {
  return process.env.NODE_ENV === "development" && !isSupabaseConfigured();
}
