# adminWEBKKN-api (Backend API)

Backend API untuk ekosistem Web KKN Harian.

## Teknologi
- Node.js + Express
- PostgreSQL (driver `pg`)
- Zod validation
- Helmet, CORS, rate limiter
- Prisma schema tersedia untuk referensi struktur data

## Jalankan Project
Install dependency:

```bash
npm install
```

Jalankan mode development:

```bash
npm run dev
```

Jalankan mode production:

```bash
npm start
```

Server default berjalan di:
- `http://localhost:5000`
- Base API: `http://localhost:5000/api/v1`

## Environment Variable
Salin dari `.env.example` ke `.env` lalu isi nilainya.

Variabel utama:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DB_NAME?sslmode=require
PORT=5000
NODE_ENV=development
JWT_SECRET=ganti_dengan_secret_yang_aman
JWT_EXPIRES_IN=7d
ROOT_DOMAIN=profildesa.com
CORS_ORIGIN=http://localhost:3000,http://localhost:3001,http://localhost:3002
CLOUDFLARE_ZONE_ID=
CLOUDFLARE_API_TOKEN=
SUBDOMAIN_CNAME_TARGET=profildesa.com
```

## Endpoint Utama
Health check:
- `GET /api/v1/health`

Resource CRUD:
- `GET|POST /api/v1/desa`
- `GET|PUT|DELETE /api/v1/desa/:id`
- `GET /api/v1/desa/slug/:slug`
- `GET|POST /api/v1/wisata`
- `GET|PUT|DELETE /api/v1/wisata/:id`
- `GET|POST /api/v1/umkm`
- `GET|PUT|DELETE /api/v1/umkm/:id`
- `GET|POST /api/v1/layananHukum`
- `GET|PUT|DELETE /api/v1/layananHukum/:id`
- `GET|POST /api/v1/event`
- `GET|PUT|DELETE /api/v1/event/:id`
- `GET|POST /api/v1/pupuk`
- `GET|PUT|DELETE /api/v1/pupuk/:id`
- `GET|POST /api/v1/galeri`
- `GET|PUT|DELETE /api/v1/galeri/:id`
- `GET|POST /api/v1/struktur`
- `GET|PUT|DELETE /api/v1/struktur/:id`
- `GET|POST /api/v1/profil-kecamatan`
- `GET|PUT|DELETE /api/v1/profil-kecamatan/:id`

Tenant endpoint untuk frontend desa berbasis subdomain:
- `GET /api/tenant/current`

## Integrasi dengan Frontend
Frontend yang terhubung:
- `adminWEBKKN`
- `profil-wilayah-harian-samosir`
- `profil-desa`
- `informasi-pupuk`

Pastikan semua frontend mengarah ke `VITE_API_BASE_URL` yang benar.

## Catatan Arsitektur
- Middleware tenant (`identifyTenant`) memetakan subdomain ke data desa aktif.
- CORS mengizinkan origin eksplisit dari `CORS_ORIGIN` dan subdomain dari `ROOT_DOMAIN`.
- CRUD route memakai factory controller/service agar konsisten.

## Keamanan Saat Ini
Sudah ada:
- Helmet
- CORS policy
- Global rate limiter
- Login rate limiter path (`/api/v1/auth/login`)

Catatan penting:
- Endpoint auth/login dan proteksi JWT penuh belum diaktifkan pada route CRUD.
- Disarankan menambahkan middleware autentikasi sebelum produksi.

## Troubleshooting
- Gagal konek DB: periksa `DATABASE_URL` dan akses jaringan DB.
- CORS ditolak: sesuaikan `CORS_ORIGIN` dan `ROOT_DOMAIN`.
- Tenant 404 di subdomain: cek data `slug` dan status `aktif` pada tabel desa.
