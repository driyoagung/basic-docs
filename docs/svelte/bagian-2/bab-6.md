---
title: "Bab 6 — Control Flow & Event"
---

# 🔀 Bab 6 — Control Flow & Event

> 🎯 **Tujuan Bab:** merender kondisi, daftar, dan state async di template, serta menangani event dengan pola Svelte 5.

## 6.1 🔀 `{#if}`

```svelte
<script>
  let masuk = $state(false)
</script>

{#if masuk}
  <p>Selamat datang!</p>
{:else}
  <button onclick={() => masuk = true}>Masuk</button>
{/if}
```

Dengan `{:else if}`:

```svelte
{#if stok === 0}
  <p>Habis</p>
{:else if stok < 5}
  <p>Stok menipis: {stok}</p>
{:else}
  <p>Tersedia</p>
{/if}
```

## 6.2 🔁 `{#each}`

```svelte
<script>
  let produk = $state([
    { id: 1, nama: 'Keyboard' },
    { id: 2, nama: 'Mouse' },
  ])
</script>

<ul>
  {#each produk as p (p.id)}
    <li>{p.nama}</li>
  {/each}
</ul>
```

Key `(p.id)` penting saat daftar berubah urutan atau dihapus. Tanpa key, Svelte memakai index dan bisa salah mempertahankan state komponen.

Index:

```svelte
{#each produk as p, i (p.id)}
  <li>{i + 1}. {p.nama}</li>
{/each}
```

Daftar kosong:

```svelte
{#each produk as p (p.id)}
  <li>{p.nama}</li>
{:else}
  <p>Belum ada produk.</p>
{/each}
```

## 6.3 ⏳ `{#await}`

```svelte
<script>
  let janji = $state(fetch('/api/produk').then((r) => r.json()))
</script>

{#await janji}
  <p>Memuat...</p>
{:then data}
  <p>{data.length} produk ditemukan.</p>
{:catch error}
  <p>Gagal: {error.message}</p>
{/await}
```

Bentuk singkat:

```svelte
{#await janji then data}
  <p>{data.length} produk</p>
{/await}
```

> ⚠️ `{#await}` cocok untuk data yang memang berupa promise di komponen. Di SvelteKit, data biasanya sudah dimuat lewat `load` sebelum halaman dirender (Bab 16).

## 6.4 🔑 `{#key}`

Membuat ulang blok saat nilai berubah:

```svelte
{#key halaman}
  <KomponenBerat />
{/key}
```

Berguna untuk:

- mereset state komponen;
- memicu ulang animasi masuk;
- memuat ulang iframe atau media.

Jangan memakai `{#key}` untuk semua hal; itu membuang dan membuat ulang DOM.

## 6.5 🖱️ Event di Svelte 5

```svelte
<script>
  function simpan(e) {
    e.preventDefault()
    console.log('disimpan')
  }
</script>

<form onsubmit={simpan}>
  <button>Simpan</button>
</form>
```

Event handler menerima event DOM biasa. Beberapa hal yang sering dipakai:

```svelte
<input
  onfocus={(e) => e.currentTarget.select()}
  onkeydown={(e) => {
    if (e.key === 'Enter') simpan()
  }}
/>
```

| Svelte 4 | Svelte 5 |
|---|---|
| `on:click={fn}` | `onclick={fn}` |
| `on:input={fn}` | `oninput={fn}` |
| `on:submit\|preventDefault` | `onsubmit={(e) => { e.preventDefault(); fn() }}` |
| `on:keydown\|enter` | `onkeydown={(e) => e.key === 'Enter' && fn()}` |

## 6.6 📣 Event dari Komponen

Svelte 5 mendorong **callback props**, bukan `createEventDispatcher`.

`Tombol.svelte`:

```svelte
<script>
  let { label, onklik } = $props()
</script>

<button onclick={onklik}>{label}</button>
```

Parent:

```svelte
<script>
  import Tombol from '$lib/components/Tombol.svelte'
</script>

<Tombol label="Simpan" onklik={() => alert('tersimpan')} />
```

Jika komponen perlu meneruskan event DOM apa adanya, terima dan spread:

```svelte
<script>
  let { ...sisa } = $props()
</script>

<button {...sisa}>Klik</button>
```

Lalu:

```svelte
<Tombol onclick={() => console.log('klik')} />
```

## 6.7 🧭 Event Bubbling

Event DOM tetap bubbling seperti biasa:

```svelte
<div onclick={() => console.log('div')}>
  <button onclick={() => console.log('tombol')}>Klik</button>
</div>
```

Keduanya berjalan. Hentikan dengan:

```svelte
<button onclick={(e) => e.stopPropagation()}>Klik</button>
```

## 6.8 🎬 Studi Kasus: Daftar Produk

```svelte
<script>
  let status = $state('memuat')
  let produk = $state([])
  let error = $state(null)

  async function muat() {
    status = 'memuat'
    error = null

    try {
      const res = await fetch('/api/produk')
      if (!res.ok) throw new Error('Gagal memuat produk')
      produk = await res.json()
      status = 'sukses'
    } catch (e) {
      error = e.message
      status = 'gagal'
    }
  }

  muat()
</script>

{#if status === 'memuat'}
  <p>Memuat produk...</p>
{:else if status === 'gagal'}
  <p>Error: {error}</p>
  <button onclick={muat}>Coba lagi</button>
{:else if produk.length === 0}
  <p>Tidak ada produk.</p>
{:else}
  <ul>
    {#each produk as p (p.id)}
      <li>{p.nama} — Rp{p.harga.toLocaleString('id-ID')}</li>
    {/each}
  </ul>
{/if}
```

Di SvelteKit, bagian `muat()` biasanya diganti `load` server dan `{#await}` atau data yang sudah siap.

## 📌 Ringkasan

- `{#if}` untuk kondisi, `{#each}` untuk daftar.
- Selalu beri key pada daftar yang bisa berubah.
- `{#await}` menangani loading, hasil, dan error.
- `{#key}` membuat ulang blok saat nilai berubah.
- Svelte 5 memakai `onclick`, bukan `on:click`.
- Komunikasi komponen memakai callback props.

## 🧪 Latihan

1. Buat daftar belanja dengan `{#each}` dan key.
2. Tampilkan state kosong dengan `{:else}`.
3. Buat komponen `Tombol` dengan callback `onklik`.
4. Simulasikan loading/error/sukses dengan `{#if}`.
5. Ganti `on:click` dari tutorial lama menjadi `onclick`.

::: tip 💡 Tips
Key yang baik adalah ID stabil, bukan index. Index berubah saat item dihapus dan bisa membuat state komponen tertukar.
:::
