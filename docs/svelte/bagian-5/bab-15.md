---
title: "Bab 15 — Routing & Layout"
---

# 🗺️ Bab 15 — Routing & Layout

> 🎯 **Tujuan Bab:** memahami routing berbasis file SvelteKit, layout bersarang, route dinamis, dan navigasi.

## 15.1 📁 Routing Berbasis File

```
src/routes/
├── +layout.svelte            ← layout semua halaman
├── +page.svelte              ← /
├── tentang/
│   └── +page.svelte          ← /tentang
├── tugas/
│   ├── +page.svelte          ← /tugas
│   └── [id]/
│       └── +page.svelte      ← /tugas/123
└── (auth)/
    ├── login/+page.svelte    ← /login
    └── register/+page.svelte ← /register
```

File `+page.svelte` menentukan halaman. Folder menentukan URL. Tidak ada file router terpisah.

## 15.2 🧩 File Khusus

| File | Fungsi |
|---|---|
| `+page.svelte` | Markup halaman |
| `+page.js` | `load` universal + opsi halaman |
| `+page.server.js` | `load` server-only + actions |
| `+layout.svelte` | Pembungkus halaman |
| `+layout.js` / `+layout.server.js` | Data/opsi layout |
| `+error.svelte` | Error boundary route |
| `+server.js` | Endpoint API |

## 15.3 🔗 Route Dinamis

```
src/routes/tugas/[id]/+page.svelte   → /tugas/123
```

Mengambil parameter:

```js
// +page.server.js
export function load({ params }) {
  return { id: params.id }
}
```

```svelte
<script>
  let { data } = $props()
</script>

<h1>Tugas {data.id}</h1>
```

Varian:

| Pola | Contoh URL |
|---|---|
| `[id]` | `/tugas/123` |
| `[[opsional]]` | `/tugas` dan `/tugas/123` |
| `[...sisa]` | `/file/a/b/c` |
| `(auth)` | Grup route, tidak muncul di URL |

## 15.4 🪆 Layout Bersarang

`src/routes/+layout.svelte`:

```svelte
<script>
  let { children } = $props()
</script>

<header>
  <a href="/">Beranda</a>
  <a href="/tugas">Tugas</a>
</header>

<main>
  {@render children()}
</main>

<footer>© 2026</footer>
```

`src/routes/tugas/+layout.svelte`:

```svelte
<script>
  let { children } = $props()
</script>

<aside>Menu tugas</aside>
<section>{@render children()}</section>
```

Layout bersarang otomatis membungkus halaman di bawahnya.

## 15.5 👥 Grup Route

Folder `(auth)` mengelompokkan route tanpa memengaruhi URL:

```
src/routes/(auth)/login/+page.svelte    → /login
src/routes/(auth)/register/+page.svelte → /register
```

Berguna untuk:

- layout khusus autentikasi;
- memisahkan area admin;
- mengelompokkan halaman berdasarkan fitur.

## 15.6 🧭 Navigasi

Tautan biasa sudah cukup:

```svelte
<a href="/tugas">Daftar tugas</a>
```

SvelteKit menangani navigasi client-side secara otomatis.

Programatik:

```js
import { goto } from '$app/navigation'

await goto('/tugas')
```

`goto` berguna setelah login atau saat navigasi bergantung pada logika.

## 15.7 ⏳ Status Navigasi

```svelte
<script>
  import { page, navigating } from '$app/state'
</script>

<p>Halaman: {page.url.pathname}</p>

{#if navigating.to}
  <p>Memuat {navigating.to.pathname}...</p>
{/if}
```

Pada SvelteKit versi lebih lama, gunakan `$app/stores`:

```svelte
<script>
  import { page, navigating } from '$app/stores'
</script>

<p>{$page.url.pathname}</p>
```

## 15.8 ⚡ Preload

```html
<a href="/tugas" data-sveltekit-preload-data="hover">Tugas</a>
```

SvelteKit memuat data saat hover, membuat navigasi terasa instan. Bisa juga `tap` atau `off`.

Jangan preload halaman dengan query mahal tanpa pertimbangan.

## 15.9 ⚠️ Error & 404

`src/routes/+error.svelte`:

```svelte
<script>
  import { page } from '$app/state'
</script>

<h1>{page.status}</h1>
<p>{page.error?.message ?? 'Terjadi kesalahan.'}</p>
<a href="/">Kembali ke beranda</a>
```

Untuk 404, SvelteKit memakai route `+error.svelte` terdekat.

## 15.10 🔙 Navigasi Sebelum/Sesudah

```js
import { beforeNavigate, afterNavigate } from '$app/navigation'

beforeNavigate(({ to, cancel }) => {
  if (adaPerubahanBelumDisimpan && !confirm('Tinggalkan halaman?')) {
    cancel()
  }
})

afterNavigate(({ to }) => {
  console.log('sekarang di', to?.url.pathname)
})
```

Gunakan `beforeNavigate` untuk mencegah kehilangan data.

## 15.11 🗺️ Perbandingan

| Kebutuhan | Next.js | Nuxt | SvelteKit |
|---|---|---|---|
| Halaman | `app/page.tsx` | `pages/index.vue` | `+page.svelte` |
| Layout | `layout.tsx` | `layouts/` | `+layout.svelte` |
| Dinamis | `[id]` | `[id].vue` | `[id]/+page.svelte` |
| API | route handler | `server/api` | `+server.js` |
| Navigasi | `next/link` | `NuxtLink` | `<a>` biasa |

## 📌 Ringkasan

- Routing SvelteKit berbasis folder dan file `+`.
- `+page`, `+layout`, `+error`, dan `+server` punya peran khusus.
- Route dinamis memakai `[id]`, `[[opsional]]`, `[...sisa]`.
- Grup route `(nama)` tidak muncul di URL.
- Tautan `<a>` sudah melakukan navigasi client-side.

## 🧪 Latihan

1. Buat route `/tentang`.
2. Buat route dinamis `/tugas/[id]`.
3. Tambahkan layout global dan layout khusus `/tugas`.
4. Buat grup route `(auth)` untuk login/register.
5. Tampilkan status navigasi di layout.

::: tip 💡 Tips
Mulai dari struktur folder yang mencerminkan fitur, bukan tipe file. `routes/tugas`, `routes/board`, dan `routes/(auth)` lebih mudah dibaca daripada semua halaman di satu folder.
:::
