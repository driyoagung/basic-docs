---
title: "Bab 17 — Form Actions"
---

# 📤 Bab 17 — Form Actions ⭐

> 🎯 **Tujuan Bab:** menangani form dan mutasi data dengan pola SvelteKit yang tetap bekerja tanpa JavaScript.

## 17.1 🧠 Konsep

Form action adalah fungsi server yang dipanggil saat form dikirim.

`src/routes/tugas/+page.server.js`:

```js
import { fail, redirect } from '@sveltejs/kit'
import { db } from '$lib/server/db'
import { tugas } from '$lib/server/schema'

export const actions = {
  buat: async ({ request, locals }) => {
    const form = await request.formData()
    const judul = form.get('judul')?.toString().trim()

    if (!judul) {
      return fail(400, { judul, error: 'Judul wajib diisi' })
    }

    await db.insert(tugas).values({
      judul,
      userId: locals.user.id,
    })

    redirect(303, '/tugas')
  },
}
```

`src/routes/tugas/+page.svelte`:

```svelte
<script>
  let { form } = $props()
</script>

<form method="POST" action="?/buat">
  <input name="judul" value={form?.judul ?? ''} />
  {#if form?.error}
    <p>{form.error}</p>
  {/if}
  <button>Tambah</button>
</form>
```

Form ini bekerja **tanpa JavaScript**: browser mengirim POST, server memproses, lalu redirect.

## 17.2 🏷️ Action Default & Bernama

```js
export const actions = {
  default: async ({ request }) => {
    // action default
  },

  hapus: async ({ request }) => {
    // action bernama
  },
}
```

| Form | Action |
|---|---|
| `action="?/hapus"` | `hapus` |
| `action="?/buat"` | `buat` |
| tanpa `?/` | `default` |

## 17.3 ❌ `fail()`

```js
import { fail } from '@sveltejs/kit'

if (!email.includes('@')) {
  return fail(400, {
    email,
    error: 'Email tidak valid',
  })
}
```

Data dari `fail` tersedia di `form` pada halaman. Status 400 memberi tahu browser bahwa request gagal validasi.

## 17.4 🚀 `redirect()`

```js
import { redirect } from '@sveltejs/kit'

redirect(303, '/tugas')
```

Gunakan status `303` setelah POST. `redirect` melempar exception internal; jangan menangkapnya di `try/catch` yang menelan error.

```js
// ❌ redirect tertelan
try {
  redirect(303, '/tugas')
} catch (e) {
  console.error(e)
}
```

## 17.5 ⚡ `use:enhance`

```svelte
<script>
  import { enhance } from '$app/forms'
  let { form } = $props()
</script>

<form method="POST" action="?/buat" use:enhance>
  <input name="judul" value={form?.judul ?? ''} />
  {#if form?.error}<p>{form.error}</p>{/if}
  <button>Tambah</button>
</form>
```

`enhance`:

- mencegah reload halaman penuh;
- mengirim form lewat `fetch`;
- menerapkan hasil action;
- tetap memakai form HTML biasa jika JavaScript mati.

## 17.6 🎛️ Enhance Kustom

```svelte
<script>
  import { enhance } from '$app/forms'

  let loading = $state(false)
  let pesan = $state('')
</script>

<form
  method="POST"
  action="?/buat"
  use:enhance={({ cancel }) => {
    loading = true
    pesan = ''

    return async ({ result, update }) => {
      loading = false

      if (result.type === 'failure') {
        pesan = result.data?.error ?? 'Gagal menyimpan'
      }

      await update()
    }
  }}
>
  <input name="judul" />
  <button disabled={loading}>
    {loading ? 'Menyimpan...' : 'Tambah'}
  </button>
</form>

{#if pesan}<p>{pesan}</p>{/if}
```

Untuk optimistic UI, Anda bisa memperbarui state lokal sebelum `update()` selesai, lalu mengembalikannya jika gagal.

## 17.7 🛡️ Validasi dengan Zod

```bash
npm install zod
```

```js
import { z } from 'zod'
import { fail } from '@sveltejs/kit'

const skema = z.object({
  judul: z.string().trim().min(3, 'Minimal 3 karakter'),
  prioritas: z.enum(['rendah', 'sedang', 'tinggi']),
})

export const actions = {
  buat: async ({ request }) => {
    const data = Object.fromEntries(await request.formData())
    const hasil = skema.safeParse(data)

    if (!hasil.success) {
      return fail(400, {
        data,
        error: hasil.error.flatten().fieldErrors,
      })
    }

    // hasil.data sudah tervalidasi
  },
}
```

Validasi server wajib, meskipun klien juga punya validasi.

## 17.8 📎 Upload File

```js
import { writeFile } from 'node:fs/promises'
import { fail } from '@sveltejs/kit'

export const actions = {
  upload: async ({ request }) => {
    const form = await request.formData()
    const file = form.get('file')

    if (!(file instanceof File) || file.size === 0) {
      return fail(400, { error: 'File wajib dipilih' })
    }

    if (file.size > 2 * 1024 * 1024) {
      return fail(400, { error: 'Maksimal 2 MB' })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    await writeFile(`static/upload/${file.name}`, buffer)

    return { sukses: true }
  },
}
```

Untuk production, jangan memakai nama file dari pengguna tanpa sanitasi. Pertimbangkan object storage.

## 17.9 🗺️ Perbandingan

| Kebutuhan | Next.js | SvelteKit |
|---|---|---|
| Mutasi form | Server Actions | Form actions |
| Validasi error | state/action result | `fail()` + `form` |
| Progressive enhancement | bertahap | `use:enhance` |
| Redirect setelah POST | `redirect()` | `redirect(303, ...)` |

## 17.10 🎬 Studi Kasus: CRUD Tugas

```js
export const actions = {
  buat: async ({ request, locals }) => {
    const form = await request.formData()
    const judul = form.get('judul')?.toString().trim()

    if (!judul) return fail(400, { judul, error: 'Judul wajib diisi' })

    await db.insert(tugas).values({ judul, userId: locals.user.id })
    redirect(303, '/tugas')
  },

  hapus: async ({ request, locals }) => {
    const form = await request.formData()
    const id = form.get('id')?.toString()

    if (!id) return fail(400, { error: 'ID tidak valid' })

    await db.delete(tugas).where(
      and(eq(tugas.id, id), eq(tugas.userId, locals.user.id))
    )

    return { sukses: true }
  },
}
```

Halaman:

```svelte
<form method="POST" action="?/buat" use:enhance>
  <input name="judul" />
  <button>Tambah</button>
</form>

{#each data.daftar as t (t.id)}
  <form method="POST" action="?/hapus" use:enhance>
    <input type="hidden" name="id" value={t.id} />
    <span>{t.judul}</span>
    <button>Hapus</button>
  </form>
{/each}
```

## 📌 Ringkasan

- Form actions adalah fungsi server untuk form.
- `fail` mengembalikan error validasi.
- `redirect(303, ...)` setelah POST.
- `use:enhance` meningkatkan UX tanpa kehilangan progressive enhancement.
- Validasi server adalah keamanan; validasi klien hanya UX.

## 🧪 Latihan

1. Buat action `buat` dengan validasi judul.
2. Tampilkan error dari `fail` di form.
3. Tambahkan `use:enhance` dan loading state.
4. Buat action `hapus` dengan ID tersembunyi.
5. Validasi dengan Zod.

::: tip 💡 Tips
Selalu filter data dengan `userId` di server. Jangan percaya ID dari form; pengguna bisa mengubahnya.
:::
