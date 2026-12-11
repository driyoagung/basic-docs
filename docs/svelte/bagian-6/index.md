---
title: "Bagian 6 — Autentikasi & Database"
---

# 🟡 Bagian 6 — Autentikasi & Database

> 🎯 **Tujuan Bagian:** menambahkan pengguna, sesi aman, dan database nyata ke aplikasi SvelteKit.

## 📖 Bab di Bagian Ini

| Bab | Judul | Fokus |
|---|---|---|
| **Bab 20** | [Autentikasi & Sesi](/bagian-6/bab-20) | Cookie `httpOnly`, hash password, sesi database, proteksi route |
| **Bab 21** | [Database dengan Drizzle / Prisma](/bagian-6/bab-21) | Skema, migrasi, query, relasi, transaksi, pooling |

## ✅ Setelah Bagian Ini Anda Bisa

- Membuat register/login dengan form actions
- Menyimpan password dengan hash yang benar
- Membaca sesi di `hooks.server.js`
- Melindungi route dan membatasi data per pengguna
- Memilih Drizzle atau Prisma sesuai kebutuhan
- Menulis query dan transaksi dari `load`/action

## 🧭 Urutan Belajar

```
Bab 20  →  Bab 21
```

Jika belum pernah membuat autentikasi, baca Bab 20 dua kali: sekali untuk alur, sekali untuk implementasi.

::: tip 💡 Tips
Jangan menyimpan token sesi di `localStorage` untuk aplikasi server-rendered. Cookie `httpOnly` + `Secure` + `SameSite` adalah default yang lebih aman.
:::
