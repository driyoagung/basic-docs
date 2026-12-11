---
title: "Bagian 2 — Fondasi Svelte"
---

# 🔵 Bagian 2 — Fondasi Svelte

> 🎯 **Tujuan Bagian:** menguasai komponen, reaktivitas, template, props, dan form — inti pekerjaan sehari-hari di Svelte.

## 📖 Bab di Bagian Ini

| Bab | Judul | Fokus |
|---|---|---|
| **Bab 4** | [Anatomi Komponen & Template](/bagian-2/bab-4) | `<script>`, markup, `<style>`, interpolasi, `{@html}` |
| **Bab 5** | [Reaktivitas dengan Runes ⭐](/bagian-2/bab-5) | `$state`, `$derived`, `$effect`, `$state.raw` |
| **Bab 6** | [Control Flow & Event](/bagian-2/bab-6) | `{#if}`, `{#each}`, `{#await}`, event handler |
| **Bab 7** | [Props & Komposisi Dasar](/bagian-2/bab-7) | `$props()`, default, rest, `$bindable` |
| **Bab 8** | [Binding & Form](/bagian-2/bab-8) | `bind:value`, `bind:group`, `bind:this`, validasi |

## ✅ Setelah Bagian Ini Anda Bisa

- Menulis komponen `.svelte` dari nol
- Memakai Runes dengan benar, termasuk kapan **tidak** memakai `$effect`
- Merender kondisi, daftar ber-key, dan state loading/error
- Membuat komponen reusable dengan props yang jelas
- Membangun form dengan binding dan validasi dasar

## 🧭 Urutan Belajar

```
Bab 4  →  Bab 5  →  Bab 6  →  Bab 7  →  Bab 8
```

Jangan lewati Bab 5. Hampir semua kesalahan pemula Svelte 5 berasal dari pemahaman Runes yang setengah matang.

::: tip 💡 Tips
Biasakan bertanya: “Apakah nilai ini bisa dihitung dari nilai lain?” Jika ya, gunakan `$derived`, bukan `$effect`.
:::
