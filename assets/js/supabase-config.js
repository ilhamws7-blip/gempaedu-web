/* =========================================================
   GempaEdu — Konfigurasi Supabase (PostgreSQL)
   ---------------------------------------------------------
   Cara mengisi:
   1. Buat project di https://supabase.com
   2. Dashboard → Project Settings → API
      - Salin "Project URL"  → isi di bawah (url)
      - Salin "anon public"  → isi di bawah (anonKey)
   3. Jalankan supabase/schema.sql di SQL Editor
   4. Buat user admin di Authentication → Users
   5. Ubah `enabled` menjadi true
   ---------------------------------------------------------
   Jika `enabled` false / kosong, situs tetap jalan
   memakai mode demo localStorage (offline).
   ========================================================= */
window.GEMPA_SUPABASE = {
  url: "",
  anonKey: "",
  enabled: false
};
