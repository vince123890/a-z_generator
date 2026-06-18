# Product A-Z Generator

Aplikasi web untuk mengubah ide produk menjadi strategi marketing lengkap
(positioning, copywriting, landing page, pricing, SEO, dan ide promosi)
menggunakan AI (Gemini).

## Cara Setup (tanpa coding)

### 1. Buat project Supabase (gratis)

1. Daftar/login di [supabase.com](https://supabase.com) dan buat project baru.
2. Di dashboard project, buka **Project Settings > API**. Catat:
   - `Project URL`
   - `anon public` key
3. Buka **SQL Editor**, buat query baru, paste isi file
   [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql), lalu jalankan (Run).
   Ini akan membuat tabel `products` beserta aturan keamanannya.

### 2. Buat API key Gemini (gratis)

1. Buka [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).
2. Login dengan akun Google, klik **Create API Key**, lalu copy key tersebut.

### 3. Isi environment variables

1. Copy file `.env.local.example` menjadi `.env.local`.
2. Isi tiga nilainya dengan data dari langkah 1 dan 2:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
GEMINI_API_KEY=...
```

### 4. Jalankan secara lokal (opsional, untuk coba dulu)

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000), daftar akun, dan coba buat produk pertama.

### 5. Deploy ke Vercel

1. Push project ini ke repository GitHub.
2. Di [vercel.com](https://vercel.com), klik **Add New > Project**, pilih repo ini.
3. Saat konfigurasi, tambahkan **Environment Variables** yang sama seperti di `.env.local`
   (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `GEMINI_API_KEY`).
4. Klik **Deploy**. Setelah selesai, aplikasi bisa diakses lewat URL yang diberikan Vercel.

## Cara Pakai

1. Daftar/login.
2. Klik **+ Produk Baru**.
3. Pilih apakah sudah punya ide produk atau belum:
   - **Sudah punya ide**: tulis ide produkmu, lalu klik **Generate Strategi A-Z**.
   - **Belum punya ide**: ceritakan minat/niche-mu, AI akan mengusulkan 5 ide produk untuk dipilih.
4. Hasil strategi (positioning, copywriting, landing page, pricing, SEO, promosi) akan tampil
   dan otomatis tersimpan di dashboard. Bisa di-copy sebagai Markdown lewat tombol di pojok atas.
