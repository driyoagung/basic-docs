---
title: "Bab 14 — TypeScript di Svelte"
---

# 🟦 Bab 14 — TypeScript di Svelte

> 🎯 **Tujuan Bab:** menambahkan tipe pada komponen, state, props, event, dan data SvelteKit tanpa membuat kode ribet.

## 14.1 🧩 Mengaktifkan TypeScript

```svelte
<script lang="ts">
  let nama: string = $state('Budi')
  let umur: number = $state(20)
</script>

<p>{nama} ({umur})</p>
```

Project SvelteKit baru biasanya sudah menyertakan `tsconfig.json` dan dukungan TypeScript. Jika belum:

```bash
npx sv add typescript
```

## 14.2 📥 Mengetik Props

```svelte
<script lang="ts">
  type Props = {
    label: string
    varian?: 'primary' | 'ghost' | 'danger'
    onklik?: (event: MouseEvent) => void
  }

  let { label, varian = 'primary', onklik }: Props = $props()
</script>

<button class={varian} onclick={onklik}>{label}</button>
```

| Tipe | Arti |
|---|---|
| `string` | Wajib string |
| `string \| undefined` | Boleh tidak ada |
| `'a' \| 'b'` | Hanya nilai tertentu |
| `(e: MouseEvent) => void` | Callback |

Props opsional ditandai `?`. Default value membuat props tidak wajib.

## 14.3 🧠 Mengetik State & Derived

```svelte
<script lang="ts">
  type Tugas = {
    id: string
    teks: string
    selesai: boolean
  }

  let tugas = $state<Tugas[]>([])
  let jumlah = $derived(tugas.length)
  let selesai = $derived(tugas.filter((t) => t.selesai).length)
</script>
```

`$state<T>(nilaiAwal)` memberi tipe eksplisit. Sering kali TypeScript bisa menyimpulkan sendiri:

```ts
let nama = $state('Budi')        // string
let tugas = $state<Tugas[]>([])  // perlu eksplisit untuk array kosong
```

Array kosong tanpa tipe akan dianggap `never[]`, sehingga perlu anotasi.

## 14.4 🧵 Tipe untuk Snippet

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte'

  type Props = {
    judul: string
    children?: Snippet
    footer?: Snippet
  }

  let { judul, children, footer }: Props = $props()
</script>
```

Snippet dengan parameter:

```svelte
<script lang="ts">
  import type { Snippet } from 'svelte'

  type Props<T> = {
    items: T[]
    row: Snippet<[T]>
  }

  let { items, row }: Props<T> = $props()
</script>

{#each items as item}
  {@render row(item)}
{/each}
```

## 14.5 🧬 Komponen Generik

Svelte 5 mendukung atribut `generics`:

```svelte
<script lang="ts" generics="T">
  import type { Snippet } from 'svelte'

  type Props = {
    items: T[]
    row: Snippet<[T]>
  }

  let { items, row }: Props = $props()
</script>

<ul>
  {#each items as item}
    <li>{@render row(item)}</li>
  {/each}
</ul>
```

Pemakaian:

```svelte
<Daftar items={produk}>
  {#snippet row(p)}
    <strong>{p.nama}</strong>
  {/snippet}
</Daftar>
```

## 14.6 🗺️ Tipe SvelteKit

SvelteKit menghasilkan tipe di `$types`:

`+page.server.ts`:

```ts
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async ({ locals }) => {
  return {
    user: locals.user,
  }
}
```

`+page.svelte`:

```svelte
<script lang="ts">
  import type { PageData } from './$types'

  let { data }: { data: PageData } = $props()
</script>

<p>Halo, {data.user?.nama ?? 'tamu'}</p>
```

Form action:

```ts
import type { Actions } from './$types'

export const actions: Actions = {
  default: async ({ request }) => {
    const form = await request.formData()
    return { sukses: true, nilai: form.get('nama') }
  },
}
```

```svelte
<script lang="ts">
  import type { ActionData } from './$types'
  let { form }: { form: ActionData } = $props()
</script>
```

## 14.7 🧪 `svelte-check`

```bash
npm run check
```

Perintah ini memeriksa:

- error TypeScript;
- error markup Svelte;
- props yang salah;
- aksesibilitas;
- CSS tak terpakai.

Jalankan di CI dan sebelum commit.

## 14.8 ⚠️ Kesalahan Umum

### `bind:this` mungkin `undefined`

```ts
let el: HTMLInputElement | undefined = $state()
```

### `event.target` bukan elemen yang diharapkan

Gunakan `currentTarget` dengan tipe:

```svelte
<input oninput={(e: Event) => {
  const input = e.currentTarget as HTMLInputElement
  nama = input.value
}} />
```

### Props anak belum tentu ada

```ts
let { children }: { children?: Snippet } = $props()
```

Lalu:

```svelte
{@render children?.()}
```

### `data` dari load bisa `null`

Tentukan tipe dan tangani state kosong di UI.

## 14.9 🎬 Studi Kasus: Komponen Bertipe

```svelte
<script lang="ts">
  type Produk = {
    id: number
    nama: string
    harga: number
  }

  type Props = {
    produk: Produk[]
  }

  let { produk }: Props = $props()
</script>

{#each produk as p (p.id)}
  <p>{p.nama} — Rp{p.harga.toLocaleString('id-ID')}</p>
{/each}
```

Jika parent mengirim `harga` sebagai string, `svelte-check` akan menangkapnya sebelum aplikasi berjalan.

## 📌 Ringkasan

- Gunakan `<script lang="ts">`.
- Ketik props dengan `type` dan `$props()`.
- Beri tipe eksplisit untuk array kosong.
- Snippet bertipe `Snippet`.
- SvelteKit menyediakan `PageData`, `ActionData`, dan tipe load/action.
- `svelte-check` adalah gerbang kualitas.

## 🧪 Latihan

1. Ubah satu komponen menjadi TypeScript.
2. Ketik props `Button`.
3. Ketik state array tugas.
4. Ketik snippet `row`.
5. Jalankan `npm run check` dan perbaiki error.

::: tip 💡 Tips
Jangan mengejar tipe sempurna di awal. Mulai dari props dan data, lalu tambahkan tipe saat error mulai sering muncul.
:::
