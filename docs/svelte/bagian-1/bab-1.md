---
title: "Bab 1 — Apa itu Svelte?"
---

# 📘 Bab 1 — Apa itu Svelte?

> 🎯 **Tujuan Bab:** memahami apa yang Svelte lakukan, mengapa pendekatannya berbeda, dan bagaimana posisinya terhadap SvelteKit.

## 1.1 🤔 Masalah yang Ingin Dipecahkan

Framework UI pada umumnya mengirim **runtime** ke browser. Runtime inilah yang membandingkan virtual DOM, menjadwalkan render, dan memperbarui tampilan saat state berubah.

Svelte mengambil jalan lain: **kompilasi**.

```text
React/Vue:
kode sumber ──→ bundler ──→ kode + runtime framework ──→ browser

Svelte:
kode sumber ──→ compiler Svelte ──→ JavaScript yang memperbarui DOM
                                  ──→ browser (runtime minimal)
```

Artinya, sebagian pekerjaan yang biasanya dilakukan saat aplikasi berjalan sudah diselesaikan saat build.

## 1.2 ⚙️ Filosofi Compiler

Saat Anda menulis:

```svelte
<script>
  let nama = $state('Budi')
</script>

<h1>Halo, {nama}!</h1>
<button onclick={() => nama = 'Sari'}>Ganti</button>
```

Compiler mengetahui bahwa teks di `<h1>` bergantung pada `nama`. Ketika `nama` berubah, Svelte memperbarui bagian DOM itu saja — tanpa virtual DOM dan tanpa menjalankan ulang seluruh komponen.

> 💡 **Analogi:** React/Vue seperti membawa penerjemah ke dalam rapat. Svelte seperti menerjemahkan naskah sebelum rapat.

## 1.3 🧩 Komponen: Satu File, Tiga Bagian

Komponen Svelte adalah file `.svelte`:

```svelte
<script>
  let jumlah = $state(0)
</script>

<button onclick={() => jumlah++}>
  Diklik {jumlah} kali
</button>

<style>
  button {
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
  }
</style>
```

Tiga bagian:

| Bagian | Isi |
|---|---|
| `<script>` | Logika, state, import |
| Markup | HTML + ekspresi `{}` + blok `{#if}`, `{#each}` |
| `<style>` | CSS yang otomatis di-scope ke komponen |

Tidak ada class component, tidak ada fungsi render terpisah, dan tidak ada template string.

## 1.4 🕰️ Sejarah Singkat

| Versi | Tahun | Hal penting |
|---|---|---|
| Svelte 1 | 2016 | Proyek awal Rich Harris |
| Svelte 2 | 2017 | Penyempurnaan komponen |
| Svelte 3 | 2019 | Reaktivitas `$:` dan compiler modern |
| Svelte 4 | 2023 | Peningkatan tooling dan TypeScript |
| **Svelte 5** | 2024 | **Runes**: `$state`, `$derived`, `$effect`, `$props` |

Svelte 5 bukan sekadar tambahan fitur. Model reaktivitasnya berubah: dari “variabel atas dianggap reaktif” menjadi **runes eksplisit**.

```svelte
<!-- Svelte 4 -->
<script>
  let count = 0
  $: double = count * 2
</script>

<!-- Svelte 5 -->
<script>
  let count = $state(0)
  let double = $derived(count * 2)
</script>
```

Ebook ini memakai cara baru. Tabel migrasi lengkap ada di Bab 24.

## 1.5 🧭 Svelte vs SvelteKit

| | Svelte | SvelteKit |
|---|---|---|
| Peran | Library/compiler UI | Framework aplikasi |
| Mengatur | Komponen, state, styling | Routing, SSR, data, form, API, deployment |
| Analogi | React | Next.js / Remix |
| Analogi Vue | Vue | Nuxt |

Anda bisa memakai Svelte tanpa SvelteKit untuk widget atau halaman statis. Untuk aplikasi dengan route, autentikasi, dan database, SvelteKit adalah pilihan default.

## 1.6 🌍 Siapa yang Memakai Svelte?

Svelte dipakai untuk:

- situs konten dan dokumentasi;
- dashboard dan alat internal;
- aplikasi interaktif yang menuntut bundle kecil;
- prototipe dan produk startup;
- komponen yang disematkan di aplikasi lain.

Ekosistemnya lebih kecil daripada React, jadi untuk kebutuhan library khusus, React masih lebih mudah. Trade-off ini dibahas jujur di Bab 2.

## 1.7 🔎 Mengapa Terasa Seperti HTML/JS Biasa?

Karena memang sebagian besar begitu:

```svelte
<script>
  let produk = $state([
    { id: 1, nama: 'Keyboard', harga: 750000 },
    { id: 2, nama: 'Mouse', harga: 250000 },
  ])
</script>

<ul>
  {#each produk as p (p.id)}
    <li>{p.nama} — Rp{p.harga.toLocaleString('id-ID')}</li>
  {/each}
</ul>
```

Tidak ada `.map()` di dalam JSX. Tidak ada `v-for`. Markup terlihat seperti HTML, dengan blok yang jelas.

Namun “mirip HTML” bukan berarti “tanpa konsep baru”. Anda tetap perlu memahami:

- runes dan reaktivitas;
- alur data props;
- siklus hidup komponen;
- cara SvelteKit memuat data dan memproses form.

## 📌 Ringkasan

- Svelte adalah compiler yang mengubah komponen menjadi JavaScript efisien.
- Satu file `.svelte` berisi logika, markup, dan CSS scoped.
- Svelte 5 memakai Runes; sintaks Svelte 4 berbeda.
- Svelte adalah library UI; SvelteKit adalah framework full stack.
- Svelte terasa dekat dengan HTML, tetapi tetap punya model reaktivitas sendiri.

## 🧪 Latihan

1. Jelaskan perbedaan compiler dan runtime framework dengan kata sendiri.
2. Sebutkan tiga bagian file `.svelte`.
3. Apa perbedaan Svelte dan SvelteKit?
4. Tulis komponen yang menampilkan nama dan tombol untuk menggantinya.
5. Cari satu tutorial Svelte di internet; tandai apakah ia memakai Svelte 4 atau Svelte 5.

::: tip 💡 Tips
Saat mencari jawaban, tambahkan kata **“Svelte 5”** atau **“runes”** pada pencarian. Banyak jawaban lama masih memakai `$:` dan `export let`.
:::
