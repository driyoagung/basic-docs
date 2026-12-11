---
title: "Bab 24 — Svelte 4 → 5 & Cheat Sheet"
---

# 🔄 Bab 24 — Svelte 4 → 5 & Cheat Sheet

> 🎯 **Tujuan Bab:** memigrasikan pola Svelte 4 ke Svelte 5 dan memiliki referensi cepat sehari-hari.

## 24.1 🧠 Dua Mode

Svelte 5 mendukung:

- **legacy mode** — komponen lama tanpa runes tetap berjalan;
- **runes mode** — komponen memakai `$state`, `$props`, `$derived`, `$effect`.

Jangan mencampur pola slot legacy dengan runes di komponen yang sama. Migrasikan per komponen.

Untuk memaksa runes:

```js
// svelte.config.js
export default {
  compilerOptions: {
    runes: true,
  },
}
```

## 24.2 🔁 State

**Svelte 4**

```svelte
<script>
  let count = 0
  $: doubled = count * 2

  function tambah() {
    count += 1
  }
</script>
```

**Svelte 5**

```svelte
<script>
  let count = $state(0)
  let doubled = $derived(count * 2)

  function tambah() {
    count += 1
  }
</script>
```

## 24.3 📦 Props

**Svelte 4**

```svelte
<script>
  export let nama
  export let umur = 0
</script>
```

**Svelte 5**

```svelte
<script>
  let { nama, umur = 0 } = $props()
</script>
```

Rest props:

```svelte
<script>
  let { nama, ...sisa } = $props()
</script>

<div {...sisa}>{nama}</div>
```

Dua arah:

```svelte
<script>
  let { value = $bindable() } = $props()
</script>

<input bind:value />
```

## 24.4 🖱️ Event

**Svelte 4**

```svelte
<button on:click={simpan}>Simpan</button>
<input on:input={(e) => cari(e.currentTarget.value)} />
```

**Svelte 5**

```svelte
<button onclick={simpan}>Simpan</button>
<input oninput={(e) => cari(e.currentTarget.value)} />
```

Modifier event lama diganti logika eksplisit:

```svelte
<form
  onsubmit={(e) => {
    e.preventDefault()
    kirim()
  }}
>
```

## 24.5 📡 Event Komponen

**Svelte 4**

```svelte
<script>
  import { createEventDispatcher } from 'svelte'
  const dispatch = createEventDispatcher()
</script>

<button on:click={() => dispatch('simpan', { id: 1 })}>
  Simpan
</button>
```

**Svelte 5**

```svelte
<script>
  let { onsimpan } = $props()
</script>

<button onclick={() => onsimpan?.({ id: 1 })}>
  Simpan
</button>
```

Callback prop lebih eksplisit dan mudah dilacak.

## 24.6 🧩 Slot → Snippet

**Svelte 4**

```svelte
<!-- Kartu.svelte -->
<div class="kartu">
  <slot />
</div>
```

```svelte
<Kartu>
  <p>Isi kartu</p>
</Kartu>
```

**Svelte 5**

```svelte
<!-- Kartu.svelte -->
<script>
  let { children } = $props()
</script>

<div class="kartu">
  {@render children?.()}
</div>
```

```svelte
<Kartu>
  <p>Isi kartu</p>
</Kartu>
```

Named slot menjadi named snippet:

```svelte
<!-- Panel.svelte -->
<script>
  let { header, children } = $props()
</script>

<header>{@render header?.()}</header>
<main>{@render children?.()}</main>
```

```svelte
<Panel>
  {#snippet header()}
    <h2>Judul</h2>
  {/snippet}

  <p>Isi panel</p>
</Panel>
```

Slot props menjadi parameter snippet:

```svelte
{#snippet baris(item)}
  <li>{item.nama}</li>
{/snippet}

{@render baris({ nama: 'Belajar Svelte' })}
```

## 24.7 ⏱️ Lifecycle

| Svelte 4 | Svelte 5 |
|---|---|
| `onMount` | `onMount` (tetap) |
| `onDestroy` | `onDestroy` (tetap) |
| `beforeUpdate` | `$effect.pre` |
| `afterUpdate` | `$effect` |
| `tick` | `tick` (tetap) |

```svelte
<script>
  import { onMount } from 'svelte'

  onMount(() => {
    console.log('mount')
  })
</script>
```

`$effect` hanya berjalan di browser, setelah DOM diperbarui.

## 24.8 🏪 Store

Store Svelte 4 tetap didukung:

```js
import { writable } from 'svelte/store'

export const count = writable(0)
```

```svelte
<script>
  import { count } from '$lib/stores'
</script>

<p>{$count}</p>
```

Untuk state bersama baru, pertimbangkan `.svelte.js`:

```js
// src/lib/state/counter.svelte.js
export const counter = $state({ nilai: 0 })
```

Store klasik tetap berguna untuk interoperabilitas.

## 24.9 🧭 SvelteKit 2

| SvelteKit 1 | SvelteKit 2 |
|---|---|
| `throw redirect(...)` | `redirect(...)` |
| `throw error(...)` | `error(...)` |
| `$app/stores` | `$app/state` (versi baru) |
| `event.url` | tetap |
| `cookies.set` | tetap, opsi lebih ketat |

Contoh:

```js
import { error, redirect } from '@sveltejs/kit'

if (!locals.user) redirect(303, '/login')
if (!data) error(404, 'Tidak ditemukan')
```

## 24.10 🧰 Cheat Sheet Runes

| Kebutuhan | Rune |
|---|---|
| State reaktif | `$state()` |
| Nilai turunan | `$derived()` |
| Turunan kompleks | `$derived.by(() => ...)` |
| Efek samping | `$effect()` |
| Efek sebelum DOM | `$effect.pre()` |
| Props | `$props()` |
| Prop dua arah | `$bindable()` |
| Debug | `$inspect()` |
| Snapshot proxy | `$state.snapshot()` |
| State immutable besar | `$state.raw()` |

## 24.11 ⚠️ Kesalahan Umum Migrasi

- Menulis `$state` di file `.js` biasa, bukan `.svelte.js`/`.svelte`.
- Mengubah nilai `$derived` secara manual.
- Memakai `$effect` untuk menghitung nilai turunan.
- Mencampur `<slot>` legacy dan `children` snippet.
- Lupa mengganti `on:click` menjadi `onclick`.
- Mengandalkan `createEventDispatcher` di komponen runes baru.
- Mengimpor `$app/stores` padahal ingin API `$app/state` terbaru.
- Menguji komponen lama dan baru dengan asumsi event yang sama.

## 24.12 ✅ Checklist Migrasi

- [ ] Update Svelte dan SvelteKit.
- [ ] Jalankan `npm run check`.
- [ ] Migrasikan state ke `$state`.
- [ ] Migrasikan props ke `$props`.
- [ ] Ganti event directive ke event prop.
- [ ] Ganti slot ke snippet.
- [ ] Ganti dispatch ke callback prop.
- [ ] Uji ulang form, modal, dan komponen dinamis.
- [ ] Hapus pola legacy yang tidak lagi diperlukan.

## 24.13 🧭 Datang dari React/Vue

| Konsep | React | Vue | Svelte 5 |
|---|---|---|---|
| State lokal | `useState` | `ref` / `reactive` | `$state` |
| Nilai turunan | `useMemo` | `computed` | `$derived` |
| Efek samping | `useEffect` | `watch` | `$effect` |
| Props | props | `defineProps` | `$props` |
| Event | `onClick` | `@click` | `onclick` |
| Event anak → induk | callback prop | `emit` | callback prop |
| Slot | `children` | `<slot>` | snippet `children` |
| State global | Context/Zustand | Pinia | `.svelte.js` / store |
| Routing | React Router | Vue Router | SvelteKit |
| Data server | Server Component/API | `useAsyncData` | `+page.server.js` |

Yang paling sering menjebak: di Svelte, event bukan `on:click` lagi, dan komponen tidak mengirim event lewat dispatcher. Gunakan callback prop.

## 📌 Ringkasan

- Svelte 5 memperkenalkan runes untuk reaktivitas eksplisit.
- Props, event, dan slot memiliki padanan baru.
- Store dan lifecycle lama masih banyak yang berjalan.
- Migrasi bertahap per komponen lebih aman.
- `npm run check` adalah alat bantu utama.

## 🧪 Latihan

1. Migrasikan satu komponen `export let` ke `$props`.
2. Ganti `on:click` menjadi `onclick`.
3. Ganti `<slot />` dengan `children` snippet.
4. Ganti `createEventDispatcher` dengan callback prop.
5. Migrasikan `$:` menjadi `$derived`.

::: tip 💡 Tips
Jangan migrasi seluruh aplikasi sekaligus. Mulai dari komponen daun (tanpa anak), lalu naik ke layout dan halaman.
:::
