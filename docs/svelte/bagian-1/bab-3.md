---
title: "Bab 3 — Setup & Struktur Project"
---

# 🚀 Bab 3 — Setup & Struktur Project

> 🎯 **Tujuan Bab:** membuat project SvelteKit pertama, memahami folder pentingnya, dan menjalankan perintah harian.

## 3.1 🧰 Prasyarat

- **Node.js 18+** (disarankan versi LTS terbaru)
- npm, pnpm, atau bun
- Editor dengan ekstensi **Svelte for VS Code**

Cek versi:

```bash
node -v
npm -v
```

## 3.2 🏗️ Membuat Project

```bash
npx sv create task-board
cd task-board
npm install
npm run dev
```

Buka `http://localhost:5173`.

CLI akan menanyakan:

| Pilihan | Saran |
|---|---|
| Template | **SvelteKit minimal** |
| TypeScript | **Yes** (bisa ditambahkan nanti) |
| ESLint / Prettier | Yes |
| Vitest / Playwright | Yes jika ingin testing |
| Tailwind | Opsional |
| Package manager | Sesuai preferensi |

Project akhir ebook memakai SvelteKit + TypeScript. Namun bab awal memakai JavaScript agar fokus pada konsep.

## 3.3 🗂️ Struktur Folder

```
task-board/
├── src/
│   ├── routes/              ← routing berbasis folder & file
│   │   ├── +page.svelte     ← halaman "/"
│   │   ├── +layout.svelte   ← layout bersama
│   │   └── +error.svelte    ← halaman error
│   ├── lib/                 ← kode reusable (alias $lib)
│   │   ├── components/
│   │   └── server/          ← kode server-only
│   ├── app.html             ← template HTML dasar
│   ├── app.d.ts             ← tipe global
│   └── hooks.server.js      ← hook server (auth, logging)
├── static/                  ← file statis
├── svelte.config.js         ← konfigurasi Svelte & adapter
├── vite.config.js
└── package.json
```

File dengan awalan `+` punya arti khusus di SvelteKit. Bab 15 membahasnya lengkap.

## 3.4 ▶️ Perintah Penting

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Dev server dengan hot reload |
| `npm run dev -- --open` | Buka browser otomatis |
| `npm run build` | Build production |
| `npm run preview` | Preview hasil build |
| `npm run check` | `svelte-check` untuk tipe/error |
| `npm run test` | Vitest (jika dipasang) |
| `npm run test:e2e` | Playwright (jika dipasang) |

Biasakan menjalankan `npm run check` sebelum commit.

## 3.5 ⚙️ Konfigurasi Inti

`src/app.html` adalah kerangka HTML:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    %sveltekit.head%
  </head>
  <body data-sveltekit-preload-data="hover">
    <div style="display: contents">%sveltekit.body%</div>
  </body>
</html>
```

`svelte.config.js`:

```js
import adapter from '@sveltejs/adapter-auto';

export default {
  kit: {
    adapter: adapter(),
  },
};
```

Adapter menentukan cara aplikasi di-deploy (Bab 19).

## 3.6 🧩 Alias `$lib`

Folder `src/lib` bisa diimpor dengan `$lib`:

```js
import Button from '$lib/components/Button.svelte';
```

Tanpa alias, path relatif menjadi panjang dan rapuh:

```js
import Button from '../../lib/components/Button.svelte';
```

Aturan praktis:

- `$lib/components` untuk komponen UI;
- `$lib/utils` untuk fungsi murni;
- `$lib/server` untuk kode yang tidak boleh sampai ke browser;
- `$lib/state` untuk state global `.svelte.js`.

## 3.7 🧪 Svelte Tanpa SvelteKit

Untuk komponen atau widget saja:

```bash
npm create vite@latest widget -- --template svelte
cd widget
npm install
npm run dev
```

Struktur ini memakai Vite + Svelte tanpa routing. Cocok untuk:

- widget yang disematkan;
- library komponen;
- eksperimen kecil;
- aplikasi satu halaman tanpa SSR.

Jika butuh route, data loading, form action, dan deployment full stack, gunakan SvelteKit.

## 3.8 🧹 Merapikan Project

Contoh struktur awal yang sehat:

```
src/
├── lib/
│   ├── components/
│   │   ├── Button.svelte
│   │   └── Card.svelte
│   └── utils/
│       └── format.js
├── routes/
│   ├── +layout.svelte
│   ├── +page.svelte
│   └── tentang/
│       └── +page.svelte
└── app.html
```

Jangan membuat folder `components` di dalam `routes`. Letakkan komponen reusable di `$lib`.

## 3.9 🎬 Studi Kasus: Halaman Pertama

`src/routes/+page.svelte`:

```svelte
<script>
  let nama = $state('Budi')
</script>

<svelte:head>
  <title>Beranda — Task Board</title>
</svelte:head>

<h1>Halo, {nama}!</h1>
<input bind:value={nama} placeholder="Nama Anda" />
<p>Selamat datang di project SvelteKit pertama Anda.</p>
```

`svelte:head` mengganti title dan meta untuk halaman ini.

## 📌 Ringkasan

- `npx sv create` adalah cara resmi membuat project SvelteKit.
- File `+page.svelte`, `+layout.svelte`, dan `+error.svelte` punya peran khusus.
- `$lib` adalah alias untuk `src/lib`.
- `npm run check` memeriksa tipe dan error Svelte.
- Svelte tanpa SvelteKit cocok untuk widget; SvelteKit untuk aplikasi penuh.

## 🧪 Latihan

1. Buat project `latihan-svelte` dengan `npx sv create`.
2. Jalankan dev server dan ubah halaman beranda.
3. Buat komponen `Button.svelte` di `$lib/components` dan pakai di beranda.
4. Tambahkan halaman `/tentang`.
5. Jalankan `npm run check` dan pastikan tidak ada error.

::: tip 💡 Tips
Simpan project di folder tanpa spasi dan karakter aneh. Jika memakai Windows, jalankan terminal dari folder project agar path tidak bermasalah.
:::
