---
title: "Bab 18 — API Route, Hooks & Middleware"
---

# 🔌 Bab 18 — API Route, Hooks & Middleware

> 🎯 **Tujuan Bab:** membuat endpoint API, menjalankan logika di setiap request, dan mengelola environment variable.

## 18.1 🌐 `+server.js`

`src/routes/api/tugas/+server.js`:

```js
import { json } from '@sveltejs/kit'
import { db } from '$lib/server/db'

export async function GET({ url, locals }) {
  if (!locals.user) {
    return json({ error: 'Unauthorized' }, { status: 401 })
  }

  const daftar = await db.query.tugas.findMany()

  return json({ daftar })
}
```

`src/routes/api/tugas/[id]/+server.js`:

```js
import { json, error } from '@sveltejs/kit'

export async function GET({ params }) {
  const tugas = await cariTugas(params.id)

  if (!tugas) error(404, 'Tugas tidak ditemukan')

  return json(tugas)
}
```

Method yang bisa diekspor: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `OPTIONS`, `HEAD`.

## 18.2 📥 Membaca Request

```js
export async function POST({ request, cookies }) {
  const body = await request.json()

  if (!body.judul) {
    return json({ error: 'Judul wajib' }, { status: 400 })
  }

  const tugas = await db.insert(tugasTable).values(body).returning()

  cookies.set('terakhir', tugas[0].id, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
  })

  return json(tugas[0], { status: 201 })
}
```

Form data:

```js
const form = await request.formData()
const nama = form.get('nama')
```

## 18.3 📤 Response & Stream

JSON:

```js
return json({ ok: true })
```

Header kustom:

```js
return json(data, {
  headers: {
    'Cache-Control': 'max-age=60',
  },
})
```

Stream:

```js
const stream = new ReadableStream({
  start(controller) {
    controller.enqueue(new TextEncoder().encode('halo\n'))
    controller.close()
  },
})

return new Response(stream, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
})
```

## 18.4 🪝 `hooks.server.js`

Hook berjalan untuk setiap request.

```js
import { db } from '$lib/server/db'
import { sessions, users } from '$lib/server/schema'
import { eq } from 'drizzle-orm'

export async function handle({ event, resolve }) {
  const token = event.cookies.get('session')

  if (token) {
    const hasil = await db
      .select({ user: users })
      .from(sessions)
      .innerJoin(users, eq(users.id, sessions.userId))
      .where(eq(sessions.token, token))
      .limit(1)

    if (hasil[0]) {
      event.locals.user = hasil[0].user
    }
  }

  return resolve(event)
}
```

`event.locals` membawa data ke semua `load`, action, dan endpoint.

## 18.5 🛡️ `handleError`

```js
export function handleError({ error, event, status, message }) {
  console.error('Error di', event.url.pathname, error)

  return {
    message: status === 404 ? 'Halaman tidak ditemukan' : 'Terjadi kesalahan',
  }
}
```

Jangan mengirim stack trace ke pengguna. Log detail di server.

## 18.6 🔗 `handleFetch`

Memodifikasi `fetch` yang dilakukan server:

```js
export async function handleFetch({ event, request, fetch }) {
  if (request.url.startsWith('https://api.internal/')) {
    request.headers.set('authorization', `Bearer ${process.env.API_TOKEN}`)
  }

  return fetch(request)
}
```

Cocok untuk menambahkan autentikasi ke API internal tanpa membocorkan token ke klien.

## 18.7 🧱 `sequence`

Menggabungkan beberapa hook:

```js
import { sequence } from '@sveltejs/kit/hooks'

async function auth({ event, resolve }) {
  // ...
  return resolve(event)
}

async function security({ event, resolve }) {
  const response = await resolve(event)
  response.headers.set('X-Frame-Options', 'SAMEORIGIN')
  return response
}

export const handle = sequence(auth, security)
```

Urutan penting: hook pertama membungkus yang berikutnya.

## 18.8 🔐 Environment Variable

| Modul | Nilai | Bisa di klien |
|---|---|---|
| `$env/static/private` | Di-inline saat build | ❌ |
| `$env/dynamic/private` | Dibaca saat runtime | ❌ |
| `$env/static/public` | Di-inline saat build | ✅ |
| `$env/dynamic/public` | Dibaca saat runtime | ✅ |

Contoh:

```js
import { DATABASE_URL } from '$env/static/private'
import { PUBLIC_API_URL } from '$env/static/public'
```

Public variable harus memakai awalan `PUBLIC_`:

```ini
PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgres://...
```

Jangan pernah mengimpor private env ke komponen klien. Build akan menolak, tetapi jangan mengandalkan kesalahan build sebagai satu-satunya pengaman.

## 18.9 ⚖️ API Route vs Load vs Action

| Kebutuhan | Pilihan |
|---|---|
| Data untuk halaman | `load` |
| Mutasi form | Form action |
| Endpoint untuk aplikasi lain | `+server.js` |
| Webhook | `+server.js` |
| Streaming/download | `+server.js` |

Jangan membuat API route hanya untuk memanggilnya dari `load` di halaman yang sama; panggil database langsung di `load` server.

## 18.10 🎬 Studi Kasus: Middleware Auth + Logging

```js
import { sequence } from '@sveltejs/kit/hooks'

async function logging({ event, resolve }) {
  const mulai = Date.now()
  const response = await resolve(event)
  console.log(event.request.method, event.url.pathname, Date.now() - mulai, 'ms')
  return response
}

async function auth({ event, resolve }) {
  const token = event.cookies.get('session')
  event.locals.user = token ? await cariUser(token) : null
  return resolve(event)
}

export const handle = sequence(logging, auth)
```

Endpoint API dapat memakai:

```js
if (!locals.user) return json({ error: 'Unauthorized' }, { status: 401 })
```

## 📌 Ringkasan

- `+server.js` membuat endpoint API.
- `json()` dan `error()` membantu response konsisten.
- `hooks.server.js` menjalankan logika global per request.
- `locals` membawa user ke load/action/endpoint.
- Environment private tidak boleh sampai ke klien.

## 🧪 Latihan

1. Buat endpoint `GET /api/tugas`.
2. Buat endpoint `POST /api/tugas` dengan validasi.
3. Tambahkan hook logging.
4. Tambahkan hook auth yang mengisi `locals.user`.
5. Gunakan `PUBLIC_API_URL` di komponen.

::: tip 💡 Tips
Simpan logika auth di satu tempat (`hooks.server.js`) dan panggil `locals.user` di load/action. Duplikasi pengecekan auth di banyak route mudah terlewat.
:::
