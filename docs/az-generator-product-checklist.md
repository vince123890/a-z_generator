# A-Z Generator — Checklist Perbaikan Produk
### Berdasarkan: Council Session + PPCF Stage 4 + Marketing Skills
### Payment Method: Transfer Manual + Attachment

---

## Gambaran Kebutuhan

Produk A-Z Generator sudah jadi secara core (AI generation, Product Council, output strategi).
Yang perlu dibangun sekarang adalah **layer monetisasi dan akses** — sistem yang memungkinkan
pengguna membayar, mendapat akses, dan kehilangan akses ketika tidak bayar lagi.

Dokumen ini membagi kebutuhan menjadi 4 area:

```
1. Payment Flow       → Bagaimana user membayar (transfer + attachment)
2. Pricing Structure  → Tier, kuota, close access, billing per bulan
3. Access Management  → Siapa yang boleh akses apa dan kapan
4. Onboarding Flow    → Apa yang terjadi setelah user pertama kali masuk
```

---

## AREA 1 — Payment Flow (Transfer Manual + Attachment)

### Alur Pembayaran yang Dibutuhkan

```
User pilih tier → Halaman instruksi transfer → User kirim bukti transfer
→ Admin verifikasi → Akses diaktifkan → Notifikasi ke user
```

### Komponen yang Harus Dibangun

#### 1.1 · Halaman Pilih Tier
- [ ] Tampilkan 3 tier dengan perbandingan fitur jelas (Starter / Pro / Business)
- [ ] Tambahkan kolom **Close Access** — terlihat jelas kapan akses berakhir jika tidak renewal
- [ ] Tombol "Pilih Paket" untuk masing-masing tier
- [ ] Toggle bulanan / tahunan (opsional di fase awal, bisa ditambah nanti)

#### 1.2 · Halaman Instruksi Transfer
Muncul setelah user klik "Pilih Paket". Harus memuat:
- [ ] Nominal yang harus ditransfer (harga tier yang dipilih)
- [ ] Nomor rekening tujuan + nama pemilik rekening
- [ ] Kode unik per transaksi (contoh: `AZ-2406-0012`) — untuk identifikasi manual
  > Kode ini ditampilkan di halaman dan dikirim via email ke user.
  > User wajib cantumkan kode ini di berita transfer atau caption attachment.
- [ ] Batas waktu pembayaran: **1×24 jam** sejak order dibuat
- [ ] Instruksi upload bukti: format file (JPG/PNG/PDF), ukuran maksimal
- [ ] Form upload attachment di halaman yang sama

#### 1.3 · Form Upload Bukti Transfer
- [ ] Field: upload file (drag & drop atau klik)
- [ ] Field: nama lengkap pengirim (sesuai rekening)
- [ ] Field: bank asal transfer
- [ ] Field: tanggal & jam transfer
- [ ] Tombol submit
- [ ] Konfirmasi otomatis: "Bukti pembayaran kamu sudah kami terima.
  Akses akan diaktifkan dalam 1×24 jam kerja."

#### 1.4 · Dashboard Admin — Verifikasi Pembayaran
- [ ] List semua order masuk dengan status: `Pending` / `Verified` / `Rejected` / `Expired`
- [ ] Tampilkan: nama user, tier dipilih, nominal, kode unik, tanggal order, file attachment
- [ ] Tombol aksi: **Verifikasi** (aktifkan akses) / **Tolak** (kirim notifikasi alasan)
- [ ] Filter: by status, by tanggal, by tier
- [ ] Catatan internal (untuk admin): kolom notes per transaksi

#### 1.5 · Notifikasi ke User
- [ ] **Email: Pembayaran Diterima** — terkirim otomatis setelah admin klik Verifikasi
  - Isi: konfirmasi tier aktif, tanggal mulai, tanggal close access, link masuk ke dashboard
- [ ] **Email: Pembayaran Ditolak** — jika bukti tidak valid
  - Isi: alasan penolakan, instruksi upload ulang, link ke halaman pembayaran
- [ ] **Email: Order Expired** — jika 24 jam belum ada pembayaran
  - Isi: order otomatis dibatalkan, link untuk order ulang

---

## AREA 2 — Pricing Structure

### Tier & Kuota

| | Starter | Pro | Business |
|---|---|---|---|
| **Harga/bulan** | Rp 99.000 | Rp 299.000 | Rp 599.000 |
| **Ide produk/bulan** | 5 | 20 | Unlimited |
| **Modul output** | Positioning, Copywriting, Pricing | Full (+ SEO, Landing Page, Promosi) | Full |
| **Product Council** | Basic (1 profil) | Mendalam (up to 3 profil) | Advanced (unlimited profil) |
| **Export output** | PDF saja | PDF + copy text | PDF + copy text + API (fase lanjut) |
| **Support** | Email (response 3 hari kerja) | Prioritas (response 1 hari kerja) | Premium (response same day) |
| **Kolaborasi tim** | ❌ | ❌ | ✅ (up to 5 seat) |
| **Close access** | Hari ke-31 sejak aktivasi | Hari ke-31 sejak aktivasi | Hari ke-31 sejak aktivasi |

### Close Access — Definisi & Mekanisme

**Close access** = akses ke fitur generator dinonaktifkan secara otomatis
pada hari ke-31 sejak tanggal aktivasi, jika user tidak melakukan renewal.

**Yang masih bisa diakses setelah close access:**
- [ ] Dashboard tetap bisa dibuka (tidak di-lock total)
- [ ] Riwayat output strategi yang sudah pernah di-generate masih bisa dibaca
- [ ] Tombol "Generate" dinonaktifkan — muncul prompt upgrade
- [ ] Profil Product Council tetap tersimpan (tidak dihapus)

**Yang tidak bisa diakses setelah close access:**
- [ ] Generate strategi baru
- [ ] Edit atau regenerate output lama
- [ ] Export dalam format baru

**Tujuan close access (bukan hard lock):**
User tidak kehilangan data → tidak ada alasan untuk tidak kembali.
Mereka hanya tidak bisa generate baru → insentif jelas untuk renewal.

### Reminder Renewal (Email Sequence — sebelum close access)

| Waktu | Subject | Isi |
|---|---|---|
| H-7 | "Akses kamu berakhir 7 hari lagi" | Ringkasan penggunaan bulan ini + tombol renewal |
| H-3 | "3 hari lagi akses Pro kamu tutup" | Highlight output terbaik yang pernah di-generate + tombol renewal |
| H-1 | "Besok akses kamu berakhir — renewal sekarang" | Urgency + instruksi transfer langsung |
| H+0 (hari close) | "Akses kamu sudah ditutup sementara" | Penjelasan apa yang masih bisa diakses + link renewal |
| H+3 | "Masih ada ide yang belum dieksekusi?" | Soft re-engagement + tawaran lanjut |
| H+7 | "Terakhir: riwayat strategimu masih menunggu" | Final push sebelum silent period |

> **Catatan:** Email H+3 dan H+7 adalah win-back sequence.
> Setelah H+7 tidak ada email lagi kecuali user sign up ulang.

### Ketentuan Renewal

- [ ] Renewal = bayar ulang via transfer + upload bukti (alur sama dengan pertama)
- [ ] Harga renewal sama dengan harga tier aktif (tidak ada penalti)
- [ ] Jika user upgrade tier saat renewal → bayar selisih harga tier baru
- [ ] Jika user downgrade tier saat renewal → berlaku mulai periode baru
- [ ] Tidak ada pro-rate di fase awal (billing sederhana: bayar per siklus bulanan penuh)

### Masa Percobaan / Beta Access

- [ ] Beta user (dari BETA-01 di value ladder) mendapat akses **30 hari gratis tier Pro**
- [ ] Di hari ke-25 muncul notifikasi in-app: "Akses beta kamu berakhir 5 hari lagi"
- [ ] Di hari ke-30 akses berubah ke mode close access
- [ ] Email sequence beta expiry mirip dengan renewal reminder di atas

---

## AREA 3 — Access Management

### Status Akun & Transisi

```
[Baru Daftar] → Pending Payment
      ↓ (setelah admin verifikasi)
[Active] → bisa generate, semua fitur tier berjalan
      ↓ (H-7 sebelum habis)
[Active — Near Expiry] → muncul banner reminder di dashboard
      ↓ (jika tidak renewal)
[Close Access] → bisa baca riwayat, tidak bisa generate
      ↓ (jika renewal)
[Active] → kembali normal
      ↓ (jika 60 hari tidak renewal)
[Dormant] → akun tetap ada, data tersimpan, tapi tidak tampil di list aktif admin
```

### Yang Harus Dibangun di Sisi Teknis

#### 3.1 · Tabel Database User (tambahan field)

```
users
├── id
├── email
├── name
├── tier: starter | pro | business | beta | none
├── status: pending | active | close_access | dormant
├── activated_at: timestamp
├── expires_at: timestamp  ← close access date
├── last_renewed_at: timestamp
└── beta_user: boolean
```

#### 3.2 · Middleware / Guard di Setiap Request Generate

```
Setiap kali user klik "Generate Strategi":
  1. Cek status === 'active'
  2. Cek expires_at > sekarang
  3. Cek kuota tersisa (ide_used < kuota_tier)
  → Jika semua lolos: proses generate
  → Jika gagal salah satu: tampilkan paywall yang sesuai
```

#### 3.3 · Kuota Tracking

```
usage_log
├── id
├── user_id
├── generated_at: timestamp
├── tier_at_time: starter | pro | business
└── product_idea_title: string (untuk riwayat)

Query kuota tersisa:
  COUNT(usage_log WHERE user_id = X AND generated_at >= aktivasi_bulan_ini)
```

#### 3.4 · Cron Job Harian

- [ ] Jalankan setiap pukul 00.01 WIB
- [ ] Cek semua user dengan `expires_at <= hari ini`
- [ ] Update status dari `active` ke `close_access`
- [ ] Trigger email "Akses kamu sudah ditutup sementara" (H+0)
- [ ] Cek user `close_access` selama > 60 hari → update ke `dormant`

#### 3.5 · Banner In-App (Near Expiry)

Tampil di semua halaman dashboard jika `expires_at <= 7 hari lagi`:

```
┌────────────────────────────────────────────────────────┐
│ ⚠️  Akses Pro kamu berakhir [tanggal]. Renewal sekarang │
│     untuk tetap bisa generate strategi baru.           │
│                              [Renewal Sekarang]  [✕]   │
└────────────────────────────────────────────────────────┘
```

#### 3.6 · Paywall In-App (saat Close Access)

Tampil menggantikan tombol "Generate Strategi":

```
┌────────────────────────────────────────────────────────┐
│  🔒  Akses kamu sudah berakhir                         │
│                                                        │
│  Riwayat strategimu masih tersimpan dan bisa dibaca.   │
│  Untuk generate strategi baru, lakukan renewal.        │
│                                                        │
│  Starter Rp 99rb/bln  Pro Rp 299rb/bln  Biz Rp 599rb  │
│                                                        │
│              [Renewal Sekarang]                        │
└────────────────────────────────────────────────────────┘
```

---

## AREA 4 — Onboarding Flow (Setelah Akses Diaktifkan)

### Alur Onboarding Pertama

```
Email aktivasi diterima
  → User klik link masuk
  → Halaman Welcome (sekali tampil)
  → Setup Profil Product Council
  → Input ide produk pertama
  → Generate → lihat output
  → (Aha moment tercapai)
```

### Halaman Welcome (First Login Only)

- [ ] Muncul hanya 1 kali — setelah itu tidak tampil lagi
- [ ] Isi: "Selamat datang [nama]! Akses [tier] kamu aktif sampai [tanggal]."
- [ ] 3 langkah singkat yang harus dilakukan:
  1. Lengkapi profil Product Council (5 menit)
  2. Masukkan ide produk pertama
  3. Generate dan lihat strategi lengkapnya
- [ ] Tombol: "Mulai Sekarang →"

### Setup Profil Product Council (Onboarding Checklist)

- [ ] Progress bar: 0% → 100%
- [ ] 4 pertanyaan singkat (bisa dilewati, bisa diisi nanti):
  1. Skill utama kamu (dropdown + free text)
  2. Kapasitas waktu per minggu (pilihan: < 5 jam / 5–15 jam / > 15 jam)
  3. Modal yang siap dialokasikan (pilihan: < Rp 500rb / Rp 500rb–2jt / > Rp 2jt)
  4. Platform distribusi yang sudah punya audiens (multi-select + "belum ada")
- [ ] Bisa di-edit kapan saja dari halaman profil
- [ ] Jika dilewati: muncul reminder di dashboard "Profil Council belum lengkap →
  output strategi belum personal"

### Aha Moment Target

> User berhasil generate output strategi pertama dan melihat hasilnya lengkap.

- [ ] Setelah generate pertama: tampilkan micro-celebration
  ("Strategi pertama kamu sudah jadi! 🎉")
- [ ] Prompt: "Simpan sebagai PDF" atau "Generate untuk ide lain"
- [ ] Kirim email otomatis: "Strategi pertama kamu sudah siap" + ringkasan output

---

## Ringkasan Prioritas Pembangunan

| Prioritas | Area | Item | Estimasi Effort |
|---|---|---|---|
| 🔴 P0 | Payment | Halaman instruksi transfer + form upload | 2–3 hari |
| 🔴 P0 | Payment | Dashboard admin verifikasi | 2–3 hari |
| 🔴 P0 | Payment | Email notifikasi: verified / rejected / expired | 1 hari |
| 🔴 P0 | Pricing | Halaman tier dengan kolom close access | 1 hari |
| 🔴 P0 | Access | Field expires_at + status di database | 1 hari |
| 🔴 P0 | Access | Guard middleware di setiap request generate | 1 hari |
| 🟡 P1 | Access | Cron job harian update status | 1 hari |
| 🟡 P1 | Access | Banner near-expiry di dashboard | 1 hari |
| 🟡 P1 | Access | Paywall in-app saat close access | 1 hari |
| 🟡 P1 | Pricing | Email sequence renewal reminder (7 email) | 2 hari |
| 🟡 P1 | Access | Kuota tracking per user per bulan | 1 hari |
| 🟢 P2 | Onboarding | Halaman welcome (first login only) | 1 hari |
| 🟢 P2 | Onboarding | Setup profil Product Council (checklist) | 2 hari |
| 🟢 P2 | Onboarding | Aha moment: micro-celebration + email | 1 hari |
| 🟢 P2 | Pricing | Beta access path (30 hari gratis Pro) | 1 hari |

**Total estimasi P0:** ~9–10 hari kerja
**Total estimasi P0 + P1:** ~16–18 hari kerja
**Total estimasi semua:** ~19–22 hari kerja

> Dengan alokasi 10–15 jam/minggu, P0 bisa selesai dalam **2–3 minggu**.
> P0 + P1 selesai dalam **4–5 minggu** — sudah cukup untuk mulai distribusi.

---

## Catatan Teknis — Transfer Manual

Karena tidak menggunakan payment gateway otomatis, beberapa hal perlu
dijaga secara manual di fase awal:

- **Kode unik per transaksi** wajib ada — ini satu-satunya cara membedakan
  transfer masuk yang jumlahnya sama dari user berbeda
- **SLA verifikasi 1×24 jam** harus dikomunikasikan dengan jelas ke user
  di halaman payment — jangan biarkan user menunggu tanpa ekspektasi waktu
- **Backup: WhatsApp admin** — sediakan kontak WA untuk user yang sudah
  transfer tapi belum diverifikasi lebih dari 24 jam. Ini mengurangi
  komplain dan dropout di tahap pembayaran
- **Rekap harian** — admin perlu rutinitas cek dashboard pembayaran setiap
  pagi untuk memverifikasi transfer yang masuk sebelumnya

---

## Yang Tidak Perlu Dibangun di Fase Ini

> Tunda sampai ada minimal 20–30 subscriber aktif:

- ❌ Payment gateway otomatis (Xendit, Midtrans) — overhead setup tidak worth
  di awal, manual cukup untuk < 50 user
- ❌ Billing per tahun / diskon tahunan — tambahkan setelah ada data churn bulanan
- ❌ Refund flow otomatis — handle manual via WA/email di awal
- ❌ Multi-seat management (Business tier) — buka fitur ini hanya jika ada
  permintaan nyata dari user
- ❌ Integrasi pihak ketiga / API — roadmap fase 2
