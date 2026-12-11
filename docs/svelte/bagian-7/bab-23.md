---
title: "Bab 23 — Performa, Aksesibilitas & Debugging"
---

# ⚡ Bab 23 — Performa, Aksesibilitas & Debugging

> 🎯 **Tujuan Bab:** membuat aplikasi cepat, ramah aksesibilitas, dan mudah dilacak saat bermasalah.

## 23.1 🧠 Efek di Svelte 5

`$effect` bukan tempat menghitung nilai turunan.

```svelte
<script>
  let harga = $state(10000)
  let jumlah = $state(2)

  let total = $derived(harga * jumlah)
</script>
```

Jangan:

```svelte
<script>
  let total = $state(0)
  $effect(() => {
    total = harga * jumlah
  })
</script>
```

Efek untuk sinkronisasi ke sistem luar (DOM, localStorage, analytics), bukan untuk state turunan.

Untuk perhitungan kompleks:

```js
let ringkasan = $derived.by(() => {
  return daftar
    .filter((t) => !t.selesai)
    .sort((a, b) => a.prioritas - b.prioritas)
})
```

## 23.2 🔁 Menghindari Loop Efek

```js
import { untrack } from 'svelte'

$effect(() => {
  const nilai = untrack(() => stateLain)
  simpan(nilai)
})
```

Baca hanya dependensi yang benar-benar memicu efek. Gunakan `untrack` untuk nilai yang tidak boleh memicu ulang.

## 23.3 📦 Bundle & Code Splitting

```js
const editor = await import('$lib/components/EditorBerat.svelte')
```

Atau komponen dinamis:

```svelte
{#await import('$lib/components/EditorBerat.svelte') then { default: Editor }}
  <Editor />
{/await}
```

Muat library besar hanya saat dibutuhkan. Periksa bundle dengan visualizer bila perlu.

## 23.4 🖼️ Gambar & Aset

```svelte
<img
  src="/images/board.webp"
  alt="Papan Kanban dengan tiga kolom"
  width="1200"
  height="800"
  loading="lazy"
  decoding="async"
/>
```

- gunakan WebP/AVIF;
- tetapkan `width`/`height` untuk mencegah layout shift;
- `loading="lazy"` untuk gambar di bawah lipatan;
- jangan memuat gambar raksasa lalu mengecilkannya dengan CSS.

## 23.5 🗄️ Query & Database

- Pilih kolom yang dibutuhkan, bukan `select *` untuk semua kasus.
- Tambahkan index pada kolom filter (`user_id`, `board_id`, `created_at`).
- Hindari N+1 query.
- Gunakan pagination.
- Cache hasil yang mahal.
- Ukur dengan `EXPLAIN ANALYZE`.

```sql
CREATE INDEX tugas_user_created_idx
ON tugas (user_id, created_at DESC);
```

## 23.6 🌐 Cache & Preload

```js
export function load({ setHeaders }) {
  setHeaders({
    'cache-control': 'public, max-age=60, stale-while-revalidate=300',
  })

  return { data: ambilDataPublik() }
}
```

Jangan cache respons yang berisi data pribadi di CDN publik.

```html
<a href="/board" data-sveltekit-preload-data="hover">Board</a>
```

## 23.7 ♿ Aksesibilitas

HTML semantik adalah fondasi:

```svelte
<main>
  <h1>Task Board</h1>

  <form>
    <label for="judul">Judul tugas</label>
    <input id="judul" name="judul" />
    <button>Simpan</button>
  </form>
</main>
```

Checklist:

- [ ] Semua input punya label.
- [ ] Tombol memakai `<button>`, bukan `<div onclick>`.
- [ ] Navigasi keyboard berfungsi.
- [ ] Fokus terlihat jelas.
- [ ] Kontras teks memadai.
- [ ] Gambar punya `alt` yang bermakna.
- [ ] Error form diumumkan (`aria-live` atau fokus ke error).
- [ ] Tidak mengandalkan warna saja.
- [ ] Hormati `prefers-reduced-motion`.

Contoh status:

```svelte
<p aria-live="polite">
  {loading ? 'Menyimpan...' : pesan}
</p>
```

## 23.8 🎞️ Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## 23.9 🐞 Debugging Svelte 5

```svelte
<script>
  let count = $state(0)

  $inspect(count)
</script>
```

`$inspect` hanya berjalan di development. Untuk label:

```js
$inspect(count).with((type, value) => {
  console.log(type, value)
})
```

Melihat nilai proxy sebagai objek biasa:

```js
console.log($state.snapshot(objek))
```

`$state.snapshot` berguna sebelum mengirim state ke library yang tidak memahami proxy Svelte.

## 23.10 💥 Error Boundary

Dengan Svelte 5 terbaru:

```svelte
<svelte:boundary onerror={(error) => console.error(error)}>
  <KomponenBerisiko />

  {#snippet failed(error, reset)}
    <p>Bagian ini gagal dimuat: {error.message}</p>
    <button onclick={reset}>Coba lagi</button>
  {/snippet}
</svelte:boundary>
```

Boundary mencegah satu komponen merusak seluruh halaman. Periksa versi Svelte Anda karena fitur ini relatif baru.

## 23.11 🧭 Alur Debug

1. Reproduksi bug dengan langkah minimal.
2. Periksa console browser dan terminal server.
3. Pastikan data dari `load` benar.
4. Periksa status HTTP dan cookie.
5. Isolasi komponen.
6. Tambahkan test yang gagal.
7. Perbaiki.
8. Jalankan test lagi.

## 23.12 🧰 Perintah Berguna

```bash
npm run check
npm run test:run
npm run build
npm run dev -- --open
```

`svelte-check` menangkap error tipe dan peringatan a11y. Jalankan sebelum commit.

## 📌 Ringkasan

- `$derived` untuk nilai turunan; `$effect` untuk efek samping.
- Optimalkan gambar, bundle, query, dan cache.
- Aksesibilitas adalah bagian dari kualitas, bukan tambahan.
- `$inspect` dan `$state.snapshot` membantu debugging Svelte 5.
- Ukur sebelum mengoptimalkan.

## 🧪 Latihan

1. Ganti satu `$effect` yang menghitung nilai menjadi `$derived`.
2. Tambahkan index pada query tugas.
3. Audit form dengan keyboard saja.
4. Tambahkan `aria-live` pada status simpan.
5. Gunakan `$inspect` untuk melacak state.

::: tip 💡 Tips
Optimasi tanpa pengukuran sering menambah kompleksitas tanpa manfaat. Profil dulu, temukan bottleneck, baru perbaiki.
:::
