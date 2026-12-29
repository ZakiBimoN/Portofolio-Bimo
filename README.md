# Cara menjalankan
1. Pasang Docker Desktop, lalu buka sampai statusnya running.
2. Buat akun di supabase.com, lalu pilih New project.
3. Di Supabase: SQL Editor, tempel isi supabase/schema.sql, klik Run.
4. Ambil Project URL dan anon key (Project Settings, bagian API / API Keys).
5. Isi .env.local dengan dua nilai itu.
6. Ganti kontak di lib/profile.js. Taruh cv.pdf di folder public.
7. Di folder proyek: docker compose up --build
8. Buka http://localhost:3000. Berhenti: Ctrl+C, lalu docker compose down

# Deploy ke Vercel
1. Push ke GitHub (.env.local tidak ikut ter-upload).
2. Di Vercel: Add New, Project, pilih repo.
3. Tambahkan NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di Environment Variables.
4. Klik Deploy.
