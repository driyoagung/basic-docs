---
title: "Bagian 5 — SvelteKit"
---

# 🔴 Bagian 5 — SvelteKit

> 🎯 **Tujuan Bagian:** membangun aplikasi lengkap dengan routing, data loading, form, API, hooks, dan deployment.

## 📖 Bab di Bagian Ini

| Bab | Judul | Fokus |
|---|---|---|
| **Bab 15** | [Routing & Layout](/bagian-5/bab-15) | `+page`, `+layout`, route dinamis, grup route, navigasi |
| **Bab 16** | [Load Function & Data Fetching ⭐](/bagian-5/bab-16) | `+page.js` vs `+page.server.js`, `fetch`, streaming |
| **Bab 17** | [Form Actions ⭐](/bagian-5/bab-17) | `actions`, `fail`, `redirect`, `use:enhance`, Zod |
| **Bab 18** | [API Route, Hooks & Middleware](/bagian-5/bab-18) | `+server.js`, `handle`, `locals`, environment variable |
| **Bab 19** | [Mode Render & Deployment](/bagian-5/bab-19) | SSR, CSR, prerender, adapter, SEO, go-live |

## ✅ Setelah Bagian Ini Anda Bisa

- Membuat route statis, dinamis, dan layout bersarang
- Memilih `load` universal atau server-only dengan alasan jelas
- Menangani form tanpa dan dengan JavaScript
- Menulis API route dan hook autentikasi
- Memilih adapter dan mode render yang tepat

## 🧭 Urutan Belajar

```
Bab 15  →  Bab 16  →  Bab 17  →  Bab 18  →  Bab 19
```

Bab 16 dan 17 adalah inti SvelteKit. Luangkan waktu untuk benar-benar memahami alur data dan form.

::: tip 💡 Tips
SvelteKit bukan “React dengan nama lain”. Pola `load` + form actions sengaja memanfaatkan HTML dan HTTP; pahami alurnya sebelum menambah library.
:::
