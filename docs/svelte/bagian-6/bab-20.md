---
title: "Bab 20 — Autentikasi & Sesi"
---

# 🔐 Bab 20 — Autentikasi & Sesi

> 🎯 **Tujuan Bab:** membangun register/login dengan hash password, sesi cookie, dan route terproteksi.

## 20.1 🧠 Sesi vs Token

| Pendekatan | Cara kerja | Catatan |
|---|---|---|
| **Session cookie** | Server menyimpan sesi, browser menyimpan ID | Cocok untuk aplikasi server-rendered |
| **JWT di localStorage** | Token ditandatangani, disimpan di browser | Rentan XSS jika di localStorage |
| **JWT di cookie httpOnly** | Token di cookie, tidak dibaca JS | Perlu strategi refresh/revoke |

Untuk SvelteKit, pola paling sederhana dan aman: **sesi database + cookie httpOnly**.

## 20.2 🗄️ Skema Sesi

```ts
import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  nama: text('nama').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const sessions = pgTable('sessions', {
  token: text('token').primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
})
```

## 20.3 🔑 Hash Password

```bash
npm install bcryptjs
```

`src/lib/server/auth.js`:

```js
import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import { and, eq, gt } from 'drizzle-orm'
import { db } from './db'
import { sessions, users } from './schema'

export function hashPassword(password) {
  return bcrypt.hash(password, 12)
}

export function verifyPassword(password, hash) {
  return bcrypt.compare(password, hash)
}

export async function createSession(userId) {
  const token = randomUUID()
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)

  await db.insert(sessions).values({ token, userId, expiresAt })

  return { token, expiresAt }
}

export async function validateSession(token) {
  const rows = await db
    .select({ user: users })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.token, token), gt(sessions.expiresAt, new Date())))
    .limit(1)

  return rows[0]?.user ?? null
}

export async function deleteSession(token) {
  await db.delete(sessions).where(eq(sessions.token, token))
}
```

> ⚠️ Jangan menyimpan password polos. Jangan memakai MD5/SHA-1 untuk password. Gunakan bcrypt, scrypt, atau Argon2.

## 20.4 🍪 Login dengan Form Action

`src/routes/login/+page.server.js`:

```js
import { fail, redirect } from '@sveltejs/kit'
import { eq } from 'drizzle-orm'
import { db } from '$lib/server/db'
import { users } from '$lib/server/schema'
import { createSession, verifyPassword } from '$lib/server/auth'

export const actions = {
  default: async ({ request, cookies }) => {
    const form = await request.formData()
    const email = form.get('email')?.toString().trim().toLowerCase()
    const password = form.get('password')?.toString()

    if (!email || !password) {
      return fail(400, { email, error: 'Email dan password wajib diisi' })
    }

    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1)

    const user = rows[0]
    const cocok = user && await verifyPassword(password, user.passwordHash)

    if (!cocok) {
      return fail(400, { email, error: 'Email atau password salah' })
    }

    const { token, expiresAt } = await createSession(user.id)

    cookies.set('session', token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      expires: expiresAt,
    })

    redirect(303, '/board')
  },
}
```

Login gagal tidak boleh membocorkan apakah email terdaftar. Pesan “email atau password salah” sudah cukup.

## 20.5 📝 Register

```js
import { fail, redirect } from '@sveltejs/kit'
import { eq } from 'drizzle-orm'
import { db } from '$lib/server/db'
import { users } from '$lib/server/schema'
import { createSession, hashPassword } from '$lib/server/auth'

export const actions = {
  default: async ({ request, cookies }) => {
    const form = await request.formData()
    const nama = form.get('nama')?.toString().trim()
    const email = form.get('email')?.toString().trim().toLowerCase()
    const password = form.get('password')?.toString()

    if (!nama || !email || !password || password.length < 8) {
      return fail(400, { nama, email, error: 'Data belum lengkap atau password kurang dari 8 karakter' })
    }

    const ada = await db.select().from(users).where(eq(users.email, email)).limit(1)
    if (ada[0]) {
      return fail(409, { nama, email, error: 'Email sudah terdaftar' })
    }

    const passwordHash = await hashPassword(password)
    const [user] = await db.insert(users).values({ nama, email, passwordHash }).returning()

    const { token, expiresAt } = await createSession(user.id)

    cookies.set('session', token, {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      expires: expiresAt,
    })

    redirect(303, '/board')
  },
}
```

## 20.6 🪝 Membaca Sesi di Hook

`src/hooks.server.js`:

```js
import { validateSession } from '$lib/server/auth'

export async function handle({ event, resolve }) {
  const token = event.cookies.get('session')

  event.locals.user = token ? await validateSession(token) : null

  return resolve(event)
}
```

`src/app.d.ts`:

```ts
declare global {
  namespace App {
    interface Locals {
      user: {
        id: string
        nama: string
        email: string
      } | null
    }
  }
}

export {}
```

## 20.7 🛡️ Melindungi Route

`src/routes/board/+layout.server.js`:

```js
import { redirect } from '@sveltejs/kit'

export function load({ locals, url }) {
  if (!locals.user) {
    redirect(303, `/login?next=${encodeURIComponent(url.pathname)}`)
  }

  return { user: locals.user }
}
```

Setelah login, gunakan `next` untuk kembali:

```js
const next = url.searchParams.get('next') ?? '/board'
redirect(303, next.startsWith('/') ? next : '/board')
```

Jangan redirect ke URL eksternal dari query string; itu open redirect.

## 20.8 🚪 Logout

```js
import { redirect } from '@sveltejs/kit'
import { deleteSession } from '$lib/server/auth'

export const actions = {
  default: async ({ cookies }) => {
    const token = cookies.get('session')

    if (token) {
      await deleteSession(token)
    }

    cookies.delete('session', { path: '/' })
    redirect(303, '/login')
  },
}
```

Hapus sesi di database, bukan hanya cookie. Cookie yang dicuri tetap tidak berlaku jika sesi sudah dihapus.

## 20.9 🧰 Library Autentikasi

| Library | Catatan |
|---|---|
| **Better Auth** | Modern, mendukung banyak provider |
| **Auth.js** | Ekosistem luas, banyak adapter |
| **Lucia** | Pola sesi yang bagus; proyeknya dialihkan ke panduan |

Untuk production, library mengurangi risiko kesalahan implementasi. Namun pahami alur sesi/cookie sebelum menyerahkan semuanya.

## 20.10 🌐 OAuth Singkat

Alur:

1. redirect ke provider dengan `client_id`, `redirect_uri`, `state`, dan `code_challenge` (PKCE);
2. pengguna menyetujui;
3. provider redirect kembali dengan `code` dan `state`;
4. verifikasi `state`;
5. tukar `code` dengan token di server;
6. ambil profil;
7. buat sesi lokal.

Jangan menaruh `client_secret` di klien.

## 20.11 🧱 CSRF, Cookie & Rate Limit

- SvelteKit memeriksa origin untuk form action POST secara default. Jangan mematikan proteksi ini tanpa alasan.
- Cookie: `httpOnly`, `secure` di production, `sameSite: 'lax'`.
- Batasi percobaan login per IP/email.
- Gunakan HTTPS.
- Rotasi sesi setelah login.
- Tetapkan masa berlaku sesi dan bersihkan sesi kedaluwarsa.

Contoh rate limit sederhana (hanya untuk pengembangan):

```js
const percobaan = new Map()

function terlaluBanyak(key) {
  const sekarang = Date.now()
  const data = percobaan.get(key) ?? { jumlah: 0, mulai: sekarang }

  if (sekarang - data.mulai > 60_000) {
    data.jumlah = 0
    data.mulai = sekarang
  }

  data.jumlah++
  percobaan.set(key, data)

  return data.jumlah > 5
}
```

Untuk production, gunakan Redis/Upstash atau layanan rate limit; `Map` tidak konsisten antar instance server.

## 📌 Ringkasan

- Sesi database + cookie `httpOnly` adalah pola aman untuk SvelteKit.
- Hash password dengan bcrypt/Argon2.
- Baca sesi di `hooks.server.js` dan simpan di `locals`.
- Lindungi route di `load` server.
- Hapus sesi di database saat logout.
- Gunakan HTTPS, CSRF protection, dan rate limiting.

## 🧪 Latihan

1. Buat tabel users dan sessions.
2. Implementasikan register dan login.
3. Simpan sesi di cookie dan baca di hook.
4. Lindungi `/board` dari pengguna tamu.
5. Implementasikan logout yang menghapus sesi database.

::: tip 💡 Tips
Uji alur auth dengan benar-benar logout, membuka tab lain, dan menunggu sesi kedaluwarsa. Bug auth sering muncul di kondisi yang tidak terlihat saat demo.
:::
