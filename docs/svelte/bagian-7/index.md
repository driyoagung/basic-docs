---
title: "Bagian 7 — Testing & Performa"
---

# ⚫ Bagian 7 — Testing & Performa

> 🎯 **Tujuan Bagian:** memastikan aplikasi benar, cepat, aksesibel, dan bisa di-debug saat ada masalah.

## 📖 Bab di Bagian Ini

| Bab | Judul | Fokus |
|---|---|---|
| **Bab 22** | [Testing](/bagian-7/bab-22) | Vitest, Testing Library, Playwright, CI |
| **Bab 23** | [Performa, Aksesibilitas & Debugging](/bagian-7/bab-23) | Lighthouse, code splitting, a11y, `$inspect` |

## ✅ Setelah Bagian Ini Anda Bisa

- Menguji fungsi, komponen, `load`, dan form action
- Menulis alur end-to-end untuk login dan CRUD
- Membaca hasil Lighthouse dan Web Vitals
- Menghindari `$effect` dan reaktivitas berlebihan
- Memperbaiki peringatan aksesibilitas
- Menggunakan `$inspect`, `{@debug}`, dan `svelte-check`

## 🧭 Urutan Belajar

```
Bab 22  →  Bab 23
```

Test dan performa bukan langkah terakhir yang bisa dilewati; keduanya adalah bagian dari definisi “selesai”.

::: tip 💡 Tips
Tulis test untuk alur yang paling mahal jika rusak: login, membuat data, dan memindahkan kartu. Tidak semua hal perlu test end-to-end.
:::
