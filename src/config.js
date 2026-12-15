// Konfigurasi Supabase untuk TipeData (Mulmet)
// Ambil Project URL & anon/publishable key dari:
// Supabase Dashboard -> Project Settings -> API
// Catatan: JANGAN pernah menaruh service_role key di frontend!

const SUPABASE_URL = 'https://mxuygyyfahthxshmgyfy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_FvpEup7nCwzBGk9aSX6noQ_Q8ywbMDe';

const isSupabaseConfigured =
  SUPABASE_URL !== 'https://mxuygyyfahthxshmgyfy.supabase.co' &&
  SUPABASE_ANON_KEY !== 'sb_publishable_FvpEup7nCwzBGk9aSX6noQ_Q8ywbMDe' &&
  Boolean(window.supabase?.createClient);

if (!window.supabase?.createClient) {
  console.warn('[Supabase] SDK @supabase/supabase-js belum dimuat di app.html.');
} else if (!isSupabaseConfigured) {
  console.warn('[Supabase] Isi SUPABASE_URL dan SUPABASE_ANON_KEY di src/config.js.');
}

window.sb = isSupabaseConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;
