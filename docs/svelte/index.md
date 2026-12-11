---
layout: home

hero:
  name: "Ebook Svelte & SvelteKit"
  text: "Dari Nol Sampai Aplikasi Full Stack"
  tagline: "Svelte 5 (Runes), SvelteKit 2, TypeScript, database, dan project Task Board — ditulis untuk developer Indonesia."
  actions:
    - theme: brand
      text: "🧡 Mulai Belajar"
      link: /bagian-1/bab-1
    - theme: alt
      text: "📚 Lihat Daftar Bab"
      link: /bagian-1/index
    - theme: alt
      text: "⚖️ Bandingkan dengan React/Vue"
      link: /bagian-1/bab-2

features:
  - icon: 🧡
    title: Svelte 5 & Runes
    details: "Belajar cara baru: $state, $derived, $effect, $props, snippet, dan reaktivitas fine-grained tanpa virtual DOM."
  - icon: ⚖️
    title: Jujur vs React & Vue
    details: "Perbandingan kode, konsep, keunggulan, dan trade-off. Cocok jika Anda sudah mengenal React atau Vue."
  - icon: 🧩
    title: Komponen yang Ringkas
    details: "Satu file .svelte berisi markup, logika, dan CSS scoped. Props, binding, event, transisi, dan actions."
  - icon: 🗺️
    title: SvelteKit dari Dasar
    details: "Routing berbasis file, layout, load function, form actions, API route, hooks, SSR, dan deployment."
  - icon: 🔐
    title: Autentikasi & Database
    details: "Sesi cookie httpOnly, hooks.server.js, Drizzle/Prisma, relasi, transaksi, dan pola aman untuk production."
  - icon: 🏆
    title: Project Task Board
    details: "Bangun Kanban full stack: board, kartu, form actions, testing, dan deploy."
---

## 🎯 Untuk Siapa Ebook Ini?

Ebook ini untuk developer yang sudah paham **HTML, CSS, dan JavaScript dasar** dan ingin membangun aplikasi modern dengan Svelte. Jika Anda sudah pernah memakai React atau Vue, ada peta istilah dan bab migrasi khusus untuk Anda.

Tidak perlu pengalaman Svelte sebelumnya. Yang dibutuhkan: terminal, Node.js, dan rasa ingin tahu.

## 🤔 Mengapa Svelte Berbeda?

```
REACT & VUE (runtime framework):
Kode Anda ──→ dikirim ke browser BERSAMA library framework
              (library yang menjalankan komponen saat aplikasi berjalan)

SVELTE (compiler):
Kode Anda ──→ DIKOMPILASI saat build menjadi JavaScript yang langsung
              memperbarui DOM ──→ dikirim ke browser
              (sebagian besar "pekerjaan framework" selesai lebih awal)
```

> 💡 **Analogi:** React dan Vue seperti membawa penerjemah ke dalam rapat. Svelte seperti menerjemahkan naskah sebelum rapat: yang dibawa ke ruangan sudah dalam bahasa yang dimengerti.

## 🔄 Svelte vs React vs Vue

| Aspek | Svelte | React | Vue |
|---|---|---|---|
| Pendekatan | Compiler | Runtime + virtual DOM | Runtime + virtual DOM |
| Template | Mirip HTML + `{}` | JSX | Template + direktif |
| Reaktivitas | Runes (`$state`) | `useState` + re-render | `ref`/`reactive` |
| Styling | CSS scoped bawaan | Perlu solusi tambahan | `<style scoped>` |
| Animasi | Bawaan | Library terpisah | `<Transition>` bawaan |
| State global | `.svelte.js` / store | Redux/Zustand/Context | Pinia |
| Meta-framework | SvelteKit | Next.js/Remix | Nuxt |
| Ekosistem | Lebih kecil | Terbesar | Besar |

> ⚠️ Tabel ini hanya ringkasan. Bab 2 membahas kode dan trade-off-nya secara lengkap.

## 💡 Asumsi yang Dipakai

- **Svelte 5** dengan **Runes** (`$state`, `$derived`, `$effect`, `$props`)
- **SvelteKit 2** sebagai framework full stack
- **TypeScript** diperkenalkan bertahap dan dibahas khusus di Bab 14
- Project akhir: **Task Board (Kanban) full stack** dengan autentikasi dan database
- Contoh memakai JavaScript di awal; TypeScript ditambahkan saat sudah nyaman

## 🧰 Tools yang Digunakan

| Tool | Fungsi |
|---|---|
| **Svelte 5** | Framework UI berbasis compiler |
| **SvelteKit 2** | Routing, SSR, load, form actions, API route |
| **Vite** | Dev server dan build tool |
| **TypeScript** | Tipe statis (opsional di awal) |
| **Drizzle / Prisma** | Akses database |
| **Vitest + Playwright** | Unit/komponen dan end-to-end test |
| **Tailwind CSS** | Utilitas styling (opsional) |

## 🗺️ Peta Perjalanan Belajar

```
🟢 BAGIAN I     Mengenal Svelte                          → Bab 1  – 3
🔵 BAGIAN II    Fondasi Svelte                           → Bab 4  – 8
🟣 BAGIAN III   Fitur Khas Svelte                        → Bab 9  – 12
🟠 BAGIAN IV    Komposisi Lanjutan & TypeScript          → Bab 13 – 14
🔴 BAGIAN V     SvelteKit                                → Bab 15 – 19
🟡 BAGIAN VI    Autentikasi & Database                   → Bab 20 – 21
⚫ BAGIAN VII   Testing & Performa                       → Bab 22 – 23
🔁 BAGIAN VIII  Migrasi & Pindah dari React/Vue          → Bab 24
🏆 BAGIAN IX    Project: Task Board Full Stack           → Bab 25
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total: 9 Bagian | 25 Bab
```

## ⭐ Bab Paling Kritis

| Prioritas | Bab | Mengapa Kritis |
|---|---|---|
| 🥇 | **Bab 5 — Reaktivitas dengan Runes** | Inti cara berpikir Svelte 5 |
| 🥈 | **Bab 12 — State Bersama** | Berbagi state tanpa library tambahan |
| 🥉 | **Bab 16 — Load Function** | Pola utama pengambilan data di SvelteKit |
| 🏅 | **Bab 17 — Form Actions** | Cara SvelteKit menangani mutasi data |

## 🚀 Jalur Cepat

| Tujuan | Bab yang Dibaca |
|---|---|
| **Cukup untuk membuat komponen** | 1 → 3 → 4 → 5 → 6 → 7 → 8 |
| **Paham reaktivitas Svelte 5** | 5 → 6 → 9 → 12 |
| **Bangun aplikasi SvelteKit** | 3 → 15 → 16 → 17 → 18 |
| **Siap production** | 17 → 19 → 20 → 21 → 22 → 23 |
| **Dari React/Vue** | 2 → 5 → 24 → 15 → 16 |
| **Paham menyeluruh** | Semua bab berurutan |

## 📦 Yang Akan Anda Bangun

Sepanjang ebook, Anda akan membangun **Task Board (Kanban)**:

```
users ──< sessions
  │
  └──< boards ──< tugas
```

Status tugas (`todo`, `progress`, `done`) menjadi kolom Kanban.

Fitur akhir:

- register dan login dengan sesi cookie;
- daftar board per pengguna;
- kolom Kanban berbasis status;
- tambah, pindah, dan hapus kartu dengan form actions;
- pindah kartu antar kolom (dengan opsi animasi);
- validasi server dan opsi optimistic UI;
- unit test, komponen test, dan end-to-end test;
- deployment sesuai platform.

## 📎 Setelah Selesai

Sudah menyelesaikan semua bab? Lanjutkan ke [Referensi](/referensi) untuk sumber belajar lanjutan, atau baca [Penutup](/penutup) untuk rangkuman perjalanan dan langkah berikutnya.

::: tip 💡 Cara Membaca Ebook Ini
- Mulai dari **Bab 1** jika baru pertama kali memakai Svelte.
- Gunakan **jalur cepat** jika sudah punya tujuan spesifik.
- Ketik ulang contoh kode; jangan hanya dibaca.
- Setiap bab punya bagian **Latihan**; kerjakan sebelum lanjut.
- Prasyarat: HTML, CSS, JavaScript dasar. Node.js 18+ untuk menjalankan project.
:::

::: warning ⚠️ Catatan Versi
Ebook ini memakai **Svelte 5 (Runes)** dan **SvelteKit 2**. Banyak tutorial di internet masih memakai Svelte 3/4 (`let count = 0`, `$:`, `on:click`, `export let`, `<slot>`). Bab 24 menyediakan tabel pemetaan agar Anda bisa membaca keduanya tanpa bingung.
:::
