---
title: "Bab 12 — State Bersama: Store & .svelte.js"
---

# 🌐 Bab 12 — State Bersama: Store & `.svelte.js` ⭐

> 🎯 **Tujuan Bab:** berbagi state antar komponen dengan Runes, store klasik, dan context — tanpa menambah library.

## 12.1 🌍 State Global dengan Runes

File harus berakhiran `.svelte.js` atau `.svelte.ts`:

`src/lib/state/keranjang.svelte.js`:

```js
export const keranjang = $state({
  item: [],
})

export function tambah(produk) {
  keranjang.item.push(produk)
}

export function hapus(id) {
  keranjang.item = keranjang.item.filter((p) => p.id !== id)
}

export function total() {
  return keranjang.item.reduce((a, p) => a + p.harga, 0)
}
```

Pemakaian:

```svelte
<script>
  import { keranjang, tambah, total } from '$lib/state/keranjang.svelte.js'
</script>

<p>{keranjang.item.length} item — Rp{total().toLocaleString('id-ID')}</p>
<button onclick={() => tambah({ id: 1, nama: 'Keyboard', harga: 750000 })}>
  Tambah
</button>
```

Kenapa harus `.svelte.js`? Karena rune perlu dikenali compiler. Di file `.js` biasa, `$state` bukan rune.

## 12.2 🏗️ Enkapsulasi dengan Class

```js
class Keranjang {
  item = $state([])

  total = $derived(
    this.item.reduce((a, p) => a + p.harga, 0)
  )

  tambah(produk) {
    this.item.push(produk)
  }

  hapus(id) {
    this.item = this.item.filter((p) => p.id !== id)
  }
}

export const keranjang = new Keranjang()
```

Class membuat state dan operasi tetap satu paket. Komponen tidak bisa mengganti `keranjang` secara sembarangan.

## 12.3 🗃️ Store Klasik

Store masih didukung dan relevan untuk library atau pola lama.

```js
import { writable, derived, get } from 'svelte/store'

export const count = writable(0)
export const double = derived(count, ($count) => $count * 2)

export function increment() {
  count.update((n) => n + 1)
}

export function reset() {
  count.set(0)
}

export function nilaiSekarang() {
  return get(count)
}
```

Di komponen, gunakan prefiks `$`:

```svelte
<script>
  import { count, double, increment } from '$lib/stores/counter.js'
</script>

<button onclick={increment}>
  {$count} × 2 = {$double}
</button>
```

| Kebutuhan | Runes `.svelte.js` | Store klasik |
|---|---|---|
| Kode baru | ✅ Disarankan | Bisa |
| Library lama | Bisa | ✅ Umum |
| Auto-subscription `$store` | Tidak | ✅ |
| Reaktivitas dalam object | ✅ | Tidak otomatis |
| SSR | Hati-hati | Hati-hati |

## 12.4 🧭 Context API

Context membagikan state ke pohon komponen tanpa props berantai.

`src/lib/state/tema.svelte.js`:

```js
import { getContext, setContext } from 'svelte'

const KEY = Symbol('tema')

export function setTema() {
  const tema = $state({ mode: 'terang' })

  setContext(KEY, tema)
  return tema
}

export function getTema() {
  return getContext(KEY)
}
```

`+layout.svelte`:

```svelte
<script>
  import { setTema } from '$lib/state/tema.svelte.js'
  const tema = setTema()
</script>

<button onclick={() => tema.mode = tema.mode === 'terang' ? 'gelap' : 'terang'}>
  Ganti tema
</button>

{@render children()}
```

Komponen anak:

```svelte
<script>
  import { getTema } from '$lib/state/tema.svelte.js'
  const tema = getTema()
</script>

<p>Mode: {tema.mode}</p>
```

`setContext` dan `getContext` hanya boleh dipanggil saat inisialisasi komponen, bukan di dalam event handler atau `$effect`.

## 12.5 ⚠️ Bahaya State Global di SSR

Di server, modul bisa bertahan antar request. Jika Anda menyimpan data pengguna di state global:

```js
// ❌ berbahaya di server
export const user = $state(null)
```

Pengguna A bisa melihat data pengguna B pada request berikutnya.

Aturan:

- data per pengguna → `event.locals` di `hooks.server.js`, session/cookie, atau database;
- state UI murni (tema, sidebar) → boleh global;
- state yang dibuat per request → context di pohon komponen atau `locals`;
- jangan menyimpan objek request/response di module global.

## 12.6 🛒 Studi Kasus: Keranjang

`src/lib/state/keranjang.svelte.js`:

```js
class Keranjang {
  item = $state([])
  total = $derived(this.item.reduce((a, p) => a + p.harga * p.jumlah, 0))

  tambah(produk) {
    const ada = this.item.find((p) => p.id === produk.id)
    if (ada) {
      ada.jumlah++
    } else {
      this.item.push({ ...produk, jumlah: 1 })
    }
  }

  kurangi(id) {
    const item = this.item.find((p) => p.id === id)
    if (!item) return

    item.jumlah--
    if (item.jumlah <= 0) {
      this.item = this.item.filter((p) => p.id !== id)
    }
  }

  kosongkan() {
    this.item = []
  }
}

export const keranjang = new Keranjang()
```

`Keranjang.svelte`:

```svelte
<script>
  import { keranjang } from '$lib/state/keranjang.svelte.js'
</script>

<h2>Keranjang</h2>

{#each keranjang.item as item (item.id)}
  <div class="baris">
    <span>{item.nama}</span>
    <span>{item.jumlah} × Rp{item.harga.toLocaleString('id-ID')}</span>
    <button onclick={() => keranjang.kurangi(item.id)}>−</button>
  </div>
{:else}
  <p>Keranjang kosong.</p>
{/each}

<strong>Total: Rp{keranjang.total.toLocaleString('id-ID')}</strong>
<button onclick={() => keranjang.kosongkan()}>Kosongkan</button>
```

## 12.7 🗺️ Perbandingan

| Kebutuhan | React | Vue | Svelte |
|---|---|---|---|
| State global | Redux/Zustand | Pinia | `.svelte.js` + Runes |
| State per pohon | Context | `provide/inject` | `setContext/getContext` |
| Store lama | Redux | Vuex | `svelte/store` |
| Auto-subscription | `useSelector` | `storeToRefs` | `$store` |

## 📌 Ringkasan

- Runes bisa dipakai di file `.svelte.js` untuk state global.
- Class membantu enkapsulasi state dan aksi.
- Store klasik tetap ada dan berguna untuk library.
- Context cocok untuk state per pohon komponen.
- Jangan menyimpan data pengguna di state global server.

## 🧪 Latihan

1. Buat state keranjang di `.svelte.js`.
2. Tambahkan fungsi tambah, kurangi, dan total.
3. Buat tema dengan context.
4. Buat store klasik `writable` dan `derived`.
5. Jelaskan mengapa state pengguna global berbahaya di SSR.

::: tip 💡 Tips
Mulai dari state lokal. Naikkan ke context jika hanya satu cabang pohon yang butuh. Naikkan ke global hanya jika benar-benar dipakai lintas halaman.
:::
