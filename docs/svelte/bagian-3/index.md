---
title: "Bagian 3 — Fitur Khas Svelte"
---

# 🟣 Bagian 3 — Fitur Khas Svelte

> 🎯 **Tujuan Bagian:** memakai fitur bawaan yang membuat Svelte terasa ringkas: styling scoped, transisi, actions, dan state bersama.

## 📖 Bab di Bagian Ini

| Bab | Judul | Fokus |
|---|---|---|
| **Bab 9** | [Styling](/bagian-3/bab-9) | CSS scoped, `:global`, `class:`, `style:`, dark mode |
| **Bab 10** | [Transisi & Animasi](/bagian-3/bab-10) | `transition:`, `animate:flip`, `crossfade`, Tween/Spring |
| **Bab 11** | [Lifecycle & Actions](/bagian-3/bab-11) | `onMount`, `onDestroy`, `use:`, klik di luar |
| **Bab 12** | [State Bersama: Store & .svelte.js ⭐](/bagian-3/bab-12) | Runes global, store klasik, context, bahaya SSR |

## ✅ Setelah Bagian Ini Anda Bisa

- Menulis CSS yang tidak bocor ke komponen lain
- Membuat transisi masuk/keluar dan animasi daftar
- Membungkus logika DOM reusable dengan actions
- Memilih antara state global, store, dan context
- Menghindari kebocoran state antar pengguna di SSR

## 🧭 Urutan Belajar

```
Bab 9  →  Bab 10  →  Bab 11  →  Bab 12
```

Bab 10 dan 11 bisa dikerjakan sambil membangun project kecil; keduanya paling cepat dipahami lewat praktik.

::: tip 💡 Tips
Fitur animasi Svelte mudah membuat aplikasi terasa “hidup”, tetapi hormati `prefers-reduced-motion`. Animasi yang baik membantu, bukan menghalangi.
:::
