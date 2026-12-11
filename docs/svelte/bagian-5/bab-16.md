---
title: "Bab 16 — Load Function & Data Fetching"
---

# 📥 Bab 16 — Load Function & Data Fetching ⭐

> 🎯 **Tujuan Bab:** memahami cara SvelteKit memuat data sebelum halaman dirender, dan memilih server vs universal load.

## 16.1 🧠 Dua Jenis `load`

| File | Berjalan di | Cocok untuk |
|---|---|---|
| `+page.js` | Server (awal) + klien (navigasi) | Data publik, API eksternal |
| `+page.server.js` | Server saja | Database, secret, cookie, auth |

> Aturan aman: **akses database dan secret selalu di `+page.server.js`.**

## 16.2 📄 Universal `load`

`src/routes/produk/+page.js`:

```js
export async function load({ fetch }) {
  const res = await fetch('https://api.example.com/produk')

  if (!res.ok) {
    return { produk: [], error: 'Gagal memuat produk' }
  }

  return { produk: await res.json() }
}
```

`src/routes/produk/+page.svelte`:

```svelte
<script>
  let { data } = $props()
</script>

{#each data.produk as p (p.id)}
  <p>{p.nama}</p>
{/each}
```

## 16.3 🔒 Server `load`

`src/routes/tugas/+page.server.js`:

```js
import { redirect } from '@sveltejs/kit'
import { db } from '$lib/server/db'
import { tugas } from '$lib/server/schema'
import { eq } from 'drizzle-orm'

export async function load({ locals }) {
  if (!locals.user) {
    redirect(303, '/login')
  }

  const daftar = await db
    .select()
    .from(tugas)
    .where(eq(tugas.userId, locals.user.id))

  return { daftar }
}
```

Di sini `db` tidak pernah dikirim ke browser.

## 16.4 🧾 Parameter `load`

```js
export async function load({ params, url, fetch, locals, cookies, parent }) {
  const id = params.id
  const halaman = Number(url.searchParams.get('page') ?? 1)
  const sesi = cookies.get('session')
  const user = locals.user

  return { id, halaman, sesi, user }
}
```

| Parameter | Isi |
|---|---|
| `params` | Route dinamis |
| `url` | URL dan query string |
| `fetch` | Fetch khusus SvelteKit |
| `locals` | Data dari hooks |
| `cookies` | Baca/tulis cookie (server) |
| `parent` | Jalankan/menunggu load parent |
| `depends` | Tandai dependensi invalidasi |
| `setHeaders` | Atur header respons |

`cookies` dan `locals` hanya tersedia di server load.

## 16.5 🌐 `fetch` Khusus SvelteKit

```js
const res = await fetch('/api/produk')
```

Keuntungan:

- URL relatif didukung;
- cookie same-origin ikut pada request server;
- request duplikat di-deduplikasi;
- bisa dipakai di server dan klien.

Untuk API internal, gunakan `fetch` dari `load`, bukan `globalThis.fetch`.

## 16.6 🪆 Data Layout & `parent()`

`+layout.server.js`:

```js
export async function load({ locals }) {
  return { user: locals.user }
}
```

Halaman otomatis menerima gabungan data layout dan page. Untuk menunggu data layout secara eksplisit:

```js
export async function load({ parent }) {
  const { user } = await parent()

  return { sapaan: `Halo, ${user?.nama ?? 'tamu'}` }
}
```

## 16.7 🌊 Streaming Promise

```js
export function load() {
  return {
    cepat: 'data siap',
    lambat: new Promise((resolve) => {
      setTimeout(() => resolve('data lambat'), 1000)
    }),
  }
}
```

```svelte
<script>
  let { data } = $props()
</script>

<p>{data.cepat}</p>

{#await data.lambat}
  <p>Memuat data lambat...</p>
{:then hasil}
  <p>{hasil}</p>
{/await}
```

SvelteKit mengirim promise yang belum selesai dan mengalirkan hasilnya saat siap.

## 16.8 🔄 Invalidasi

```js
import { invalidate, invalidateAll } from '$app/navigation'

await invalidate('/api/produk')
await invalidateAll()
```

Dengan `depends`:

```js
export async function load({ depends }) {
  depends('app:tugas')
  // ...
}
```

```js
await invalidate('app:tugas')
```

Gunakan setelah mutasi data agar `load` dijalankan ulang.

## 16.9 🚫 `$lib/server`

File di `$lib/server` hanya boleh diimpor dari kode server. Jika diimpor ke komponen, build gagal.

```
src/lib/server/db.js
src/lib/server/auth.js
src/lib/server/schema.js
```

Ini pengaman penting agar kredensial tidak bocor ke bundle klien.

## 16.10 🗺️ Perbandingan

| Kebutuhan | React | Nuxt | SvelteKit |
|---|---|---|---|
| Fetch saat render | `useEffect` | `useAsyncData` | `load` |
| Data server-only | Server component/API | `server/api` | `+page.server.js` |
| Loading state | State manual | `pending` | `{#await}` / `navigating` |

## 16.11 🎬 Studi Kasus: Daftar & Detail

`src/routes/tugas/+page.server.js`:

```js
import { db } from '$lib/server/db'
import { tugas } from '$lib/server/schema'

export async function load({ url, locals }) {
  const page = Math.max(1, Number(url.searchParams.get('page') ?? 1))
  const perPage = 10

  const daftar = await db.query.tugas.findMany({
    where: (t, { eq }) => eq(t.userId, locals.user.id),
    limit: perPage,
    offset: (page - 1) * perPage,
  })

  return { daftar, page }
}
```

`src/routes/tugas/[id]/+page.server.js`:

```js
import { error } from '@sveltejs/kit'
import { db } from '$lib/server/db'
import { tugas } from '$lib/server/schema'
import { and, eq } from 'drizzle-orm'

export async function load({ params, locals }) {
  const data = await db.query.tugas.findFirst({
    where: and(eq(tugas.id, params.id), eq(tugas.userId, locals.user.id)),
  })

  if (!data) error(404, 'Tugas tidak ditemukan')

  return { tugas: data }
}
```

Perhatikan filter `userId`: jangan hanya mengandalkan ID dari URL.

## 📌 Ringkasan

- `+page.js` universal; `+page.server.js` server-only.
- Database dan secret hanya di server.
- `load` menerima params, url, fetch, locals, cookies, parent.
- Promise di `load` bisa di-stream.
- `invalidate` dan `depends` mengatur pemuatan ulang.
- `$lib/server` mencegah kebocoran kode server.

## 🧪 Latihan

1. Buat `+page.server.js` yang mengembalikan daftar tugas.
2. Tampilkan data dengan `$props()`.
3. Tambahkan pagination lewat query string.
4. Buat route detail dengan `params.id`.
5. Tambahkan `depends` dan `invalidate` setelah menambah data.

::: tip 💡 Tips
Jangan memakai `load` untuk mutasi. `load` seharusnya membaca data; perubahan data dilakukan lewat form actions atau API route.
:::
