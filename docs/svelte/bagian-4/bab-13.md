---
title: "Bab 13 — Snippets, Children & Elemen Khusus"
---

# 🧵 Bab 13 — Snippets, Children & Elemen Khusus

> 🎯 **Tujuan Bab:** membuat komponen yang fleksibel dengan snippet dan memakai elemen khusus Svelte dengan tepat.

## 13.1 🧩 `{#snippet}` dan `{@render}`

Snippet adalah blok markup yang bisa dipanggil ulang.

```svelte
{#snippet tombol(label)}
  <button class="utama">{label}</button>
{/snippet}

{@render tombol('Simpan')}
{@render tombol('Batal')}
```

Snippet menggantikan `<slot>` di Svelte 5. Snippet bisa didefinisikan di komponen mana pun dan dirender di tempat lain.

## 13.2 👶 `children`

Konten di antara tag komponen menjadi snippet `children`.

`Kartu.svelte`:

```svelte
<script>
  let { judul, children } = $props()
</script>

<section class="kartu">
  {#if judul}
    <h3>{judul}</h3>
  {/if}
  {@render children?.()}
</section>
```

Pemakaian:

```svelte
<Kartu judul="Ringkasan">
  <p>3 tugas selesai.</p>
</Kartu>
```

Gunakan `children?.()` agar aman jika komponen dipakai tanpa isi.

## 13.3 🏷️ Snippet Bernama

`Kartu.svelte`:

```svelte
<script>
  let { judul, children, footer } = $props()
</script>

<section class="kartu">
  <h3>{judul}</h3>
  {@render children?.()}
  <footer>
    {@render footer?.()}
  </footer>
</section>
```

Pemakaian:

```svelte
<Kartu judul="Pesanan">
  <p>Total: Rp750.000</p>

  {#snippet footer()}
    <button>Bayar</button>
  {/snippet}
</Kartu>
```

Snippet bernama muncul sebagai props dengan nama yang sama.

## 13.4 🎛️ Snippet dengan Parameter

Mirip scoped slot:

```svelte
{#snippet baris(item, index)}
  <li>{index + 1}. {item.nama}</li>
{/snippet}

<ul>
  {#each produk as p, i (p.id)}
    {@render baris(p, i)}
  {/each}
</ul>
```

Ini berguna saat markup bergantung pada data yang hanya diketahui pemanggil.

## 13.5 📊 Komponen Tabel Generik

`DataTable.svelte`:

```svelte
<script>
  let { kolom, baris, row } = $props()
</script>

<table>
  <thead>
    <tr>
      {#each kolom as k}
        <th>{k}</th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each baris as item (item.id)}
      <tr>{@render row(item)}</tr>
    {/each}
  </tbody>
</table>
```

Pemakaian:

```svelte
<DataTable kolom={['Nama', 'Harga']} baris={produk}>
  {#snippet row(item)}
    <td>{item.nama}</td>
    <td>Rp{item.harga.toLocaleString('id-ID')}</td>
  {/snippet}
</DataTable>
```

## 13.6 🪟 Elemen Khusus

| Elemen | Fungsi |
|---|---|
| `<svelte:window>` | Event/binding pada `window` |
| `<svelte:document>` | Event pada `document` |
| `<svelte:body>` | Event pada `body` |
| `<svelte:head>` | Title/meta untuk halaman |
| `<svelte:element>` | Merender tag dinamis |
| `<svelte:boundary>` | Menangani error komponen |

### `svelte:window`

```svelte
<svelte:window onkeydown={(e) => {
  if (e.key === 'Escape') tutup()
}} />
```

Binding:

```svelte
<script>
  let lebar = $state(0)
</script>

<svelte:window bind:innerWidth={lebar} />
<p>Lebar jendela: {lebar}px</p>
```

### `svelte:head`

```svelte
<svelte:head>
  <title>Profil — Aplikasi</title>
  <meta name="description" content="Halaman profil pengguna" />
</svelte:head>
```

### `svelte:element`

```svelte
<script>
  let tag = $state('h2')
</script>

<svelte:element this={tag}>Judul dinamis</svelte:element>
```

Pastikan `tag` berasal dari daftar aman, bukan input pengguna bebas.

## 13.7 🛡️ `<svelte:boundary>`

Menangani error di pohon komponen:

```svelte
<svelte:boundary onerror={(error) => console.error(error)}>
  <KomponenBerisiko />

  {#snippet failed(error, reset)}
    <p>Terjadi error: {error.message}</p>
    <button onclick={reset}>Coba lagi</button>
  {/snippet}
</svelte:boundary>
```

Fitur ini tersedia di Svelte 5 versi terbaru. Periksa versi project sebelum memakainya.

## 13.8 🧩 Komponen Dinamis

```svelte
<script>
  import Kartu from '$lib/components/Kartu.svelte'
  import Daftar from '$lib/components/Daftar.svelte'

  let Komponen = $state(Kartu)
</script>

<Komponen judul="Dinamis" />
```

Di Svelte 5, variabel komponen bisa dirender langsung. `<svelte:component>` masih ada untuk kompatibilitas, tetapi bukan cara utama lagi.

## 13.9 🎬 Studi Kasus: Modal

```svelte
<script>
  let { buka = false, onclose, judul, children } = $props()
</script>

{#if buka}
  <div class="overlay" onclick={onclose}>
    <div
      class="modal"
      role="dialog"
      aria-modal="true"
      onclick={(e) => e.stopPropagation()}
    >
      <header>
        <h2>{judul}</h2>
        <button aria-label="Tutup" onclick={onclose}>×</button>
      </header>

      {@render children?.()}
    </div>
  </div>
{/if}
```

Pemakaian:

```svelte
<script>
  import Modal from '$lib/components/Modal.svelte'
  let buka = $state(false)
</script>

<button onclick={() => buka = true}>Buka modal</button>

<Modal {buka} judul="Konfirmasi" onclose={() => buka = false}>
  <p>Yakin ingin menghapus data ini?</p>
</Modal>
```

## 📌 Ringkasan

- Snippet menggantikan slot dan bisa menerima parameter.
- Konten anak tersedia sebagai `children`.
- Snippet bernama memungkinkan komposisi fleksibel.
- Elemen khusus menangani window, head, tag dinamis, dan error.
- `<svelte:boundary>` perlu versi Svelte 5 yang mendukung.

## 🧪 Latihan

1. Buat snippet `tombol` dan render dua kali.
2. Buat `Kartu` dengan `children` dan `footer`.
3. Buat `DataTable` dengan snippet `row`.
4. Tampilkan lebar jendela dengan `svelte:window`.
5. Tambahkan boundary pada komponen yang bisa error.

::: tip 💡 Tips
Snippet membuat komponen fleksibel tanpa prop `renderXxx`. Mulai dari `children`; tambahkan snippet bernama hanya saat ada beberapa slot yang jelas.
:::
