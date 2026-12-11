---
title: "Bab 7 — Props & Komposisi Dasar"
---

# 🧱 Bab 7 — Props & Komposisi Dasar

> 🎯 **Tujuan Bab:** membuat komponen reusable dengan props yang jelas, default yang aman, dan aliran data satu arah.

## 7.1 📥 `$props()`

`Tombol.svelte`:

```svelte
<script>
  let { label, varian = 'primary', onklik } = $props()
</script>

<button class={varian} onclick={onklik}>
  {label}
</button>
```

Pemakaian:

```svelte
<script>
  import Tombol from '$lib/components/Tombol.svelte'
</script>

<Tombol label="Simpan" onklik={() => simpan()} />
<Tombol label="Batal" varian="ghost" />
```

| Bagian | Arti |
|---|---|
| `label` | Props wajib (dari sudut pemakaian) |
| `varian = 'primary'` | Default jika tidak dikirim |
| `onklik` | Callback dari parent |

## 7.2 🧾 Destructuring & Rest Props

```svelte
<script>
  let {
    label,
    varian = 'primary',
    onklik,
    ...sisa
  } = $props()
</script>

<button class={varian} onclick={onklik} {...sisa}>
  {label}
</button>
```

Sekarang atribut tambahan diteruskan ke `<button>`:

```svelte
<Tombol label="Hapus" disabled type="button" />
```

Gunakan rest props untuk komponen pembungkus yang ingin terasa seperti elemen asli. Hati-hati: semua atribut ikut diteruskan, termasuk yang tidak valid.

## 7.3 🔁 `$bindable`

Secara default, child **tidak boleh** mengubah props dari parent. Jika butuh two-way binding, tandai dengan `$bindable`:

`Input.svelte`:

```svelte
<script>
  let { value = $bindable(''), label } = $props()
</script>

<label>
  {label}
  <input bind:value />
</label>
```

Parent:

```svelte
<script>
  let nama = $state('')
</script>

<Input label="Nama" bind:value={nama} />
<p>Halo, {nama}</p>
```

`$bindable` sebaiknya dipakai untuk komponen form yang memang berperilaku seperti input. Untuk data lain, callback lebih jelas.

## 7.4 🧭 Aliran Data Satu Arah

```svelte
<!-- ❌ child mengubah props -->
<script>
  let { tugas } = $props()
  tugas.selesai = true
</script>
```

Walaupun object bisa dimutasi, itu membuat aliran data sulit dilacak. Lebih baik:

```svelte
<!-- ✅ child memberi tahu parent -->
<script>
  let { tugas, ontoggle } = $props()
</script>

<button onclick={() => ontoggle(tugas.id)}>
  {tugas.selesai ? 'Buka' : 'Selesai'}
</button>
```

Parent yang memiliki state dan memutuskan perubahan.

## 7.5 🗺️ Perbandingan React & Vue

| Kebutuhan | React | Vue | Svelte 5 |
|---|---|---|---|
| Props | parameter fungsi | `defineProps()` | `$props()` |
| Default | default parameter | `withDefaults` | nilai default destructuring |
| Rest | `...props` | `$attrs` | `...sisa` |
| Two-way | `value` + `onChange` | `v-model` | `$bindable` + `bind:` |
| Children | `children` | `<slot>` | `{@render children()}` |

## 7.6 🧩 Komponen UI Kecil

### Button

```svelte
<script>
  let {
    label,
    varian = 'primary',
    type = 'button',
    onklik,
    ...sisa
  } = $props()
</script>

<button {type} class="btn {varian}" onclick={onklik} {...sisa}>
  {label}
</button>

<style>
  .btn {
    padding: 0.5rem 1rem;
    border: 0;
    border-radius: 0.5rem;
    cursor: pointer;
  }

  .primary {
    background: #ff3e00;
    color: white;
  }

  .ghost {
    background: transparent;
    border: 1px solid #d1d5db;
  }
</style>
```

### Badge

```svelte
<script>
  let { teks, warna = 'netral' } = $props()
</script>

<span class="badge {warna}">{teks}</span>

<style>
  .badge {
    display: inline-block;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    font-size: 0.75rem;
  }

  .netral { background: #e5e7eb; }
  .sukses { background: #dcfce7; color: #166534; }
  .bahaya { background: #fee2e2; color: #991b1b; }
</style>
```

### Card

```svelte
<script>
  let { judul, children } = $props()
</script>

<section class="card">
  {#if judul}
    <h3>{judul}</h3>
  {/if}
  {@render children?.()}
</section>

<style>
  .card {
    border: 1px solid #e5e7eb;
    border-radius: 0.75rem;
    padding: 1rem;
  }
</style>
```

Pemakaian:

```svelte
<Card judul="Ringkasan">
  <p>3 tugas selesai hari ini.</p>
</Card>
```

## 7.7 🎬 Studi Kasus: Halaman Daftar

```svelte
<script>
  import Button from '$lib/components/Button.svelte'
  import Card from '$lib/components/Card.svelte'
  import Badge from '$lib/components/Badge.svelte'

  let tugas = $state([
    { id: 1, teks: 'Belajar props', selesai: true },
    { id: 2, teks: 'Bangun komponen', selesai: false },
  ])

  function toggle(id) {
    const t = tugas.find((x) => x.id === id)
    if (t) t.selesai = !t.selesai
  }
</script>

<Card judul="Daftar Tugas">
  {#each tugas as t (t.id)}
    <div class="baris">
      <span>{t.teks}</span>
      <Badge teks={t.selesai ? 'Selesai' : 'Belum'} warna={t.selesai ? 'sukses' : 'netral'} />
      <Button
        label={t.selesai ? 'Buka' : 'Selesaikan'}
        varian="ghost"
        onklik={() => toggle(t.id)}
      />
    </div>
  {/each}
</Card>

<style>
  .baris {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0;
  }
</style>
```

## 📌 Ringkasan

- `$props()` menerima props dari parent.
- Default value ditulis lewat destructuring.
- Rest props meneruskan atribut tambahan.
- `$bindable` untuk two-way binding yang memang diperlukan.
- Jangan memutasi props; gunakan callback.
- Komponen kecil yang konsisten mempercepat pengembangan.

## 🧪 Latihan

1. Buat `Button` dengan varian `primary`, `ghost`, dan `danger`.
2. Buat `Badge` dengan tiga warna.
3. Buat `Card` yang menerima `children`.
4. Tambahkan `...sisa` pada Button dan uji `disabled`.
5. Buat `Input` dengan `$bindable` dan `bind:value`.

::: tip 💡 Tips
Rancang props dari sudut pemakai komponen, bukan dari sudut implementasi. Jika props lebih dari 7–8, mungkin komponen perlu dipecah.
:::
