---
title: "Bab 4 — Anatomi Komponen & Template"
---

# 🧩 Bab 4 — Anatomi Komponen & Template

> 🎯 **Tujuan Bab:** menulis komponen Svelte lengkap dengan interpolasi, atribut dinamis, komponen lain, dan ekspresi khusus.

## 4.1 🧱 Tiga Bagian File `.svelte`

```svelte
<script>
  let nama = $state('Budi')
  const tahun = new Date().getFullYear()
</script>

<h1>Halo, {nama}!</h1>
<p>Tahun {tahun}</p>

<style>
  h1 {
    color: darkorange;
  }
</style>
```

| Bagian | Boleh ada | Catatan |
|---|---|---|
| `<script>` | Logika, import, state | Satu blok utama |
| Markup | HTML + sintaks Svelte | Harus valid |
| `<style>` | CSS scoped | Bisa lebih dari satu |

## 4.2 🔤 Interpolasi

```svelte
<script>
  let nama = $state('Budi')
  let harga = 750000
</script>

<p>Halo, {nama}!</p>
<p>Harga: Rp{harga.toLocaleString('id-ID')}</p>
<p>Total: {2 * harga}</p>
```

Ekspresi di dalam `{}` boleh berupa:

- variabel;
- operasi matematika;
- pemanggilan fungsi;
- ternary;
- optional chaining.

Yang **tidak** boleh: statement seperti `if`, `for`, atau deklarasi variabel.

## 4.3 🏷️ Atribut Dinamis

```svelte
<script>
  let gambar = '/foto.jpg'
  let aktif = true
  let ukuran = 24
</script>

<img src={gambar} alt="Foto profil" width={ukuran} />
<button disabled={!aktif}>Simpan</button>
```

Shorthand bila nama variabel sama dengan nama atribut:

```svelte
<script>
  let src = '/foto.jpg'
  let alt = 'Foto profil'
</script>

<img {src} {alt} />
```

Boolean attribute:

```svelte
<input required={true} />
<input required />
```

## 4.4 🧩 Memakai Komponen Lain

`src/lib/components/Kartu.svelte`:

```svelte
<script>
  let { judul, children } = $props()
</script>

<div class="kartu">
  <h3>{judul}</h3>
  {@render children?.()}
</div>

<style>
  .kartu {
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
  }
</style>
```

> Catatan: Svelte 5 memakai snippet `children` dan `{@render children?.()}`. Pola `<slot />` masih ada di kode lama, tetapi tidak dipakai di ebook ini.

Pemakaian:

```svelte
<script>
  import Kartu from '$lib/components/Kartu.svelte'
</script>

<Kartu judul="Profil">
  <p>Isi kartu</p>
</Kartu>
```

Nama komponen **harus** diawali huruf kapital agar dikenali sebagai komponen, bukan elemen HTML.

## 4.5 ⚠️ `{@html}` dan XSS

```svelte
<script>
  let htmlDariServer = '<strong>Halo</strong>'
</script>

{@html htmlDariServer}
```

`{@html}` menyisipkan HTML mentah. Ini **berbahaya** jika isinya berasal dari pengguna.

```svelte
<!-- JANGAN -->
{@html komentarPengguna}
```

Serangan dapat menyisipkan `<script>`, event handler, atau iframe berbahaya. Jika harus memakai `{@html}`, sanitasi dengan library tepercaya di server.

## 4.6 📌 `{@const}`

Mendefinisikan nilai di dalam blok:

```svelte
{#each produk as p (p.id)}
  {@const diskon = p.harga * 0.1}
  <p>{p.nama}: Rp{(p.harga - diskon).toLocaleString('id-ID')}</p>
{/each}
```

`{@const}` harus menjadi anak langsung dari blok (`{#if}`, `{#each}`, `{#snippet}`, atau komponen).

## 4.7 🐞 `{@debug}`

```svelte
{@debug nama, harga}
```

Saat nilai berubah dan DevTools terbuka, debugger berhenti. Gunakan sementara; hapus sebelum commit.

Alternatif yang lebih terkontrol: `$inspect` (Bab 5).

## 4.8 🖱️ Event Handler

Svelte 5 memakai atribut event biasa:

```svelte
<script>
  let jumlah = $state(0)

  function tambah() {
    jumlah++
  }
</script>

<button onclick={tambah}>Klik ({jumlah})</button>
<input oninput={(e) => nama = e.currentTarget.value} />
```

Bukan `on:click` lagi. Jika Anda menemukan `on:click`, itu sintaks Svelte 4.

Modifier seperti `.preventDefault` tidak lagi ditulis sebagai `on:submit|preventDefault`. Panggil fungsi:

```svelte
<form onsubmit={(e) => { e.preventDefault(); simpan() }}>
  <button>Simpan</button>
</form>
```

## 4.9 🎬 Studi Kasus: Kartu Profil

```svelte
<script>
  let nama = $state('Budi Santoso')
  let peran = $state('Frontend Developer')
  let mengikuti = $state(false)

  function toggle() {
    mengikuti = !mengikuti
  }
</script>

<article class="profil">
  <h2>{nama}</h2>
  <p>{peran}</p>

  <button class:aktif={mengikuti} onclick={toggle}>
    {mengikuti ? 'Mengikuti' : 'Ikuti'}
  </button>
</article>

<style>
  .profil {
    max-width: 24rem;
    padding: 1.5rem;
    border: 1px solid #e5e7eb;
    border-radius: 1rem;
  }

  button {
    padding: 0.5rem 1rem;
    border: 0;
    border-radius: 999px;
    background: #eee;
    cursor: pointer;
  }

  button.aktif {
    background: #ff3e00;
    color: white;
  }
</style>
```

## 📌 Ringkasan

- File `.svelte` berisi script, markup, dan style.
- Interpolasi `{}` hanya untuk ekspresi, bukan statement.
- Atribut bisa dinamis dan memakai shorthand.
- `{@html}` berbahaya untuk input pengguna.
- `{@const}` dan `{@debug}` membantu di dalam template.
- Svelte 5 memakai `onclick`, bukan `on:click`.

## 🧪 Latihan

1. Buat komponen profil dengan nama, peran, dan tombol follow.
2. Tampilkan harga dengan format Rupiah.
3. Buat komponen `Kartu` dan pakai dua kali dengan isi berbeda.
4. Gunakan `{@const}` untuk menghitung diskon di dalam `{#each}`.
5. Ganti satu `on:click` dari tutorial lama menjadi `onclick`.

::: tip 💡 Tips
Jika editor menandai `on:click` sebagai usang, itu tanda Anda sedang mencampur sintaks Svelte 4 dan 5. Pilih satu gaya dan konsisten.
:::
