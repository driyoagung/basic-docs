---
title: "Bagian 4 — Komposisi Lanjutan & TypeScript"
---

# 🟠 Bagian 4 — Komposisi Lanjutan & TypeScript

> 🎯 **Tujuan Bagian:** menyusun komponen yang fleksibel dengan snippet dan menambahkan tipe yang membuat kode lebih aman.

## 📖 Bab di Bagian Ini

| Bab | Judul | Fokus |
|---|---|---|
| **Bab 13** | [Snippets, Children & Elemen Khusus](/bagian-4/bab-13) | `{#snippet}`, `{@render}`, `<svelte:window>`, boundary |
| **Bab 14** | [TypeScript di Svelte](/bagian-4/bab-14) | `lang="ts"`, tipe props, `$state`, `$types`, `svelte-check` |

## ✅ Setelah Bagian Ini Anda Bisa

- Mengganti `<slot>` dengan snippet yang lebih fleksibel
- Membuat komponen `Modal` dan `DataTable` yang bisa dikustomisasi
- Menangani error komponen dengan `<svelte:boundary>` (sesuai versi)
- Mengetik props, state, event, dan data SvelteKit
- Menjalankan `svelte-check` tanpa error

## 🧭 Urutan Belajar

```
Bab 13  →  Bab 14
```

TypeScript bukan prasyarat untuk bab sebelumnya, tetapi sangat disarankan sebelum masuk project full stack.

::: tip 💡 Tips
Snippet terasa mirip scoped slot Vue atau render props React. Mulai dari `children`, lalu tambahkan snippet bernama saat komponen benar-benar membutuhkannya.
:::
