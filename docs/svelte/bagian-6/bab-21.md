---
title: "Bab 21 — Database dengan Drizzle / Prisma"
---

# 🗄️ Bab 21 — Database dengan Drizzle / Prisma

> 🎯 **Tujuan Bab:** menghubungkan SvelteKit ke PostgreSQL, mendefinisikan skema, menjalankan migrasi, dan menulis query yang aman.

## 21.1 🧭 Memilih Tool

| Tool | Gaya | Kelebihan |
|---|---|---|
| **Drizzle ORM** | TypeScript-first, query seperti SQL | Ringan, cepat, kontrol tinggi |
| **Prisma** | Skema deklaratif + client | DX matang, migrasi jelas |

Keduanya cocok untuk SvelteKit. Pilih satu dan konsisten. Bab ini memakai **Drizzle** untuk contoh utama, lalu menunjukkan padanan Prisma.

## 21.2 🐘 Menyiapkan PostgreSQL

Buat database:

```sql
CREATE DATABASE taskboard;
```

`DATABASE_URL` di `.env`:

```ini
DATABASE_URL=postgresql://postgres:password@localhost:5432/taskboard
```

Tambahkan `.env` ke `.gitignore`. Jangan pernah commit kredensial.

## 21.3 📦 Instalasi Drizzle

```bash
npm install drizzle-orm postgres
npm install -D drizzle-kit
```

## 21.4 🧱 Skema

`src/lib/server/schema.js`:

```js
import { relations } from 'drizzle-orm'
import {
  boolean,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'

export const prioritas = pgEnum('prioritas', ['rendah', 'sedang', 'tinggi'])
export const statusTugas = pgEnum('status_tugas', ['todo', 'progress', 'done'])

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

export const boards = pgTable('boards', {
  id: uuid('id').defaultRandom().primaryKey(),
  nama: text('nama').notNull(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const tugas = pgTable('tugas', {
  id: uuid('id').defaultRandom().primaryKey(),
  boardId: uuid('board_id').notNull().references(() => boards.id, { onDelete: 'cascade' }),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  judul: text('judul').notNull(),
  deskripsi: text('deskripsi'),
  prioritas: prioritas('prioritas').default('sedang').notNull(),
  status: statusTugas('status').default('todo').notNull(),
  selesai: boolean('selesai').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const usersRelations = relations(users, ({ many }) => ({
  boards: many(boards),
  tugas: many(tugas),
}))

export const boardsRelations = relations(boards, ({ one, many }) => ({
  user: one(users, { fields: [boards.userId], references: [users.id] }),
  tugas: many(tugas),
}))

export const tugasRelations = relations(tugas, ({ one }) => ({
  board: one(boards, { fields: [tugas.boardId], references: [boards.id] }),
  user: one(users, { fields: [tugas.userId], references: [users.id] }),
}))
```

## 21.5 🔌 Koneksi

`src/lib/server/db.js`:

```js
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { env } from '$env/dynamic/private'
import * as schema from './schema'

if (!env.DATABASE_URL) {
  throw new Error('DATABASE_URL belum diatur')
}

const client = postgres(env.DATABASE_URL, {
  prepare: false,
})

export const db = drizzle(client, { schema })
```

`prepare: false` membantu kompatibilitas dengan connection pooler seperti PgBouncer.

## 21.6 🛠️ Konfigurasi Drizzle Kit

`drizzle.config.js`:

```js
import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './src/lib/server/schema.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
})
```

Perintah:

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
npx drizzle-kit studio
```

`generate` membuat file SQL migrasi. `migrate` menjalankannya. `push` hanya untuk prototipe karena tidak menyimpan riwayat migrasi.

## 21.7 🧪 Query Dasar

```js
import { db } from '$lib/server/db'
import { tugas } from '$lib/server/schema'
import { and, desc, eq } from 'drizzle-orm'

export async function daftarTugas(userId) {
  return db
    .select()
    .from(tugas)
    .where(eq(tugas.userId, userId))
    .orderBy(desc(tugas.createdAt))
}

export async function tugasMilik(userId, id) {
  const rows = await db
    .select()
    .from(tugas)
    .where(and(eq(tugas.id, id), eq(tugas.userId, userId)))
    .limit(1)

  return rows[0] ?? null
}
```

Selalu filter dengan `userId`. ID dari URL tidak cukup untuk otorisasi.

## 21.8 ➕ Insert, Update, Delete

```js
const [baru] = await db
  .insert(tugas)
  .values({ boardId, userId, judul })
  .returning()

await db
  .update(tugas)
  .set({ selesai: true, status: 'done' })
  .where(and(eq(tugas.id, id), eq(tugas.userId, userId)))

await db
  .delete(tugas)
  .where(and(eq(tugas.id, id), eq(tugas.userId, userId)))
```

## 21.9 🔗 Relasi

```js
const hasil = await db.query.tugas.findMany({
  where: (t, { eq }) => eq(t.userId, userId),
  with: {
    board: true,
  },
  limit: 20,
})
```

Relasi membantu menghindari query berulang. Tetap periksa jumlah query; eager loading yang berlebihan juga mahal.

## 21.10 🔄 Transaksi

```js
await db.transaction(async (tx) => {
  const [board] = await tx
    .insert(boards)
    .values({ nama: 'Proyek Baru', userId })
    .returning()

  await tx.insert(tugas).values({
    boardId: board.id,
    userId,
    judul: 'Tugas pertama',
  })
})
```

Gunakan transaksi saat beberapa perubahan harus berhasil bersama.

## 21.11 📄 Pagination

```js
import { count, desc, eq } from 'drizzle-orm'
import { db } from '$lib/server/db'
import { tugas } from '$lib/server/schema'

export async function halamanTugas(userId, page = 1, perPage = 10) {
  const offset = (Math.max(1, page) - 1) * perPage

  const data = await db
    .select()
    .from(tugas)
    .where(eq(tugas.userId, userId))
    .orderBy(desc(tugas.createdAt))
    .limit(perPage)
    .offset(offset)

  const [{ total }] = await db
    .select({ total: count() })
    .from(tugas)
    .where(eq(tugas.userId, userId))

  return { data, total, page, perPage }
}
```

Jangan memakai offset besar untuk data sangat besar; pertimbangkan cursor pagination.

## 21.12 🚀 Prisma Sebagai Alternatif

Instalasi:

```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

`prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  nama      String
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  boards    Board[]
  tugas     Tugas[]
}

model Board {
  id    String  @id @default(cuid())
  nama  String
  user  User    @relation(fields: [userId], references: [id])
  userId String
  tugas Tugas[]
}

model Tugas {
  id         String   @id @default(cuid())
  judul      String
  selesai    Boolean  @default(false)
  board      Board    @relation(fields: [boardId], references: [id])
  boardId    String
  user       User     @relation(fields: [userId], references: [id])
  userId     String
  createdAt  DateTime @default(now())
}
```

Migrasi:

```bash
npx prisma migrate dev --name init
```

Client:

```js
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
```

Query:

```js
const daftar = await prisma.tugas.findMany({
  where: { userId },
  orderBy: { createdAt: 'desc' },
  take: 20,
})
```

## 21.13 🛡️ Keamanan Database

- Jangan mengekspos `DATABASE_URL`.
- Gunakan user database dengan hak minimum.
- Validasi dan otorisasi di server.
- Gunakan query parameterized (ORM membantu).
- Batasi ukuran input.
- Backup dan uji restore.
- Gunakan pooler di serverless.
- Jangan memakai `db:push` sebagai alur production.

## 📌 Ringkasan

- Drizzle ringan dan dekat dengan SQL; Prisma punya DX kuat.
- Skema dan migrasi harus versioned.
- `DATABASE_URL` hanya di server.
- Selalu filter data dengan pemiliknya.
- Gunakan transaksi untuk operasi majemuk.
- Pooling penting di serverless.

## 🧪 Latihan

1. Buat database `taskboard`.
2. Definisikan tabel users, sessions, boards, tugas.
3. Jalankan migrasi Drizzle.
4. Buat query daftar dan detail dengan filter `userId`.
5. Tambahkan pagination.
6. Ulangi satu query yang sama dengan Prisma.

::: tip 💡 Tips
Tulis query untuk “data milik user ini” sejak awal. Menambahkan otorisasi setelah aplikasi besar jauh lebih mahal daripada membiasakannya dari awal.
:::
