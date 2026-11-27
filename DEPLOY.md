# Panduan Deploy — HOGA B Monitoring (Vercel + Supabase)

File ini berisi langkah-langkah menyebarkan aplikasi HOGA B Action Plan &
Production Monitoring System ke Vercel dengan database Supabase dan autentikasi
Supabase Auth (session-based).

## 1. Persiapan Supabase

1. Buat akun di https://supabase.com dan buat project baru.
2. Buka **SQL Editor** di dashboard Supabase, salin isi file
   `supabase/schema.sql`, lalu jalankan (Run). Ini akan membuat tabel:
   - `profiles`
   - `sheet_3d_attachment` (dengan kolom `status`: Waiting Approval / In Progress / Done)
   - `sheet_attachment_monitoring`
   - `sheet_balance_hangtag`
   - `sheet_line_balancing`
   - `sheet_defect_monitoring`
   - `audit_logs`
3. Buka **Settings > API**, catat:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (rahasia, jangan bagikan)
4. Buka **Authentication > Settings**, pastikan:
   - Enable email signup/login.
   - Jika ingin verifikasi email, aktifkan "Enable email confirmations".

## 2. Persiapan Lokal

Salin `.env.example` menjadi `.env.local`:

```bash
cp .env.example .env.local
```

Isi `.env.local` dengan nilai Supabase dari langkah 1:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Install dependensi dan jalankan development:

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Halaman login akan muncul. Buat akun baru atau
masuk dengan email yang sudah terdaftar di Supabase Auth.

## 3. Deploy ke Vercel

### Opsi A: Vercel CLI (cepat)

```bash
npm i -g vercel
vercel login
vercel
```

Saat vercel bertanya environment variables, tambahkan:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL` (contoh: `https://your-app.vercel.app`)

### Opsi B: Vercel Dashboard (GitHub)

1. Push kode ini ke repositori GitHub.
2. Buka https://vercel.com dan pilih **Add New Project**.
3. Impor repositori HOGA B monitoring.
4. Di **Environment Variables**, tambahkan variabel yang sama seperti `.env.local`.
5. Klik **Deploy**.

## 4. Fitur Utama

| Fitur | Keterangan |
|-------|------------|
| Login / Register | Supabase Auth dengan session disimpan di browser |
| Dashboard | Ringkasan KPI semua sheet |
| 3D Attachment | Status **Waiting Approval**, **In Progress**, **Done** |
| Attachment Monitoring | Pre-layout vs Actual, opini teknisi |
| Balance Hangtag | Order QTY, Output, Balance otomatis |
| Line Balancing | Bottleneck & corrective action |
| Defect Monitoring | QC in-line per proses |
| Export CSV | Unduh data setiap sheet |
| Row Level Security | Setiap tabel dilindungi RLS Supabase |

## 5. Struktur Folder

```
supabase/schema.sql        → Skema SQL Supabase
pages/index.js             → Dashboard
pages/login.js             → Login & Register
pages/sheets/[sheet].js    → Halaman tiap sheet (dinamis)
pages/api/sheets/[sheet].js→ API CRUD via Supabase server client
components/*.js            → Sidebar, Header, Tabel, Modal, Toast, dll.
lib/sheets.js              → Konfigurasi semua sheet & field
lib/supabaseClient.js      → Supabase client browser
lib/supabaseServer.js      → Supabase client server (service role)
hooks/useAuth.js           → Hook autentikasi
styles/globals.css         → Tailwind & custom styles
.env.example               → Contoh variabel lingkungan
vercel.json                → Konfigurasi Vercel
```

## 6. Catatan Penting

- Data tidak lagi disimpan di `localStorage`, melainkan di Supabase PostgreSQL.
- Setiap perubahan data dicatat otomatis pada kolom `created_at` / `updated_at`.
- Kolom `status` pada `sheet_3d_attachment` hanya menerima nilai:
  `Waiting Approval`, `In Progress`, atau `Done`.
- Jika ingin sinkronisasi dengan Google Sheets, gunakan Apps Script yang
  tersedia di file HTML lama dan panggil URL-nya secara manual dari halaman
  sinkronisasi.

Selamat menggunakan HOGA B Monitoring versi Vercel + Supabase.
PT HOGA — Industrial Engineering.
