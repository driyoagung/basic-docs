---
title: "Bab 10 — Transisi & Animasi"
---

# 🎬 Bab 10 — Transisi & Animasi

> 🎯 **Tujuan Bab:** memakai transisi dan animasi bawaan Svelte tanpa menambah library berat.

## 10.1 ✨ Transisi Bawaan

```svelte
<script>
  import { fade, fly, slide, scale, blur } from 'svelte/transition'
  let tampil = $state(true)
</script>

<button onclick={() => tampil = !tampil}>Toggle</button>

{#if tampil}
  <div transition:fade>
    Konten dengan fade
  </div>
{/if}
```

| Transisi | Efek |
|---|---|
| `fade` | Opacity |
| `fly` | Geser + opacity |
| `slide` | Tinggi elemen |
| `scale` | Skala + opacity |
| `blur` | Blur + opacity |

## 10.2 ▶️ `in:` dan `out:`

```svelte
<script>
  import { fly, fade } from 'svelte/transition'
  let tampil = $state(true)
</script>

{#if tampil}
  <div in:fly={{ y: 20 }} out:fade>
    Muncul dari bawah
  </div>
{/if}
```

Gunakan `in:`/`out:` jika ingin efek berbeda saat masuk dan keluar.

## 10.3 ⚙️ Parameter

```svelte
<div
  transition:fly={{
    y: 24,
    duration: 300,
    delay: 100,
    easing: (t) => t * t,
  }}
>
  Konten
</div>
```

Parameter umum:

| Parameter | Arti |
|---|---|
| `duration` | Durasi dalam milidetik |
| `delay` | Jeda sebelum animasi |
| `easing` | Fungsi easing |

Svelte menyediakan easing di `svelte/easing`:

```js
import { cubicOut, elasticOut } from 'svelte/easing'
```

## 10.4 🔁 `animate:flip`

Untuk daftar yang berubah urutan:

```svelte
<script>
  import { flip } from 'svelte/animate'
  let item = $state([1, 2, 3, 4])

  function acak() {
    item = [...item].sort(() => Math.random() - 0.5)
  }
</script>

<button onclick={acak}>Acak</button>

<ul>
  {#each item as i (i)}
    <li animate:flip={{ duration: 300 }}>{i}</li>
  {/each}
</ul>
```

`animate:flip` hanya bekerja pada elemen di dalam `{#each}` yang ber-key.

## 10.5 🔄 `crossfade`

Untuk elemen yang “pindah” antar dua daftar:

```svelte
<script>
  import { crossfade } from 'svelte/transition'
  import { cubicOut } from 'svelte/easing'

  const [kirim, terima] = crossfade({
    duration: 300,
    easing: cubicOut,
  })

  let kiri = $state([{ id: 1, teks: 'Tugas A' }])
  let kanan = $state([])

  function pindah(item) {
    kiri = kiri.filter((x) => x.id !== item.id)
    kanan = [...kanan, item]
  }
</script>

<div class="kolom">
  {#each kiri as item (item.id)}
    <button in:terima={{ key: item.id }} out:kirim={{ key: item.id }} onclick={() => pindah(item)}>
      {item.teks}
    </button>
  {/each}
</div>

<div class="kolom">
  {#each kanan as item (item.id)}
    <div in:terima={{ key: item.id }} out:kirim={{ key: item.id }}>
      {item.teks}
    </div>
  {/each}
</div>
```

`key` harus sama di kedua sisi agar Svelte tahu elemen mana yang berpindah.

## 10.6 🌊 Tween & Spring

```svelte
<script>
  import { Tween, Spring } from 'svelte/motion'

  const x = new Tween(0, { duration: 400 })
  const skala = new Spring(1, { stiffness: 0.15, damping: 0.3 })
</script>

<button onclick={() => x.set(200)}>Geser</button>
<button onclick={() => skala.target = 1.5}>Perbesar</button>

<div style="transform: translateX({$x}px) scale({$skala})">
  Kotak
</div>
```

| | `Tween` | `Spring` |
|---|---|---|
| Gerakan | Durasi tetap | Berbasis fisika |
| Cocok untuk | Transisi terukur | Interaksi dinamis |
| Nilai | `$x` | `$skala` |

## 10.7 ♿ Reduced Motion

Hormati preferensi pengguna:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Untuk animasi JavaScript, cek media query:

```js
const kurangi = window.matchMedia('(prefers-reduced-motion: reduce)').matches
```

Jangan memaksa animasi pada pengguna yang meminta gerakan dikurangi.

## 10.8 🎬 Studi Kasus: Kartu Pindah Kolom

```svelte
<script>
  import { flip } from 'svelte/animate'
  import { slide } from 'svelte/transition'

  let kolom = $state([
    { id: 'todo', judul: 'To Do', kartu: [{ id: 1, teks: 'Belajar Svelte' }] },
    { id: 'done', judul: 'Done', kartu: [] },
  ])

  function pindah(kartu, dari, ke) {
    kolom[dari].kartu = kolom[dari].kartu.filter((k) => k.id !== kartu.id)
    kolom[ke].kartu.push(kartu)
  }
</script>

<div class="board">
  {#each kolom as k, i (k.id)}
    <section class="kolom">
      <h3>{k.judul}</h3>

      {#each k.kartu as kartu (kartu.id)}
        <article class="kartu" animate:flip={{ duration: 250 }} transition:slide>
          {kartu.teks}
          {#if i === 0}
            <button onclick={() => pindah(kartu, 0, 1)}>→</button>
          {:else}
            <button onclick={() => pindah(kartu, 1, 0)}>←</button>
          {/if}
        </article>
      {/each}
    </section>
  {/each}
</div>

<style>
  .board { display: flex; gap: 1rem; }
  .kolom { flex: 1; background: #f3f4f6; padding: 1rem; border-radius: 0.75rem; }
  .kartu { background: white; padding: 0.75rem; margin: 0.5rem 0; border-radius: 0.5rem; }
</style>
```

## 📌 Ringkasan

- `transition:` untuk masuk dan keluar sekaligus.
- `in:`/`out:` untuk efek berbeda.
- `animate:flip` untuk daftar ber-key yang berubah urutan.
- `crossfade` untuk perpindahan antar daftar.
- `Tween` dan `Spring` untuk nilai animasi.
- Hormati `prefers-reduced-motion`.

## 🧪 Latihan

1. Tambahkan `fade` pada elemen yang di-toggle.
2. Buat daftar dengan `animate:flip`.
3. Buat dua kolom dengan `crossfade`.
4. Gunakan `Tween` untuk menggeser kotak.
5. Tambahkan aturan reduced motion.

::: tip 💡 Tips
Animasi yang baik terasa cepat dan tidak menghalangi. Jika animasi membuat pengguna menunggu, durasinya terlalu lama atau efeknya berlebihan.
:::
