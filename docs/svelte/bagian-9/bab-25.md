---
title: "Bab 25 — Project: Task Board (Kanban) dengan SvelteKit"
---

# 🏗️ Bab 25 — Project: Task Board (Kanban) dengan SvelteKit

> 🎯 **Tujuan Bab:** membangun aplikasi full stack: autentikasi, database, board Kanban, dan deployment.

## 25.1 🎯 Spesifikasi

Fitur wajib:

- register, login, logout;
- board pribadi per pengguna;
- tambah, pindah, dan hapus tugas;
- status `todo`, `progress`, `done`;
- prioritas `rendah`, `sedang`, `tinggi`;
- validasi server;
- route terproteksi;
- UI responsif;
- test alur kritis.

Stack:

- SvelteKit 2 + Svelte 5;
- TypeScript (bertahap);
- PostgreSQL + Drizzle;
- bcryptjs + session cookie;
- Zod;
- Vitest + Playwright.

## 25.2 🚀 Membuat Project

```bash
npx sv create taskboard
cd taskboard
npm install
```

Pilih Skeleton, TypeScript, dan ESLint/Prettier sesuai kebutuhan.

```bash
npm install drizzle-orm postgres bcryptjs zod
npm install -D drizzle-kit
```

## 25.3 📁 Struktur

```
src/
├── app.d.ts
├── app.html
├── hooks.server.js
├── lib/
│   ├── components/
│   │   ├── KartuTugas.svelte
│   │   └── FormTugas.svelte
│   └── server/
│       ├── auth.js
│       ├── db.js
│       └── schema.js
└── routes/
    ├── +layout.svelte
    ├── +layout.server.js
    ├── +page.svelte
    ├── (auth)/
    │   ├── login/
    │   │   ├── +page.svelte
    │   │   └── +page.server.js
    │   └── register/
    │       ├── +page.svelte
    │       └── +page.server.js
    └── (app)/
        ├── +layout.server.js
        ├── +layout.svelte
        └── board/
            ├── +page.server.js
            └── +page.svelte
```

## 25.4 🗄️ Skema

Gunakan skema dari Bab 21: `users`, `sessions`, `boards`, `tugas`, beserta relasinya.

`src/lib/server/db.js`:

```js
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { env } from '$env/dynamic/private'
import * as schema from './schema'

const client = postgres(env.DATABASE_URL, { prepare: false })

export const db = drizzle(client, { schema })
```

`drizzle.config.js`:

```js
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './src/lib/server/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: { url: process.env.DATABASE_URL },
})
```

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

## 25.5 🔐 Auth

`src/lib/server/auth.js`:

```js
import bcrypt from 'bcryptjs'
import { randomUUID } from 'node:crypto'
import { and, eq, gt } from 'drizzle-orm'
import { db } from './db'
import { sessions, users } from './schema'

export const hashPassword = (password) => bcrypt.hash(password, 12)
export const verifyPassword = (password, hash) => bcrypt.compare(password, hash)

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
      user: { id: string; nama: string; email: string } | null
    }
  }
}

export {}
```

## 25.6 📝 Register & Login

Register membuat user **dan board awal**:

```js
import { fail, redirect } from '@sveltejs/kit'
import { eq } from 'drizzle-orm'
import { db } from '$lib/server/db'
import { boards, users } from '$lib/server/schema'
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
    if (ada[0]) return fail(409, { nama, email, error: 'Email sudah terdaftar' })

    const passwordHash = await hashPassword(password)
    const [user] = await db.insert(users).values({ nama, email, passwordHash }).returning()

    await db.insert(boards).values({ nama: 'Board Saya', userId: user.id })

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

Login mengikuti Bab 20. Pastikan pesan error tidak membocorkan apakah email terdaftar.

## 25.7 🛡️ Layout Terproteksi

`src/routes/(app)/+layout.server.js`:

```js
import { redirect } from '@sveltejs/kit'

export function load({ locals }) {
  if (!locals.user) redirect(303, '/login')

  return { user: locals.user }
}
```

`src/routes/(app)/+layout.svelte`:

```svelte
<script>
  let { data, children } = $props()
</script>

<header class="topbar">
  <a href="/board" class="brand">Task Board</a>
  <span>{data.user.nama}</span>

  <form method="POST" action="/logout">
    <button>Keluar</button>
  </form>
</header>

<main class="shell">
  {@render children()}
</main>
```

`src/routes/logout/+page.server.js`:

```js
import { redirect } from '@sveltejs/kit'
import { deleteSession } from '$lib/server/auth'

export const actions = {
  default: async ({ cookies }) => {
    const token = cookies.get('session')
    if (token) await deleteSession(token)

    cookies.delete('session', { path: '/' })
    redirect(303, '/login')
  },
}
```

Karena form logout memakai `action="/logout"` dan method POST tanpa `?/`, SvelteKit memanggil action `default`.

## 25.8 📥 Load Board

`src/routes/(app)/board/+page.server.js`:

```js
import { fail, redirect } from '@sveltejs/kit'
import { and, eq } from 'drizzle-orm'
import { db } from '$lib/server/db'
import { boards, tugas } from '$lib/server/schema'

const STATUS = ['todo', 'progress', 'done']

async function boardMilik(userId) {
  const board = await db.query.boards.findFirst({
    where: (b, { eq }) => eq(b.userId, userId),
    with: { tugas: true },
  })

  if (!board) redirect(303, '/login')
  return board
}

export async function load({ locals }) {
  const board = await boardMilik(locals.user.id)
  return { board, tugas: board.tugas }
}

export const actions = {
  tambah: async ({ request, locals }) => {
    const form = await request.formData()
    const judul = form.get('judul')?.toString().trim()
    const prioritas = form.get('prioritas')?.toString() ?? 'sedang'

    if (!judul) {
      return fail(400, { judul, error: 'Judul wajib diisi' })
    }

    if (!['rendah', 'sedang', 'tinggi'].includes(prioritas)) {
      return fail(400, { judul, error: 'Prioritas tidak valid' })
    }

    const board = await boardMilik(locals.user.id)

    await db.insert(tugas).values({
      boardId: board.id,
      userId: locals.user.id,
      judul,
      prioritas,
    })

    return { sukses: true }
  },

  pindah: async ({ request, locals }) => {
    const form = await request.formData()
    const id = form.get('id')?.toString()
    const status = form.get('status')?.toString()

    if (!id || !STATUS.includes(status)) {
      return fail(400, { error: 'Data tidak valid' })
    }

    await db
      .update(tugas)
      .set({ status, selesai: status === 'done' })
      .where(and(eq(tugas.id, id), eq(tugas.userId, locals.user.id)))

    return { sukses: true }
  },

  hapus: async ({ request, locals }) => {
    const form = await request.formData()
    const id = form.get('id')?.toString()

    if (!id) return fail(400, { error: 'ID tidak valid' })

    await db
      .delete(tugas)
      .where(and(eq(tugas.id, id), eq(tugas.userId, locals.user.id)))

    return { sukses: true }
  },
}
```

## 25.9 🖥️ Halaman Board

`src/routes/(app)/board/+page.svelte`:

```svelte
<script>
  import { enhance } from '$app/forms'

  let { data, form } = $props()

  const kolom = [
    { id: 'todo', judul: 'To Do' },
    { id: 'progress', judul: 'Progress' },
    { id: 'done', judul: 'Done' },
  ]

  function berikutnya(status) {
    const i = kolom.findIndex((k) => k.id === status)
    return kolom[Math.min(i + 1, kolom.length - 1)].id
  }

  function daftar(status) {
    return data.tugas.filter((t) => t.status === status)
  }
</script>

<svelte:head>
  <title>Board — Task Board</title>
</svelte:head>

<h1>Board Saya</h1>

<form method="POST" action="?/tambah" use:enhance class="form-tambah">
  <input name="judul" placeholder="Tugas baru..." value={form?.judul ?? ''} />
  <select name="prioritas">
    <option value="rendah">Rendah</option>
    <option value="sedang" selected>Sedang</option>
    <option value="tinggi">Tinggi</option>
  </select>
  <button>Tambah</button>
</form>

{#if form?.error}
  <p role="alert">{form.error}</p>
{/if}

<div class="board">
  {#each kolom as k (k.id)}
    <section class="kolom">
      <h2>{k.judul} <span>{daftar(k.id).length}</span></h2>

      {#each daftar(k.id) as t (t.id)}
        <article class="kartu" class:selesai={t.status === 'done'}>
          <h3>{t.judul}</h3>
          <p class="prioritas {t.prioritas}">{t.prioritas}</p>

          <div class="aksi">
            {#if t.status !== 'done'}
              <form method="POST" action="?/pindah" use:enhance>
                <input type="hidden" name="id" value={t.id} />
                <input type="hidden" name="status" value={berikutnya(t.status)} />
                <button>Pindah</button>
              </form>
            {/if}

            <form method="POST" action="?/hapus" use:enhance>
              <input type="hidden" name="id" value={t.id} />
              <button class="hapus">Hapus</button>
            </form>
          </div>
        </article>
      {:else}
        <p class="kosong">Belum ada tugas.</p>
      {/each}
    </section>
  {/each}
</div>
```

## 25.10 🎨 Styling

```svelte
<style>
  .board {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .kolom {
    background: #f6f7f9;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 1rem;
    min-height: 240px;
  }

  .kartu {
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    padding: 0.75rem;
    margin-bottom: 0.75rem;
  }

  .kartu.selesai h3 {
    text-decoration: line-through;
    color: #6b7280;
  }

  .prioritas.tinggi { color: #b91c1c; }
  .prioritas.sedang { color: #b45309; }
  .prioritas.rendah { color: #15803d; }

  .aksi {
    display: flex;
    gap: 0.5rem;
  }

  @media (max-width: 720px) {
    .board { grid-template-columns: 1fr; }
  }
</style>
```

## 25.11 🖱️ Drag and Drop (Ekstensi)

Tambahkan event HTML5:

```svelte
<article
  draggable="true"
  ondragstart={(e) => e.dataTransfer.setData('text/plain', t.id)}
  role="listitem"
>
```

```svelte
<section
  ondragover={(e) => e.preventDefault()}
  ondrop={(e) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    // kirim form action pindah
  }}
>
```

Sediakan tombol “Pindah” sebagai fallback keyboard dan non-drag. Fitur drag tidak boleh menjadi satu-satunya cara memindahkan tugas.

## 25.12 ✅ Pengujian

Unit:

- validator judul;
- helper `berikutnya`;
- format prioritas.

Komponen:

- form menampilkan error;
- kartu menampilkan judul/prioritas;
- tombol memanggil callback.

E2E:

```js
test('tambah tugas muncul di kolom To Do', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('Email').fill('demo@example.com')
  await page.getByLabel('Password').fill('password123')
  await page.getByRole('button', { name: 'Masuk' }).click()

  await page.getByPlaceholder('Tugas baru...').fill('Menulis dokumentasi')
  await page.getByRole('button', { name: 'Tambah' }).click()

  await expect(page.getByText('Menulis dokumentasi')).toBeVisible()
})
```

## 25.13 🚀 Deploy

Checklist:

- `npm run check` bersih;
- `npm run test:run` lulus;
- `npm run build` sukses;
- `DATABASE_URL` production memakai pooler;
- cookie `secure`;
- HTTPS;
- migrasi dijalankan sebelum aplikasi baru menerima trafik;
- backup database;
- log dan monitoring;
- rate limit login.

Adapter:

```bash
npm install -D @sveltejs/adapter-node
```

atau adapter platform pilihan Anda. Untuk Vercel/Netlify/Cloudflare, gunakan adapter yang sesuai.

## 25.14 🧭 Pengembangan Lanjutan

- board ganda per pengguna;
- anggota tim dan undangan;
- komentar;
- label dan tenggat;
- activity log;
- optimistic drag and drop;
- realtime dengan WebSocket/SSE;
- upload lampiran;
- notifikasi email.

Jangan menambah semuanya sebelum alur inti stabil.

## 📌 Ringkasan

- Project memakai SvelteKit full stack: load, actions, hooks, database.
- Auth memakai sesi database + cookie httpOnly.
- Board dan tugas selalu difilter dengan `userId`.
- Form actions menjaga progressive enhancement.
- UI responsif dan fallback keyboard penting.
- Deploy membutuhkan migrasi, pooling, dan checklist keamanan.

## 🧪 Latihan

1. Selesaikan register, login, logout.
2. Buat board awal saat register.
3. Implementasikan tambah/pindah/hapus tugas.
4. Tambahkan validasi Zod.
5. Tulis satu E2E test.
6. Deploy ke staging.

::: tip 💡 Tips
Selesaikan versi yang bisa dipakai sebelum menambah fitur. Task board sederhana yang stabil lebih bernilai daripada Kanban megah yang tidak bisa di-deploy.
:::
