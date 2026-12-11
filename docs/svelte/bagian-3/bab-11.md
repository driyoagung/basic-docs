---
title: "Bab 11 — Lifecycle & Actions"
---

# ♻️ Bab 11 — Lifecycle & Actions

> 🎯 **Tujuan Bab:** menjalankan kode pada waktu yang tepat dan membungkus logika DOM menjadi action reusable.

## 11.1 🚀 `onMount`

```svelte
<script>
  import { onMount } from 'svelte'

  let data = $state(null)

  onMount(async () => {
    const res = await fetch('/api/data')
    data = await res.json()
  })
</script>

{#if data}
  <p>{data.judul}</p>
{:else}
  <p>Memuat...</p>
{/if}
```

`onMount` berjalan setelah komponen terpasang di DOM. Tidak berjalan saat SSR.

Cleanup:

```js
onMount(() => {
  const id = setInterval(() => console.log('tick'), 1000)
  return () => clearInterval(id)
})
```

## 11.2 🧹 `onDestroy`

```svelte
<script>
  import { onDestroy } from 'svelte'

  const id = setInterval(() => console.log('tick'), 1000)

  onDestroy(() => clearInterval(id))
</script>
```

`onDestroy` berjalan saat komponen dilepas. Untuk kebanyakan kasus, cleanup di `$effect` atau return dari `onMount` lebih ringkas.

## 11.3 🌐 Hanya di Browser

Di SvelteKit:

```svelte
<script>
  import { browser } from '$app/environment'

  if (browser) {
    console.log(localStorage.getItem('tema'))
  }
</script>
```

Tanpa SvelteKit:

```js
if (typeof window !== 'undefined') {
  // aman di browser
}
```

Jangan mengakses `window`, `document`, atau `localStorage` di top-level komponen tanpa penjagaan; kode itu juga berjalan saat SSR.

## 11.4 🪝 Actions

Action adalah fungsi yang menempel ke elemen dengan `use:`.

```svelte
<script>
  function fokus(node) {
    node.focus()

    return {
      destroy() {
        // cleanup
      },
    }
  }
</script>

<input use:fokus />
```

Action menerima node dan bisa mengembalikan:

```js
function action(node, parameter) {
  // setup

  return {
    update(parameterBaru) {
      // saat parameter berubah
    },
    destroy() {
      // saat elemen dilepas
    },
  }
}
```

## 11.5 🖱️ Contoh: Klik di Luar

```svelte
<script>
  function klikLuar(node, callback) {
    function handler(event) {
      if (!node.contains(event.target)) {
        callback()
      }
    }

    document.addEventListener('pointerdown', handler)

    return {
      update(cb) {
        callback = cb
      },
      destroy() {
        document.removeEventListener('pointerdown', handler)
      },
    }
  }

  let buka = $state(false)
</script>

<button onclick={() => buka = !buka}>Menu</button>

{#if buka}
  <div use:klikLuar={() => buka = false} class="menu">
    <a href="/profil">Profil</a>
    <a href="/keluar">Keluar</a>
  </div>
{/if}
```

## 11.6 🎯 Contoh: Fokus Otomatis

```svelte
<script>
  function autofocus(node) {
    node.focus()
  }
</script>

<input use:autofocus placeholder="Langsung fokus" />
```

Untuk kasus sederhana, `bind:this` juga cukup. Action berguna saat logika perlu reusable di banyak komponen.

## 11.7 🖼️ Contoh: Lazy Load Gambar

```svelte
<script>
  function lazy(node) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = node
          img.src = img.dataset.src
          observer.unobserve(img)
        }
      })
    })

    observer.observe(node)

    return {
      destroy() {
        observer.disconnect()
      },
    }
  }
</script>

<img use:lazy data-src="/foto-besar.jpg" alt="Foto" />
```

## 11.8 🧷 Attachments

Svelte 5 memperkenalkan **attachments** sebagai cara baru menempelkan logika ke elemen:

```svelte
<script>
  function tooltip(node) {
    node.title = 'Penjelasan tombol'

    return () => {
      node.title = ''
    }
  }
</script>

<button {@attach tooltip}>Simpan</button>
```

Attachments mirip actions, tetapi dirancang untuk komposisi yang lebih baik. Fitur ini tersedia pada versi Svelte 5 terbaru; untuk project yang masih memakai versi lebih lama, gunakan `use:`.

## 11.9 🗺️ Perbandingan

| Kebutuhan | React | Vue | Svelte |
|---|---|---|---|
| Setelah mount | `useEffect(..., [])` | `onMounted` | `onMount` |
| Sebelum unmount | cleanup di effect | `onUnmounted` | `onDestroy` / cleanup |
| Logika DOM reusable | custom hook | directive | action `use:` |

## 11.10 🎬 Studi Kasus: Dropdown

```svelte
<script>
  function klikLuar(node, tutup) {
    function handler(e) {
      if (!node.contains(e.target)) tutup()
    }

    document.addEventListener('pointerdown', handler)
    return {
      update(fn) { tutup = fn },
      destroy() { document.removeEventListener('pointerdown', handler) },
    }
  }

  let buka = $state(false)
</script>

<div class="wrap">
  <button onclick={() => buka = !buka}>Pilih aksi</button>

  {#if buka}
    <div class="menu" use:klikLuar={() => buka = false}>
      <button onclick={() => { buka = false; console.log('edit') }}>Edit</button>
      <button onclick={() => { buka = false; console.log('hapus') }}>Hapus</button>
    </div>
  {/if}
</div>

<style>
  .wrap { position: relative; display: inline-block; }
  .menu {
    position: absolute;
    top: 100%;
    left: 0;
    background: white;
    border: 1px solid #ddd;
    padding: 0.5rem;
    display: grid;
    gap: 0.25rem;
  }
</style>
```

## 📌 Ringkasan

- `onMount` untuk kode setelah komponen terpasang.
- Cleanup mencegah memory leak.
- Cek `browser` sebelum mengakses API browser.
- Actions membungkus logika DOM reusable.
- Attachments adalah pendekatan baru di Svelte 5 terbaru.

## 🧪 Latihan

1. Muat data di `onMount` dan tampilkan loading.
2. Buat action `fokus` untuk input.
3. Buat action klik di luar untuk dropdown.
4. Tambahkan cleanup pada interval.
5. Coba attachment sederhana pada tombol.

::: tip 💡 Tips
Jika logika DOM hanya dipakai sekali, tulis langsung di komponen. Jadikan action saat pola yang sama muncul di beberapa tempat.
:::
