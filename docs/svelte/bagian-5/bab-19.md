---
title: "Bab 19 — Mode Render & Deployment"
---

# 🚢 Bab 19 — Mode Render & Deployment

> 🎯 **Tujuan Bab:** memilih mode render yang tepat dan men-deploy aplikasi SvelteKit dengan aman.

## 19.1 🖥️ SSR, CSR, dan Prerender

| Mode | Arti | Kapan |
|---|---|---|
| **SSR** | HTML dibuat di server | SEO, data dinamis |
| **CSR** | HTML dibuat di browser | Aplikasi internal, dashboard |
| **Prerender** | HTML dibuat saat build | Halaman statis, dokumentasi |

Opsi per halaman/layout:

```js
// +page.js atau +layout.js
export const ssr = true
export const csr = true
export const prerender = false
```

Contoh:

```js
// halaman statis
export const prerender = true
```

```js
// dashboard yang hanya butuh klien
export const ssr = false
```

> ⚠️ `prerender = true` tidak bisa dipakai untuk halaman yang membutuhkan data per pengguna saat request.

## 19.2 🌐 Situs Statis vs Aplikasi Server

**Statis (SSG)**

- HTML dibuat saat build;
- hosting murah dan cepat;
- cocok untuk blog, dokumentasi, landing page;
- tidak bisa memproses form/login secara dinamis tanpa API eksternal.

**Server**

- HTML dibuat per request;
- cocok untuk auth, database, dashboard;
- butuh runtime Node/serverless;
- perlu perhatian pada koneksi database dan caching.

## 19.3 🔌 Adapter

Adapter menghubungkan SvelteKit ke platform deployment.

```js
// svelte.config.js
import adapter from '@sveltejs/adapter-auto'

export default {
  kit: {
    adapter: adapter(),
  },
}
```

| Adapter | Platform |
|---|---|
| `@sveltejs/adapter-auto` | Deteksi otomatis |
| `@sveltejs/adapter-node` | VPS/Docker/Node |
| `@sveltejs/adapter-static` | Hosting statis |
| `@sveltejs/adapter-vercel` | Vercel |
| `@sveltejs/adapter-cloudflare` | Cloudflare Pages/Workers |
| `@sveltejs/adapter-netlify` | Netlify |

Untuk platform tertentu, pasang adapter yang sesuai:

```bash
npm install -D @sveltejs/adapter-vercel
```

## 19.4 🧱 Adapter Static

```js
import adapter from '@sveltejs/adapter-static'

export default {
  kit: {
    adapter: adapter({
      fallback: 'index.html',
    }),
  },
}
```

Tambahkan di root layout:

```js
export const prerender = true
```

`fallback` membuat SPA fallback untuk route dinamis. Tanpa fallback, hanya route yang di-prerender yang tersedia.

## 19.5 🖥️ Adapter Node di VPS

```js
import adapter from '@sveltejs/adapter-node'

export default {
  kit: {
    adapter: adapter(),
  },
}
```

Build dan jalankan:

```bash
npm run build
node build
```

Environment:

```bash
PORT=3000
ORIGIN=https://app.example.com
node build
```

Di belakang reverse proxy, atur `ORIGIN` dan header proxy agar URL/redirect benar.

Contoh Nginx:

```nginx
server {
  server_name app.example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

## 19.6 ☁️ Serverless

Perhatian khusus:

- gunakan connection pooler (PgBouncer/Neon pooler) untuk database;
- jangan membuka koneksi baru per invocation tanpa batas;
- perhatikan cold start;
- gunakan environment variable platform;
- cek batas ukuran bundle.

## 19.7 💧 Hydration

Setelah HTML dari server tiba, Svelte “mengambil alih” halaman di browser. Proses ini disebut hydration.

Masalah umum:

- HTML server dan klien berbeda (misalnya `Date.now()` saat render);
- mengakses `localStorage` saat SSR;
- state awal tidak konsisten.

Solusi:

- jalankan kode browser di `onMount`/`$effect`;
- gunakan `browser` dari `$app/environment`;
- pastikan data awal deterministik.

## 19.8 🔎 SEO

```svelte
<svelte:head>
  <title>Task Board — Kelola tugas tim</title>
  <meta name="description" content="Aplikasi Kanban sederhana untuk tim." />
  <meta property="og:title" content="Task Board" />
  <meta property="og:description" content="Kelola tugas tim dengan mudah." />
</svelte:head>
```

Checklist SEO:

- satu `<h1>` per halaman;
- title dan description unik;
- URL bersih;
- gambar dengan `alt`;
- sitemap dan robots.txt;
- konten penting tersedia tanpa JavaScript (SSR/prerender).

## 19.9 ✅ Checklist Go-Live

- [ ] `npm run check` bersih.
- [ ] `npm run build` sukses.
- [ ] Environment variable production lengkap.
- [ ] Database memakai pooling.
- [ ] Cookie `secure` dan `httpOnly`.
- [ ] Error page tidak membocorkan stack trace.
- [ ] Backup database aktif.
- [ ] Monitoring/logging aktif.
- [ ] Uji alur login dan CRUD di staging.
- [ ] Rollback plan jelas.

## 19.10 🎬 Studi Kasus: Dua Target Deploy

**Landing page + blog**

- `adapter-static`;
- `prerender = true`;
- CDN;
- tanpa database.

**Task Board**

- `adapter-node` atau adapter platform;
- SSR aktif;
- database PostgreSQL + pooler;
- auth cookie;
- logging;
- backup.

## 📌 Ringkasan

- SSR untuk data dinamis, prerender untuk halaman statis.
- Adapter menentukan cara deploy.
- `adapter-node` cocok untuk VPS/Docker.
- Serverless membutuhkan perhatian pada koneksi database.
- Hydration dan SEO perlu diuji, bukan diasumsikan.

## 🧪 Latihan

1. Buat satu halaman dengan `prerender = true`.
2. Ganti adapter ke `adapter-node` dan build.
3. Tambahkan meta SEO di halaman.
4. Jelaskan mengapa `localStorage` di top-level merusak SSR.
5. Buat checklist deploy untuk project Anda.

::: tip 💡 Tips
Deploy lebih awal ke staging, jangan menunggu semuanya selesai. Masalah environment dan adapter lebih mudah ditemukan saat aplikasi masih kecil.
:::
