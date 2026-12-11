# 🧡 Ebook Svelte & SvelteKit — Dari Nol Sampai Aplikasi Full Stack
### Svelte 5 (Runes) · SvelteKit · Perbandingan dengan React & Vue

---

> 🎯 **Untuk Siapa Ebook Ini?**
> - Developer yang sudah paham **HTML, CSS, dan JavaScript dasar**
> - Pembaca yang sudah mengenal **React atau Vue** dan penasaran dengan pendekatan Svelte (ada peta istilah khusus untuk kalian)
> - Pemula yang ingin memulai framework frontend dengan sintaks yang paling mendekati HTML biasa

---

> 💡 **Asumsi yang Dipakai di Struktur Ini**
> - **Svelte 5** dengan **Runes** (`$state`, `$derived`, `$effect`, `$props`)
> - **SvelteKit 2** sebagai framework full stack
> - **TypeScript** diperkenalkan bertahap (opsional di awal, dibahas khusus di Bab 14)
> - Project akhir: **Task Board (Kanban) full stack** dengan autentikasi dan database. Bisa diganti sesuai kebutuhan Anda
>
> ⚠️ **Peringatan versi untuk pembaca:** banyak tutorial dan jawaban di internet masih memakai
> sintaks **Svelte 3/4** (`let count = 0`, `$:`, `on:click`, `export let`, `<slot>`). Svelte 5 masih
> bisa menjalankan sebagian sintaks lama, tetapi ebook ini mengajarkan cara **baru (Runes)**
> dan memberi tabel pemetaan di Bab 24.

---

## 🤔 Apa yang Membuat Svelte Berbeda?

```
REACT & VUE (runtime framework):
Kode Anda ──→ dikirim ke browser BERSAMA library framework
              (library inilah yang menjalankan komponen: virtual DOM, scheduler, dsb.)

SVELTE (compiler):
Kode Anda ──→ DIKOMPILASI saat build menjadi JavaScript yang langsung
              memperbarui DOM ──→ dikirim ke browser
              (sebagian besar "pekerjaan framework" selesai sebelum aplikasi berjalan)
```

> 💡 **Analogi:**
> React dan Vue seperti **membawa penerjemah** ke dalam rapat: dia ikut
> bekerja sepanjang rapat. Svelte seperti **menerjemahkan naskah sebelum rapat**:
> yang dibawa ke ruangan sudah dalam bahasa yang dimengerti.

---

## 🔄 Svelte vs React vs Vue — Gambaran Singkat

| Aspek | **Svelte** | **React** | **Vue** |
|---|---|---|---|
| **Pendekatan** | Compiler | Library + runtime (virtual DOM) | Framework + runtime (virtual DOM) |
| **Template** | Mirip HTML + sintaks `{}` | JSX (HTML di dalam JavaScript) | Template HTML + direktif (`v-if`, `v-for`) |
| **Reaktivitas** | Runes (`$state`) berbasis *signal* | `useState` + re-render komponen | `ref`/`reactive` berbasis Proxy |
| **Styling** | **CSS scoped bawaan** | Tidak bawaan (CSS Modules, Tailwind, styled-components, dll.) | `<style scoped>` |
| **Animasi/transisi** | **Bawaan** (`transition:`, `animate:`) | Library terpisah (mis. Framer Motion) | `<Transition>` bawaan |
| **State global** | Rune di file `.svelte.js` / store bawaan | Context / Redux / Zustand | Pinia (resmi) |
| **Meta-framework** | **SvelteKit** | Next.js, Remix, dll. | Nuxt |
| **Ekosistem & lowongan** | Lebih kecil | Terbesar | Besar |

> ⚠️ Tabel ringkas ini dijabarkan lengkap dengan kode di **Bab 2**.

---

## 🧰 Tech Stack

| Tool | Fungsi |
|---|---|
| **Svelte 5** | Framework UI (compiler) |
| **SvelteKit 2** | Routing, SSR, data loading, form actions, API route |
| **Vite** | Dev server & build tool |
| **TypeScript** | Tipe (opsional) |
| **Drizzle ORM / Prisma** | Akses database (pilih salah satu di Bab 21) |
| **Vitest + Playwright** | Unit/komponen test dan end-to-end test |
| **Tailwind CSS** | (Opsional) utilitas styling |

---

## 🗺️ Peta Perjalanan Belajar

```
🟢 BAGIAN I    Mengenal Svelte                          → Bab 1  – 3
🔵 BAGIAN II   Fondasi Svelte                           → Bab 4  – 8
🟣 BAGIAN III  Fitur Khas Svelte                        → Bab 9  – 12
🟠 BAGIAN IV   Komposisi Lanjutan & TypeScript          → Bab 13 – 14
🔴 BAGIAN V    SvelteKit                                → Bab 15 – 19
🟡 BAGIAN VI   Autentikasi & Database                   → Bab 20 – 21
⚫ BAGIAN VII  Testing & Performa                       → Bab 22 – 23
🔁 BAGIAN VIII Migrasi & Pindah dari React/Vue          → Bab 24
🏆 BAGIAN IX   Project: Task Board Full Stack           → Bab 25
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total: 9 Bagian | 25 Bab
```

---

## ⭐ Bab Paling Kritis

| Prioritas | Bab | Mengapa Kritis |
|---|---|---|
| 🥇 | **Bab 5** — Reaktivitas dengan Runes | Inti cara berpikir Svelte 5 |
| 🥈 | **Bab 12** — State Bersama (`.svelte.js`) | Cara berbagi state antar komponen tanpa library tambahan |
| 🥉 | **Bab 16** — Load Function & Data Fetching | Pola utama pengambilan data di SvelteKit |
| 🏅 | **Bab 17** — Form Actions | Cara SvelteKit menangani form dan mutasi data |

---

---

# 🟢 BAGIAN I — Mengenal Svelte

---

## 📖 Bab 1 — Apa itu Svelte?

- 1.1 🤔 Apa itu Svelte dan masalah yang ingin dipecahkan
- 1.2 ⚙️ Filosofi **compiler**: pekerjaan dipindahkan dari browser ke waktu build
- 1.3 🧩 Komponen di Svelte: satu file `.svelte` = markup + logika + style
- 1.4 🕰️ Sejarah singkat: Svelte 1 → 3 → 4 → **5 (Runes)**, dan apa yang berubah
- 1.5 🧭 Svelte vs **SvelteKit**: library UI vs framework full stack (analogi React vs Next.js, Vue vs Nuxt)
- 1.6 🌍 Siapa yang memakai Svelte dan jenis aplikasi yang cocok
- 1.7 🔎 Mengapa banyak orang menyebut Svelte "terasa seperti menulis HTML/JS biasa"

---

## 📖 Bab 2 — Svelte vs React vs Vue ⭐

> 🎯 Bab ini menjawab pertanyaan paling sering dari pembaca: **"Kenapa Svelte, bukan
> yang sudah saya kenal?"** Dibahas jujur: keunggulan **dan** trade-off-nya.

### 2.1 💻 Kode yang Sama di Tiga Framework

```jsx
// REACT
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  const double = count * 2
  return (
    <button onClick={() => setCount(count + 1)}>
      {count} × 2 = {double}
    </button>
  )
}
```

```vue
<!-- VUE (script setup) -->
<script setup>
import { ref, computed } from 'vue'
const count = ref(0)
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">{{ count }} × 2 = {{ double }}</button>
</template>
```

```svelte
<!-- SVELTE 5 -->
<script>
  let count = $state(0)
  let double = $derived(count * 2)
</script>

<button onclick={() => count++}>{count} × 2 = {double}</button>
```

### 2.2 🧠 Perbedaan Cara Kerja

| Topik | React | Vue | Svelte |
|---|---|---|---|
| **Saat state berubah** | Fungsi komponen dijalankan ulang, lalu virtual DOM dibandingkan | Efek reaktif memicu render ulang komponen terkait | Hanya bagian DOM yang bergantung pada state itu yang diperbarui |
| **Aturan khusus** | Aturan hooks, array dependensi `useEffect`, immutability | `.value` pada `ref`, beda `ref` vs `reactive` | Ubah variabel `$state` langsung (termasuk object/array) |
| **Optimasi manual** | `useMemo`, `useCallback`, `memo` (sebagian bisa dibantu React Compiler) | Jarang diperlukan | Jarang diperlukan |
| **Mengubah array/object** | Harus membuat salinan baru | Mutasi langsung diperbolehkan | Mutasi langsung diperbolehkan (`$state` reaktif dalam) |
| **Dari mana tampilan ditulis** | Di dalam JavaScript (JSX) | Template terpisah dari `<script>` | Markup di bawah `<script>`, dengan sintaks `{#if}`, `{#each}` |

### 2.3 🗺️ Peta Istilah: Dari React / Vue ke Svelte

| Konsep | React | Vue | **Svelte 5** |
|---|---|---|---|
| State lokal | `useState` | `ref()` | `$state()` |
| Nilai turunan | `useMemo` / hitung biasa | `computed()` | `$derived()` |
| Efek samping | `useEffect` | `watch` / `watchEffect` | `$effect()` |
| Props | parameter fungsi | `defineProps()` | `$props()` |
| Two-way binding | `value` + `onChange` | `v-model` | `bind:value` |
| Kondisional | `{cond && <X/>}` | `v-if` | `{#if cond}` |
| Looping | `.map()` + `key` | `v-for` + `:key` | `{#each list as item (item.id)}` |
| Slot / children | `children` | `<slot>` | `{@render children()}` (snippet) |
| Event | `onClick` | `@click` | `onclick` |
| Lifecycle mount | `useEffect(..., [])` | `onMounted` | `onMount` |
| Context | `createContext` | `provide/inject` | `setContext/getContext` |
| State global | Redux / Zustand | Pinia | Rune di file `.svelte.js` |
| Loading async di template | Suspense / library | `<Suspense>` (eksperimental) | `{#await promise}` |
| Meta-framework | Next.js | Nuxt | **SvelteKit** |
| Routing | React Router / Next | Vue Router / Nuxt | Routing berbasis file SvelteKit |

### 2.4 ✅ Keunggulan Svelte

| Keunggulan | Penjelasan |
|---|---|
| **Kode lebih ringkas** | Lebih sedikit boilerplate untuk hal yang sama (lihat contoh counter) |
| **Tanpa virtual DOM** | Update langsung ke DOM berdasarkan dependensi yang dikompilasi |
| **Bundle umumnya kecil** | Runtime kecil; keuntungan paling terasa di aplikasi kecil-menengah |
| **Reaktivitas sederhana** | Tidak ada aturan hooks atau array dependensi manual |
| **Fitur bawaan** | Scoped CSS, transisi, animasi, binding form, `{#await}`, store |
| **Kurva belajar landai** | Sintaks dekat dengan HTML/CSS/JS yang sudah dikenal |
| **Pengalaman developer** | Pesan error ramah, peringatan aksesibilitas (a11y) langsung saat kompilasi |

> ⚠️ **Catatan jujur:** klaim "lebih cepat" sangat bergantung pada aplikasi dan
> cara menulis kodenya. Benchmark umum sering menunjukkan Svelte unggul di
> ukuran dan kecepatan update, tetapi pada aplikasi nyata yang ditulis dengan baik,
> **ketiga framework sama-sama cukup cepat**. Pilih berdasarkan kecocokan tim, bukan hanya angka.

### 2.4b ⚠️ Trade-off & Kekurangan Svelte

| Kekurangan | Dampak |
|---|---|
| **Ekosistem lebih kecil** | Lebih sedikit library, template, dan komponen UI siap pakai dibanding React |
| **Pasar kerja lebih kecil** | Lowongan Svelte jauh lebih sedikit daripada React |
| **Sumber belajar bercampur versi** | Banyak tutorial lama (Svelte 3/4) yang berbeda dengan Svelte 5 |
| **Sintaks khusus** | `{#if}`, `$state`, dll. harus dipelajari; tidak bisa sekadar "JavaScript biasa" seperti JSX |
| **Tooling & integrasi** | Beberapa library pihak ketiga hanya menyediakan versi React/Vue |
| **Komunitas lebih kecil** | Pertanyaan niche lebih sulit ditemukan jawabannya |

### 2.5 🎯 Kapan Memilih yang Mana?

| Situasi | Kecenderungan Pilihan |
|---|---|
| Butuh ekosistem terbesar, banyak library, mudah merekrut | **React** |
| Tim campuran, ingin template yang familiar & dokumentasi kuat | **Vue** |
| Ingin kode ringkas, performa baik, project baru/kecil-menengah | **Svelte** |
| Situs konten/aplikasi interaktif ringan | **Svelte** (SvelteKit) |
| Sudah ada codebase besar di React/Vue | Tetap, kecuali ada alasan kuat |
| Belajar untuk karier (lowongan banyak) | **React** (Svelte sebagai nilai tambah) |

### 2.6 Sub-topik

- 2.6.1 Mengapa "tanpa virtual DOM" tidak otomatis berarti "selalu lebih cepat"
- 2.6.2 Fine-grained reactivity (signals): ide yang kini juga dipakai framework lain
- 2.6.3 Konvergensi: ketiga framework saling meminjam ide
- 2.6.4 Bagaimana React Compiler dan Vue (mode eksperimental tanpa VDOM) memengaruhi perbandingan
- 2.6.5 Pertanyaan umum: "Apakah Svelte siap production?" dan "Apakah Svelte akan ditinggalkan?"

---

## 📖 Bab 3 — Setup & Struktur Project

```bash
# Membuat project dengan CLI resmi
npx sv create task-board
cd task-board
npm install
npm run dev
# Buka http://localhost:5173
```

### 3.1 🗂️ Struktur Project SvelteKit

```
task-board/
├── src/
│   ├── routes/              ← ⭐ Routing berbasis folder & file
│   │   ├── +page.svelte     ← Halaman "/"
│   │   └── +layout.svelte   ← Layout bersama
│   ├── lib/                 ← Kode reusable (alias $lib)
│   │   └── components/
│   ├── app.html             ← Template HTML dasar
│   └── hooks.server.js      ← Hook server (auth, logging)
├── static/                  ← File statis
├── svelte.config.js         ← Konfigurasi Svelte & adapter
├── vite.config.js
└── package.json
```

- 3.2 Pilihan saat `sv create`: TypeScript, ESLint, Prettier, Vitest, Playwright, Tailwind
- 3.3 Setup editor: ekstensi **Svelte for VS Code**
- 3.4 Svelte tanpa SvelteKit (pakai Vite saja) dan kapan itu masuk akal
- 3.5 Perintah penting: `dev`, `build`, `preview`, `check`
- 3.6 Alias `$lib` dan konvensi struktur folder

---

---

# 🔵 BAGIAN II — Fondasi Svelte

---

## 📖 Bab 4 — Anatomi Komponen & Template

```svelte
<script>
  let nama = 'Budi'
  const tahun = new Date().getFullYear()
</script>

<h1>Halo, {nama}!</h1>
<p>Tahun {tahun}</p>

<style>
  h1 { color: darkorange; }   /* hanya berlaku di komponen ini */
</style>
```

- 4.1 Tiga bagian file `.svelte`: `<script>`, markup, `<style>`
- 4.2 Interpolasi `{ekspresi}`, atribut dinamis, dan *shorthand* (`{nama}`)
- 4.3 Memakai komponen lain (import & penggunaan)
- 4.4 Menampilkan HTML mentah dengan `{@html}` (dan bahaya XSS)
- 4.5 `{@const}` dan `{@debug}`
- 4.6 Event handler sebagai atribut: `onclick`, `oninput`, dan modifier lewat fungsi
- 4.7 🎬 Studi kasus: kartu profil statis → mulai dibuat interaktif

---

## 📖 Bab 5 — Reaktivitas dengan Runes ⭐

### 5.1 ✨ `$state`, `$derived`, `$effect`

```svelte
<script>
  let item = $state([])
  let teks = $state('')
  let jumlah = $derived(item.length)

  function tambah() {
    item.push({ id: crypto.randomUUID(), teks })   // mutasi langsung → reaktif
    teks = ''
  }

  $effect(() => {
    document.title = `${jumlah} tugas`              // efek samping
  })
</script>

<input bind:value={teks} />
<button onclick={tambah}>Tambah</button>
<p>{jumlah} tugas</p>
```

### 5.2 Sub-topik

- 5.2.1 `$state`: reaktivitas dalam pada object dan array (Proxy), dan `$state.raw` untuk data besar yang tidak perlu reaktif dalam
- 5.2.2 `$derived` vs `$derived.by()` untuk logika turunan yang lebih panjang
- 5.2.3 `$effect`: kapan dipakai, kapan **tidak** (jangan memakai `$effect` untuk menghitung nilai; pakai `$derived`)
- 5.2.4 Cleanup di `$effect` (return fungsi)
- 5.2.5 `$effect.pre`, `$inspect` untuk debugging
- 5.2.6 Aturan penting: runes adalah bagian dari bahasa (bukan fungsi biasa), hanya dipakai di posisi tertentu
- 5.2.7 Mengapa Svelte 5 menggantikan `$:` dan `let` otomatis reaktif milik Svelte 4
- 5.2.8 🎬 Studi kasus: daftar tugas dengan total, filter selesai/belum, dan persist ke `localStorage`

---

## 📖 Bab 6 — Control Flow & Event

```svelte
{#if tugas.length === 0}
  <p>Belum ada tugas.</p>
{:else}
  <ul>
    {#each tugas as t (t.id)}
      <li class:selesai={t.selesai}>{t.teks}</li>
    {/each}
  </ul>
{/if}
```

- 6.1 `{#if}`, `{:else if}`, `{:else}`
- 6.2 `{#each}`: index, **key** `(item.id)`, `{:else}` untuk daftar kosong
- 6.3 `{#await}`: menampilkan loading / hasil / error langsung di template
- 6.4 `{#key}`: memaksa komponen dibuat ulang saat nilai berubah
- 6.5 Event handler, meneruskan event, dan event di komponen
- 6.6 Callback props sebagai pengganti `createEventDispatcher` (Svelte 4)
- 6.7 🎬 Studi kasus: daftar produk dengan loading, error, dan state kosong

---

## 📖 Bab 7 — Props & Komposisi Dasar

```svelte
<!-- Tombol.svelte -->
<script>
  let { label, varian = 'primary', onklik } = $props()
</script>

<button class={varian} onclick={onklik}>{label}</button>
```

- 7.1 `$props()`: destructuring, nilai default, rest props (`...sisa`)
- 7.2 Meneruskan props ke elemen HTML (spread)
- 7.3 `$bindable`: props yang bisa di-`bind:` dari parent
- 7.4 Aturan aliran data: mengubah props dan kapan sebaiknya memakai callback
- 7.5 Perbandingan dengan props React dan `defineProps` Vue
- 7.6 🎬 Studi kasus: membuat `Button`, `Card`, `Badge` yang reusable

---

## 📖 Bab 8 — Binding & Form

- 8.1 `bind:value` untuk input teks, angka, textarea, dan select
- 8.2 `bind:checked`, `bind:group` (radio & checkbox)
- 8.3 `bind:this` untuk mengakses elemen DOM
- 8.4 Binding pada dimensi dan media (`bind:clientWidth`, `bind:currentTime`)
- 8.5 Validasi form di sisi klien (pendahuluan sebelum Form Actions)
- 8.6 Input terkontrol di Svelte vs React (mengapa lebih sederhana)
- 8.7 🎬 Studi kasus: form pendaftaran dengan validasi dan pesan error per field

---

---

# 🟣 BAGIAN III — Fitur Khas Svelte

---

## 📖 Bab 9 — Styling

- 9.1 **CSS scoped otomatis**: bagaimana Svelte menghindari bentrok class
- 9.2 `:global()` dan kapan dibutuhkan
- 9.3 Class dinamis: `class:nama={kondisi}` dan atribut `class` dengan object/array
- 9.4 `style:` directive untuk style inline dinamis
- 9.5 CSS custom properties yang diteruskan ke komponen (`--warna`)
- 9.6 Tailwind CSS di SvelteKit
- 9.7 Dark mode sederhana
- 9.8 Peringatan CSS tidak terpakai (*unused CSS*) saat kompilasi
- 9.9 Perbandingan dengan CSS Modules / styled-components (React) dan `<style scoped>` (Vue)

---

## 📖 Bab 10 — Transisi & Animasi

```svelte
<script>
  import { fade, slide } from 'svelte/transition'
  import { flip } from 'svelte/animate'
</script>

{#each tugas as t (t.id)}
  <li transition:slide animate:flip>{t.teks}</li>
{/each}
```

- 10.1 `transition:`, `in:`, `out:` dan transisi bawaan (`fade`, `fly`, `slide`, `scale`, `blur`)
- 10.2 Parameter transisi (durasi, delay, easing)
- 10.3 `animate:flip` untuk daftar yang berubah urutan
- 10.4 `crossfade` untuk perpindahan antar daftar (efek "kartu pindah kolom")
- 10.5 Transisi kustom
- 10.6 `Tween` dan `Spring` untuk nilai yang bergerak halus
- 10.7 Menghormati preferensi *reduced motion*
- 10.8 🎬 Studi kasus: kartu tugas yang pindah antar kolom dengan animasi halus (dipakai di project akhir)

---

## 📖 Bab 11 — Lifecycle & Actions

- 11.1 `onMount`, `onDestroy` (dan hubungannya dengan `$effect`)
- 11.2 Menangani kode yang hanya jalan di browser (`browser` dari `$app/environment`)
- 11.3 **Actions** (`use:`): logika reusable yang menempel pada elemen
- 11.4 Contoh action: klik di luar elemen, fokus otomatis, tooltip, lazy-load gambar
- 11.5 Perbandingan dengan custom hook (React) dan composable/directive (Vue)
- 11.6 Attachments (pendekatan baru untuk elemen) — pengenalan dan catatan versi
- 11.7 🎬 Studi kasus: dropdown yang menutup saat klik di luar

---

## 📖 Bab 12 — State Bersama: Store & `.svelte.js` ⭐

### 12.1 🌐 State Global dengan Runes

```js
// src/lib/keranjang.svelte.js
export const keranjang = $state({ item: [] })

export function tambah(produk) {
  keranjang.item.push(produk)
}

export function total() {
  return keranjang.item.reduce((a, p) => a + p.harga, 0)
}
```

```svelte
<script>
  import { keranjang, tambah } from '$lib/keranjang.svelte.js'
</script>

<p>{keranjang.item.length} item</p>
```

### 12.2 Sub-topik

- 12.2.1 Mengapa file harus berakhiran `.svelte.js` / `.svelte.ts`
- 12.2.2 Membungkus state dalam class atau fungsi untuk enkapsulasi
- 12.2.3 **Store klasik** (`writable`, `readable`, `derived`) dan sintaks `$store`; kapan masih relevan
- 12.2.4 **Context API** (`setContext` / `getContext`): state per-pohon komponen, penting untuk SSR
- 12.2.5 ⚠️ Bahaya state global di server: data bocor antar pengguna pada SSR
- 12.2.6 Perbandingan dengan Redux/Zustand (React) dan Pinia (Vue)
- 12.2.7 🎬 Studi kasus: keranjang belanja & tema aplikasi yang dipakai di banyak komponen

---

---

# 🟠 BAGIAN IV — Komposisi Lanjutan & TypeScript

---

## 📖 Bab 13 — Snippets, Children & Elemen Khusus

```svelte
<!-- Kartu.svelte -->
<script>
  let { judul, children, footer } = $props()
</script>

<div class="kartu">
  <h3>{judul}</h3>
  {@render children?.()}
  {@render footer?.()}
</div>
```

- 13.1 `{#snippet}` dan `{@render}`: pengganti `<slot>` yang lebih fleksibel
- 13.2 `children` (konten default) dan snippet bernama
- 13.3 Snippet dengan parameter (mirip scoped slot / render props)
- 13.4 Komponen generik berbasis snippet (mis. tabel yang me-render baris kustom)
- 13.5 Elemen khusus: `<svelte:window>`, `<svelte:document>`, `<svelte:body>`, `<svelte:head>`, `<svelte:element>`, `<svelte:boundary>`
- 13.6 Menangani error di komponen dengan `<svelte:boundary>`
- 13.7 Komponen dinamis (merender komponen dari variabel)
- 13.8 🎬 Studi kasus: komponen `Modal` dan `DataTable` yang fleksibel

---

## 📖 Bab 14 — TypeScript di Svelte

- 14.1 Mengaktifkan TypeScript: `<script lang="ts">`
- 14.2 Mengetik props dengan `$props()` dan interface/type
- 14.3 Mengetik `$state` dan `$derived`
- 14.4 Tipe untuk event, snippet, dan komponen generik (`generics`)
- 14.5 Tipe otomatis SvelteKit (`PageData`, `ActionData`, `$types`)
- 14.6 `svelte-check`: memeriksa tipe di seluruh project
- 14.7 Kesalahan tipe yang sering ditemui pemula
- 14.8 Hubungan dengan ebook TypeScript

---

---

# 🔴 BAGIAN V — SvelteKit

> 🎯 **Tujuan:** Membangun aplikasi lengkap: routing, pengambilan data,
> form, API, dan deployment.

---

## 📖 Bab 15 — Routing & Layout

```
src/routes/
├── +layout.svelte            ← layout untuk semua halaman
├── +page.svelte              ← /
├── tugas/
│   ├── +page.svelte          ← /tugas
│   └── [id]/
│       └── +page.svelte      ← /tugas/123   (parameter dinamis)
└── (auth)/                   ← grup route (tidak muncul di URL)
    └── login/+page.svelte    ← /login
```

- 15.1 Routing berbasis file: `+page.svelte`, `+layout.svelte`, `+error.svelte`
- 15.2 Route dinamis `[id]`, opsional `[[opsional]]`, rest `[...sisa]`
- 15.3 Layout bersarang dan **grup route** `(nama)`
- 15.4 Navigasi: `<a href>` biasa sudah cukup (navigasi client-side otomatis), `goto()`, `beforeNavigate`
- 15.5 Preloading data saat hover (`data-sveltekit-preload-data`)
- 15.6 State halaman dari `$app/state` / `$app/stores` (`page`, `navigating`)
- 15.7 Halaman error kustom dan 404
- 15.8 Perbandingan dengan routing Next.js dan Nuxt

---

## 📖 Bab 16 — Load Function & Data Fetching ⭐

```js
// src/routes/tugas/+page.server.js
import { db } from '$lib/server/db'

export async function load({ locals }) {
  const tugas = await db.tugas.findMany({ where: { userId: locals.user.id } })
  return { tugas }      // tersedia di +page.svelte sebagai `data.tugas`
}
```

```svelte
<!-- +page.svelte -->
<script>
  let { data } = $props()
</script>

{#each data.tugas as t (t.id)}
  <p>{t.judul}</p>
{/each}
```

- 16.1 `+page.js` (universal, jalan di server **dan** klien) vs `+page.server.js` (hanya server)
- 16.2 Kapan memakai yang mana (akses database & secret → server)
- 16.3 Parameter `load`: `params`, `url`, `fetch`, `locals`, `cookies`, `parent`
- 16.4 `fetch` khusus SvelteKit (kredensial, URL relatif, deduplikasi)
- 16.5 Data dari layout vs data dari halaman, dan `await parent()`
- 16.6 Streaming data lambat dengan promise
- 16.7 `invalidate`, `invalidateAll`, dan `depends` untuk memuat ulang data
- 16.8 Folder `$lib/server`: kode yang dijamin tidak bocor ke klien
- 16.9 Perbandingan dengan `useEffect` (React) dan `useFetch`/`useAsyncData` (Nuxt)
- 16.10 🎬 Studi kasus: halaman daftar & detail tugas dengan paginasi lewat query string

---

## 📖 Bab 17 — Form Actions ⭐

```js
// +page.server.js
import { fail, redirect } from '@sveltejs/kit'

export const actions = {
  buat: async ({ request, locals }) => {
    const form = await request.formData()
    const judul = form.get('judul')?.toString().trim()

    if (!judul) return fail(400, { judul, error: 'Judul wajib diisi' })

    await db.tugas.create({ data: { judul, userId: locals.user.id } })
    redirect(303, '/tugas')
  }
}
```

```svelte
<script>
  import { enhance } from '$app/forms'
  let { form } = $props()
</script>

<form method="POST" action="?/buat" use:enhance>
  <input name="judul" value={form?.judul ?? ''} />
  {#if form?.error}<p>{form.error}</p>{/if}
  <button>Tambah</button>
</form>
```

- 17.1 Konsep: form HTML biasa yang diproses di server (jalan **tanpa JavaScript** juga)
- 17.2 `actions` default dan bernama (`?/nama`)
- 17.3 `fail()` untuk mengembalikan error validasi
- 17.4 **`use:enhance`**: peningkatan progresif, tanpa reload halaman penuh
- 17.5 Kustomisasi `enhance` (loading state, optimistic UI, mereset form)
- 17.6 Validasi dengan **Zod** di sisi server
- 17.7 Upload file lewat form action
- 17.8 Perbandingan dengan Server Actions (Next.js)
- 17.9 🎬 Studi kasus: CRUD tugas lengkap memakai form actions

---

## 📖 Bab 18 — API Route, Hooks & Middleware

- 18.1 Endpoint API dengan `+server.js` (`GET`, `POST`, dst.)
- 18.2 Mengembalikan JSON, stream, dan mengatur header
- 18.3 `hooks.server.js`: `handle` untuk autentikasi, logging, header keamanan
- 18.4 `handleError` dan `handleFetch`
- 18.5 `event.locals`: membawa data (misal user) ke semua `load` dan action
- 18.6 Urutan beberapa hook dengan `sequence`
- 18.7 Environment variable: `$env/static/private`, `$env/dynamic/private`, `$env/static/public`
- 18.8 Kapan memakai API route vs load/form action

---

## 📖 Bab 19 — Mode Render & Deployment

- 19.1 SSR, CSR, dan **prerendering**: opsi `ssr`, `csr`, `prerender` per halaman/layout
- 19.2 Membangun situs statis (SSG) vs aplikasi server
- 19.3 **Adapter**: `adapter-auto`, `adapter-node`, `adapter-static`, Vercel, Cloudflare, Netlify
- 19.4 Hydration: apa yang terjadi di browser setelah HTML dari server tiba
- 19.5 SEO: `<svelte:head>`, meta tag, sitemap
- 19.6 Menjalankan di VPS (Node adapter + reverse proxy)
- 19.7 Deploy ke platform serverless dan hal yang perlu diperhatikan (koneksi database)
- 19.8 Checklist sebelum go-live

---

---

# 🟡 BAGIAN VI — Autentikasi & Database

---

## 📖 Bab 20 — Autentikasi & Sesi

- 20.1 Konsep sesi vs token, dan mengapa cookie `httpOnly` aman
- 20.2 Membuat login/register dengan form actions
- 20.3 Hash password (argon2/bcrypt) dan **jangan simpan password polos**
- 20.4 Menyimpan sesi di database + cookie, dan membacanya di `hooks.server.js`
- 20.5 Melindungi route: redirect di `load` atau di `handle`
- 20.6 Opsi library: **Better Auth**, **Auth.js**, atau Lucia sebagai referensi pola
- 20.7 OAuth (Google/GitHub): alur singkat
- 20.8 CSRF, pengaturan cookie (`SameSite`, `secure`), dan rate limiting
- 20.9 🎬 Studi kasus: login → dashboard terproteksi

---

## 📖 Bab 21 — Database dengan Drizzle / Prisma

- 21.1 Memilih ORM: **Drizzle** (ringan, dekat SQL) vs **Prisma** (skema deklaratif)
- 21.2 Konfigurasi koneksi dan menaruhnya di `$lib/server`
- 21.3 Skema, migrasi, dan seed
- 21.4 Query dari `load` dan form action
- 21.5 Relasi: user → board → kolom → tugas
- 21.6 Transaksi (mis. memindahkan tugas dan memperbarui urutan)
- 21.7 Pooling & serverless: perhatian khusus
- 21.8 Merujuk ke ebook MySQL/PostgreSQL dan Prisma untuk pendalaman

---

---

# ⚫ BAGIAN VII — Testing & Performa

---

## 📖 Bab 22 — Testing

- 22.1 Strategi: unit, komponen, dan end-to-end
- 22.2 **Vitest** untuk fungsi dan modul `.svelte.js`
- 22.3 Menguji komponen dengan `@testing-library/svelte`
- 22.4 Menguji `load` dan form action (dengan data tiruan)
- 22.5 **Playwright** untuk end-to-end (login, buat tugas, pindah kolom)
- 22.6 Cara menguji komponen yang memakai runes
- 22.7 Menjalankan test di CI

---

## 📖 Bab 23 — Performa, Aksesibilitas & Debugging

- 23.1 Mengukur: Lighthouse, Web Vitals, `vite-bundle-visualizer`
- 23.2 Code splitting otomatis per route dan *lazy loading*
- 23.3 Optimasi gambar dan font
- 23.4 `$state.raw` dan menghindari reaktivitas dalam yang tidak perlu pada data besar
- 23.5 Kesalahan performa yang umum (`$effect` berlebihan, daftar besar tanpa key/virtualisasi)
- 23.6 **Aksesibilitas**: peringatan a11y dari kompilator Svelte dan cara mengatasinya
- 23.7 Debugging: `$inspect`, `{@debug}`, Svelte DevTools, `svelte-check`
- 23.8 Pesan error umum dan cara membacanya

---

---

# 🔁 BAGIAN VIII — Migrasi & Pindah dari React/Vue

---

## 📖 Bab 24 — Svelte 4 → 5 dan Cheat Sheet Perpindahan

### 24.1 🗺️ Svelte 4 → Svelte 5

| Svelte 4 | Svelte 5 |
|---|---|
| `let count = 0` (otomatis reaktif) | `let count = $state(0)` |
| `$: double = count * 2` | `let double = $derived(count * 2)` |
| `$: { efek }` | `$effect(() => { ... })` |
| `export let nama` | `let { nama } = $props()` |
| `on:click={...}` | `onclick={...}` |
| `<slot />` | `{@render children()}` |
| `createEventDispatcher` | callback props |
| `new Component({ target })` | `mount(Component, { target })` |

- 24.2 Mode kompatibilitas Svelte 4 dan migrasi bertahap
- 24.3 Alat migrasi otomatis dan hal yang tetap perlu dicek manual
- 24.4 Membaca tutorial lama dengan benar (mengenali sintaks Svelte 3/4)

### 24.5 ⚛️ Dari React ke Svelte

- 24.5.1 Berhenti memikirkan "re-render": komponen berjalan sekali
- 24.5.2 Mengganti `useEffect` berantai dengan `$derived` dan event handler
- 24.5.3 Immutability → mutasi langsung
- 24.5.4 JSX → template Svelte
- 24.5.5 Library React yang punya padanan di Svelte (dan yang tidak)

### 24.6 💚 Dari Vue ke Svelte

- 24.6.1 `ref/reactive` → `$state`
- 24.6.2 `v-model`, `v-if`, `v-for` → `bind:`, `{#if}`, `{#each}`
- 24.6.3 Composable → fungsi/class di `.svelte.js`
- 24.6.4 Pinia → state di `.svelte.js` / context
- 24.6.5 Nuxt → SvelteKit

---

---

# 🏆 BAGIAN IX — Project: Task Board Full Stack

---

## 📖 Bab 25 — Project: Task Board (Kanban) dengan SvelteKit

### 25.1 🎯 Yang Akan Dibangun

| Fitur | Teknologi / Konsep |
|---|---|
| Register & login | Form actions, sesi cookie, `hooks.server.js` |
| Daftar board per user | `load` server + database |
| Kolom & kartu tugas | `{#each}` ber-key, komponen reusable |
| Tambah/edit/hapus kartu | Form actions + `use:enhance` |
| Pindah kartu antar kolom dengan animasi | `animate:flip`, `crossfade` |
| State tema & preferensi | `.svelte.js` + context |
| Validasi | Zod di server |
| Optimistic UI | `enhance` kustom |
| Testing | Vitest + Playwright |
| Deployment | Adapter sesuai platform |

### 25.2 📁 Struktur Folder

```
src/
├── lib/
│   ├── components/
│   │   ├── ui/            (Button, Modal, Badge)
│   │   ├── KartuTugas.svelte
│   │   └── Kolom.svelte
│   ├── server/
│   │   ├── db.js
│   │   ├── schema.js
│   │   └── auth.js
│   └── state/
│       └── tema.svelte.js
├── routes/
│   ├── (auth)/login/, register/
│   ├── board/
│   │   ├── +page.server.js          ← daftar board
│   │   └── [id]/
│   │       ├── +page.server.js      ← load + actions
│   │       └── +page.svelte
│   └── +layout.svelte
└── hooks.server.js
```

### 25.3 🚀 Urutan Pengerjaan

```
Step 1 ─ Setup project (sv create), TypeScript opsional, struktur folder
Step 2 ─ Komponen UI dasar (Button, Modal, KartuTugas, Kolom)
Step 3 ─ Skema database & migrasi
Step 4 ─ Register/login + sesi + hooks.server.js
Step 5 ─ Halaman daftar board (load) & tambah board (form action)
Step 6 ─ Halaman board: kolom & kartu, CRUD dengan form actions
Step 7 ─ Pindah kartu + animasi flip/crossfade
Step 8 ─ Optimistic UI & penanganan error
Step 9 ─ Testing (unit, komponen, e2e)
Step 10 ─ Optimasi, a11y, lalu deploy
```

### 25.4 ✅ Checklist Akhir

```
Fondasi:     ☐ Memakai Runes konsisten        ☐ Tidak ada $effect yang seharusnya $derived
Data:        ☐ Akses DB hanya di $lib/server   ☐ Validasi server-side (Zod)
Keamanan:    ☐ Password di-hash               ☐ Cookie httpOnly/secure/SameSite
State:       ☐ Tidak ada state global pengguna di server (risiko bocor antar user)
UX:          ☐ Loading/empty/error state       ☐ Aksesibilitas lolos peringatan a11y
Kualitas:    ☐ svelte-check bersih             ☐ Test e2e alur utama
Deploy:      ☐ Adapter sesuai platform         ☐ Environment variable terpasang
```

---

## 📊 Ringkasan Struktur Final

```
🧡 EBOOK SVELTE & SVELTEKIT
│
├── 🟢 BAGIAN I    — Mengenal Svelte                       Bab 1  – 3
│   ├── Bab 1  ─ Apa itu Svelte?
│   ├── Bab 2  ─ Svelte vs React vs Vue ⭐
│   └── Bab 3  ─ Setup & Struktur Project
│
├── 🔵 BAGIAN II   — Fondasi Svelte                        Bab 4  – 8
│   ├── Bab 4  ─ Anatomi Komponen & Template
│   ├── Bab 5  ─ Reaktivitas dengan Runes ⭐
│   ├── Bab 6  ─ Control Flow & Event
│   ├── Bab 7  ─ Props & Komposisi Dasar
│   └── Bab 8  ─ Binding & Form
│
├── 🟣 BAGIAN III  — Fitur Khas Svelte                     Bab 9  – 12
│   ├── Bab 9  ─ Styling
│   ├── Bab 10 ─ Transisi & Animasi
│   ├── Bab 11 ─ Lifecycle & Actions
│   └── Bab 12 ─ State Bersama: Store & .svelte.js ⭐
│
├── 🟠 BAGIAN IV   — Komposisi Lanjutan & TypeScript       Bab 13 – 14
│   ├── Bab 13 ─ Snippets, Children & Elemen Khusus
│   └── Bab 14 ─ TypeScript di Svelte
│
├── 🔴 BAGIAN V    — SvelteKit                             Bab 15 – 19
│   ├── Bab 15 ─ Routing & Layout
│   ├── Bab 16 ─ Load Function & Data Fetching ⭐
│   ├── Bab 17 ─ Form Actions ⭐
│   ├── Bab 18 ─ API Route, Hooks & Middleware
│   └── Bab 19 ─ Mode Render & Deployment
│
├── 🟡 BAGIAN VI   — Autentikasi & Database                Bab 20 – 21
│   ├── Bab 20 ─ Autentikasi & Sesi
│   └── Bab 21 ─ Database dengan Drizzle / Prisma
│
├── ⚫ BAGIAN VII  — Testing & Performa                    Bab 22 – 23
│   ├── Bab 22 ─ Testing
│   └── Bab 23 ─ Performa, Aksesibilitas & Debugging
│
├── 🔁 BAGIAN VIII — Migrasi & Pindah dari React/Vue       Bab 24
│   └── Bab 24 ─ Svelte 4 → 5 dan Cheat Sheet Perpindahan
│
└── 🏆 BAGIAN IX   — Project: Task Board Full Stack        Bab 25
    └── Bab 25 ─ Project: Task Board (Kanban) dengan SvelteKit

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total    :  9 Bagian  |  25 Bab
Prasyarat:  HTML, CSS, JavaScript dasar
Fokus    :  Svelte 5 (Runes) + SvelteKit 2
Project  :  Task Board Full Stack (auth, database, animasi)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

*Ebook Svelte & SvelteKit — Dari Nol Sampai Aplikasi Full Stack*
