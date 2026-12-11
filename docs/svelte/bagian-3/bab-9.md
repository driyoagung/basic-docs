---
title: "Bab 9 — Styling"
---

# 🎨 Bab 9 — Styling

> 🎯 **Tujuan Bab:** memakai CSS scoped Svelte, class dinamis, CSS variables, dan strategi styling yang konsisten.

## 9.1 🔒 CSS Scoped Otomatis

```svelte
<h1 class="judul">Halo</h1>

<style>
  .judul {
    color: #ff3e00;
  }
</style>
```

Svelte menambahkan class unik saat kompilasi sehingga `.judul` hanya berlaku di komponen ini. Anda tidak perlu memikirkan bentrok nama class.

## 9.2 🌍 `:global()`

Untuk menargetkan elemen di luar komponen:

```svelte
<style>
  :global(body) {
    margin: 0;
    font-family: system-ui, sans-serif;
  }

  :global(.dark) .kartu {
    background: #1f2937;
    color: white;
  }
</style>
```

Gunakan `:global()` dengan hemat. Untuk style global aplikasi, lebih rapi memakai file CSS di `src/app.css` dan mengimpornya di layout.

## 9.3 🏷️ Class Dinamis

```svelte
<script>
  let aktif = $state(false)
  let ukuran = $state('besar')
</script>

<button
  class:aktif
  class:besar={ukuran === 'besar'}
  onclick={() => aktif = !aktif}
>
  Klik
</button>

<style>
  .aktif { background: #ff3e00; color: white; }
  .besar { padding: 1rem 2rem; }
</style>
```

`class:nama={kondisi}` menambah class jika kondisi benar. `class:nama` adalah shorthand untuk `class:nama={nama}`.

## 9.4 🎨 `style:` Directive

```svelte
<script>
  let warna = $state('#ff3e00')
  let ukuran = $state(16)
</script>

<p style:color={warna} style:font-size="{ukuran}px">
  Teks berwarna
</p>
```

Untuk beberapa nilai, tetap boleh memakai atribut `style` biasa:

```svelte
<div style="display: grid; gap: {gap}px">
  ...
</div>
```

## 9.5 🎛️ CSS Custom Properties

Meneruskan tema ke komponen:

`Tombol.svelte`:

```svelte
<button class="tombol">Klik</button>

<style>
  .tombol {
    background: var(--warna-tombol, #ff3e00);
    color: var(--teks-tombol, white);
    padding: 0.5rem 1rem;
    border: 0;
    border-radius: 0.5rem;
  }
</style>
```

Parent:

```svelte
<div style="--warna-tombol: #2563eb; --teks-tombol: #fff">
  <Tombol />
</div>
```

CSS variable adalah cara ringan membuat komponen bisa di-themed tanpa menambah props.

## 9.6 🌙 Dark Mode Sederhana

```svelte
<script>
  let gelap = $state(false)
</script>

<button onclick={() => gelap = !gelap}>
  {gelap ? '☀️ Terang' : '🌙 Gelap'}
</button>

<div class:gelap>
  <p>Konten aplikasi</p>
</div>

<style>
  div {
    background: white;
    color: #111;
    padding: 1rem;
  }

  div.gelap {
    background: #111827;
    color: #f9fafb;
  }
</style>
```

Untuk aplikasi nyata, simpan preferensi di `localStorage` dan terapkan class di `<html>` lewat `$effect` atau layout. Pastikan tidak berkedip saat SSR.

## 9.7 🧵 Tailwind CSS

SvelteKit mendukung Tailwind lewat CLI resmi:

```bash
npx sv add tailwindcss
```

Setelah itu class Tailwind bisa langsung dipakai:

```svelte
<button class="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-500">
  Simpan
</button>
```

Catatan:

- Tailwind dan CSS scoped bisa digabung.
- Jangan mencampur terlalu banyak strategi dalam satu komponen.
- Untuk komponen reusable, pertimbangkan `class` prop agar parent bisa menambah style.

## 9.8 ⚠️ Unused CSS

Svelte memberi peringatan jika ada selector CSS yang tidak dipakai:

```
Unused CSS selector ".lama"
```

Artinya:

- class sudah tidak ada di markup;
- selector typo;
- style dipindahkan ke komponen lain.

Bersihkan peringatan ini. CSS yang tidak terpakai menambah ukuran dan membingungkan.

## 9.9 🗺️ Perbandingan

| Kebutuhan | React | Vue | Svelte |
|---|---|---|---|
| Scope style | CSS Modules/styled-components | `<style scoped>` | `<style>` otomatis scoped |
| Class dinamis | `className={...}` | `:class` | `class:` |
| Style inline | `style={objek}` | `:style` | `style:` |
| Global | File CSS | `:global` | `:global()` |

## 9.10 🎬 Studi Kasus: Kartu Status

```svelte
<script>
  let status = $state('aktif')
</script>

<div class="kartu" class:nonaktif={status === 'nonaktif'}>
  <h3>Status Akun</h3>
  <p>{status === 'aktif' ? 'Aktif' : 'Nonaktif'}</p>
  <button onclick={() => status = status === 'aktif' ? 'nonaktif' : 'aktif'}>
    Ubah
  </button>
</div>

<style>
  .kartu {
    padding: 1rem;
    border-left: 4px solid #16a34a;
    background: #f0fdf4;
  }

  .kartu.nonaktif {
    border-color: #dc2626;
    background: #fef2f2;
  }
</style>
```

## 📌 Ringkasan

- CSS di `<style>` otomatis scoped.
- `:global()` untuk style di luar komponen.
- `class:` dan `style:` untuk nilai dinamis.
- CSS custom properties memudahkan theming.
- Tailwind bisa ditambahkan lewat `sv add`.
- Bersihkan peringatan unused CSS.

## 🧪 Latihan

1. Buat tombol dengan class aktif/nonaktif.
2. Gunakan `style:` untuk mengubah warna dari state.
3. Buat komponen yang menerima `--warna` dari parent.
4. Tambahkan dark mode sederhana.
5. Perbaiki satu peringatan unused CSS.

::: tip 💡 Tips
Mulai dari CSS biasa. Tambahkan Tailwind atau library UI hanya jika tim sudah sepakat; mencampur empat strategi styling membuat kode sulit dirawat.
:::
