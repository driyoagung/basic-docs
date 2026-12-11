---
title: "Bab 8 — Binding & Form"
---

# 📝 Bab 8 — Binding & Form

> 🎯 **Tujuan Bab:** menghubungkan input HTML ke state Svelte dengan `bind:` dan membangun form yang tervalidasi.

## 8.1 🔤 `bind:value`

```svelte
<script>
  let nama = $state('')
  let umur = $state(20)
</script>

<input bind:value={nama} />
<textarea bind:value={nama}></textarea>
<input type="number" bind:value={umur} />
```

Untuk `<input type="number">` dan `type="range"`, Svelte mengubah nilainya menjadi angka.

`<select>`:

```svelte
<script>
  let kota = $state('bandung')
</script>

<select bind:value={kota}>
  <option value="jakarta">Jakarta</option>
  <option value="bandung">Bandung</option>
  <option value="surabaya">Surabaya</option>
</select>

<p>Kota: {kota}</p>
```

## 8.2 ☑️ Checkbox & Radio

```svelte
<script>
  let setuju = $state(false)
  let jenis = $state('reguler')
</script>

<label>
  <input type="checkbox" bind:checked={setuju} />
  Saya setuju
</label>

<label>
  <input type="radio" value="reguler" bind:group={jenis} />
  Reguler
</label>

<label>
  <input type="radio" value="premium" bind:group={jenis} />
  Premium
</label>
```

`bind:group` untuk banyak pilihan:

```svelte
<script>
  let minat = $state([])
</script>

<label>
  <input type="checkbox" value="svelte" bind:group={minat} />
  Svelte
</label>

<label>
  <input type="checkbox" value="react" bind:group={minat} />
  React
</label>

<p>{minat.join(', ')}</p>
```

## 8.3 🎯 `bind:this`

Mengakses elemen DOM:

```svelte
<script>
  let inputEl = $state()

  function fokus() {
    inputEl?.focus()
  }
</script>

<input bind:this={inputEl} />
<button onclick={fokus}>Fokus</button>
```

`bind:this` juga bisa dipakai untuk komponen, tetapi gunakan dengan hemat. Akses DOM langsung sebaiknya dibungkus dalam action (Bab 11).

## 8.4 📐 Binding Dimensi & Media

Ukuran elemen:

```svelte
<script>
  let lebar = $state(0)
</script>

<div bind:clientWidth={lebar}>
  Lebar: {lebar}px
</div>
```

Media:

```svelte
<script>
  let waktu = $state(0)
</script>

<video bind:currentTime={waktu} src="/video.mp4"></video>
<p>Waktu: {waktu.toFixed(1)} detik</p>
```

Binding yang tersedia antara lain `clientWidth`, `clientHeight`, `offsetWidth`, `offsetHeight`, `contentRect`, `currentTime`, `paused`, `volume`, `muted`, dan `duration`.

## 8.5 ✅ Validasi Dasar

```svelte
<script>
  let nama = $state('')
  let email = $state('')
  let error = $state({})

  function validasi() {
    const e = {}

    if (!nama.trim()) e.nama = 'Nama wajib diisi'
    if (!email.includes('@')) e.email = 'Email tidak valid'

    error = e
    return Object.keys(e).length === 0
  }

  function kirim(e) {
    e.preventDefault()
    if (!validasi()) return

    console.log({ nama, email })
  }
</script>

<form onsubmit={kirim} novalidate>
  <label>
    Nama
    <input bind:value={nama} />
  </label>
  {#if error.nama}<p class="error">{error.nama}</p>{/if}

  <label>
    Email
    <input type="email" bind:value={email} />
  </label>
  {#if error.email}<p class="error">{error.email}</p>{/if}

  <button>Kirim</button>
</form>
```

Validasi klien membantu UX, tetapi **bukan keamanan**. Validasi tetap harus dijalankan di server (Bab 17).

## 8.6 🔄 Dibandingkan dengan React

React sering memakai controlled input:

```jsx
<input value={nama} onChange={(e) => setNama(e.target.value)} />
```

Svelte:

```svelte
<input bind:value={nama} />
```

Binding Svelte adalah gula sintaks untuk event + nilai. Untuk input biasa, ini menghilangkan boilerplate. Untuk input yang butuh transformasi khusus, Anda tetap bisa memakai `oninput` manual.

## 8.7 🧾 `bind:value` pada Komponen

Dengan `$bindable`:

`Input.svelte`:

```svelte
<script>
  let { value = $bindable(''), label, error } = $props()
</script>

<label>
  {label}
  <input bind:value />
</label>
{#if error}<p class="error">{error}</p>{/if}
```

Parent:

```svelte
<Input label="Nama" bind:value={nama} error={error.nama} />
```

## 8.8 🎬 Studi Kasus: Form Pendaftaran

```svelte
<script>
  let form = $state({
    nama: '',
    email: '',
    password: '',
    setuju: false,
  })

  let error = $state({})
  let sukses = $state(false)

  function kirim(e) {
    e.preventDefault()
    const err = {}

    if (form.nama.trim().length < 3) err.nama = 'Nama minimal 3 karakter'
    if (!form.email.includes('@')) err.email = 'Email tidak valid'
    if (form.password.length < 8) err.password = 'Password minimal 8 karakter'
    if (!form.setuju) err.setuju = 'Centang persetujuan'

    error = err
    if (Object.keys(err).length > 0) return

    sukses = true
    form = { nama: '', email: '', password: '', setuju: false }
  }
</script>

{#if sukses}
  <p>Pendaftaran berhasil!</p>
{/if}

<form onsubmit={kirim} novalidate>
  <label>
    Nama
    <input bind:value={form.nama} />
  </label>
  {#if error.nama}<p class="error">{error.nama}</p>{/if}

  <label>
    Email
    <input type="email" bind:value={form.email} />
  </label>
  {#if error.email}<p class="error">{error.email}</p>{/if}

  <label>
    Password
    <input type="password" bind:value={form.password} />
  </label>
  {#if error.password}<p class="error">{error.password}</p>{/if}

  <label>
    <input type="checkbox" bind:checked={form.setuju} />
    Saya setuju
  </label>
  {#if error.setuju}<p class="error">{error.setuju}</p>{/if}

  <button>Daftar</button>
</form>

<style>
  .error {
    color: #b91c1c;
    font-size: 0.875rem;
  }
</style>
```

## 📌 Ringkasan

- `bind:value` untuk input, textarea, dan select.
- `bind:checked` dan `bind:group` untuk checkbox/radio.
- `bind:this` untuk akses DOM.
- Binding dimensi/media tersedia untuk kebutuhan khusus.
- Validasi klien untuk UX; validasi server untuk keamanan.

## 🧪 Latihan

1. Buat form nama dan email dengan binding.
2. Buat pilihan radio dengan `bind:group`.
3. Tambahkan validasi per field.
4. Fokuskan input pertama saat tombol diklik dengan `bind:this`.
5. Tampilkan lebar elemen dengan `bind:clientWidth`.

::: tip 💡 Tips
Jangan memakai `bind:value` untuk semua input secara refleks. Jika nilai perlu diubah saat mengetik (misalnya uppercase otomatis), `oninput` eksplisit lebih jelas.
:::
