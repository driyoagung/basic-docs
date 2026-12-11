---
title: "Bab 5 — Reaktivitas dengan Runes"
---

# ✨ Bab 5 — Reaktivitas dengan Runes ⭐

> 🎯 **Tujuan Bab:** memahami inti Svelte 5: `$state`, `$derived`, `$effect`, dan aturan pemakaiannya.

## 5.1 🧠 Apa Itu Rune?

Rune adalah **bagian dari bahasa Svelte**, bukan fungsi biasa. Compiler mengenali `$state`, `$derived`, `$effect`, `$props`, dan mengubahnya menjadi kode reaktif.

```svelte
<script>
  let count = $state(0)
  let double = $derived(count * 2)

  $effect(() => {
    document.title = `${count} klik`
  })
</script>

<button onclick={() => count++}>
  {count} × 2 = {double}
</button>
```

| Rune | Fungsi |
|---|---|
| `$state` | Nilai reaktif yang bisa berubah |
| `$derived` | Nilai turunan dari nilai lain |
| `$effect` | Efek samping saat dependensi berubah |
| `$props` | Menerima props dari parent |
| `$bindable` | Props yang bisa di-bind |
| `$inspect` | Debug nilai reaktif |

## 5.2 🔄 `$state`

```svelte
<script>
  let jumlah = $state(0)
  let nama = $state('Budi')
  let tugas = $state([])
</script>
```

`$state` membuat nilai reaktif. Untuk object dan array, Svelte 5 membuat **Proxy** sehingga perubahan dalam juga reaktif:

```svelte
<script>
  let tugas = $state([
    { id: 1, teks: 'Belajar Svelte', selesai: false }
  ])

  function selesai(id) {
    const t = tugas.find((x) => x.id === id)
    t.selesai = true          // mutasi langsung → UI ikut berubah
  }
</script>
```

Bandingkan dengan React yang mengharuskan salinan baru:

```js
// React
setTugas(tugas.map(t => t.id === id ? { ...t, selesai: true } : t))
```

### `$state.raw`

Untuk data besar yang tidak perlu reaktif dalam:

```js
let data = $state.raw({ items: [] })

// tidak reaktif jika dimutasi dalam
data.items.push('baru')

// reaktif jika diganti seluruhnya
data = { items: ['baru'] }
```

Gunakan `$state.raw` untuk data yang selalu diganti utuh, misalnya hasil API besar atau data yang dibaca sekali.

### `$state.snapshot`

Mengambil salinan biasa dari proxy:

```js
const salinan = $state.snapshot(tugas)
localStorage.setItem('tugas', JSON.stringify(salinan))
```

Gunakan saat meneruskan data ke library yang tidak memahami Proxy atau ke `structuredClone`.

## 5.3 🧮 `$derived`

```svelte
<script>
  let harga = $state(100000)
  let jumlah = $state(2)
  let total = $derived(harga * jumlah)
</script>

<p>Total: Rp{total.toLocaleString('id-ID')}</p>
```

`$derived` dihitung ulang saat dependensinya berubah. **Jangan** mengubah nilai `$derived` secara manual.

Untuk logika panjang, gunakan `$derived.by`:

```js
let ringkasan = $derived.by(() => {
  const selesai = tugas.filter((t) => t.selesai).length
  const belum = tugas.length - selesai
  return { selesai, belum, persen: tugas.length ? (selesai / tugas.length) * 100 : 0 }
})
```

`$derived` vs `$effect`:

| Kebutuhan | Pakai |
|---|---|
| Menghitung nilai dari nilai lain | `$derived` |
| Mengubah DOM/library eksternal | `$effect` |
| Menyimpan ke localStorage | `$effect` |
| Menyinkronkan dua state | Biasanya salah desain |

## 5.4 ⚡ `$effect`

`$effect` menjalankan efek samping setelah DOM diperbarui. Hanya berjalan di browser.

```svelte
<script>
  let count = $state(0)

  $effect(() => {
    document.title = `${count} klik`
  })
</script>
```

Cleanup:

```js
$effect(() => {
  const id = setInterval(() => console.log('tick'), 1000)

  return () => clearInterval(id)
})
```

`$effect.pre` berjalan sebelum DOM diperbarui:

```js
$effect.pre(() => {
  console.log('sebelum update DOM')
})
```

> ⚠️ Jangan memakai `$effect` untuk menghitung nilai. Jika hasilnya bisa diturunkan dari state lain, gunakan `$derived`.

### Jebakan `$effect`

```js
// ❌ loop tak berujung
$effect(() => {
  count = count + 1
})
```

```js
// ❌ menyalin state tanpa alasan
$effect(() => {
  total = harga * jumlah
})
```

```js
// ✅ gunakan derived
let total = $derived(harga * jumlah)
```

## 5.5 🐞 `$inspect`

```svelte
<script>
  let count = $state(0)
  $inspect(count)
</script>
```

`$inspect` mencatat nilai saat berubah di console. Di development saja; tidak berjalan di production.

Untuk melihat jejak dependensi:

```js
$inspect(count).with((type, value) => {
  console.log(type, value)
})
```

## 5.6 📜 Aturan Runes

1. Runes hanya dipakai di file `.svelte` dan `.svelte.js`/`.svelte.ts`.
2. `$state` dan `$derived` dipakai di deklarasi variabel atau field class.
3. `$effect` dipakai sebagai statement, bukan di dalam kondisi.
4. `$props` hanya di top-level komponen.
5. Jangan memindahkan rune ke file `.js` biasa.
6. `$state` di module `.svelte.js` bersifat global untuk modul itu (Bab 12).

Contoh class:

```js
class Keranjang {
  items = $state([])
  total = $derived(this.items.reduce((a, i) => a + i.harga, 0))

  tambah(item) {
    this.items.push(item)
  }
}
```

## 5.7 🕰️ Mengapa Menggantikan `$:`?

Svelte 3/4:

```svelte
<script>
  let count = 0
  $: double = count * 2
</script>
```

Svelte 5:

```svelte
<script>
  let count = $state(0)
  let double = $derived(count * 2)
</script>
```

Runes membuat reaktivitas **eksplisit**:

- jelas mana yang state;
- jelas mana yang turunan;
- jelas mana yang efek;
- lebih mudah dianalisis compiler dan developer;
- bekerja baik di dalam fungsi dan class.

## 5.8 🎬 Studi Kasus: Daftar Tugas

```svelte
<script>
  import { onMount } from 'svelte'

  let tugas = $state([])
  let teks = $state('')
  let filter = $state('semua')

  let terfilter = $derived(
    tugas.filter((t) => {
      if (filter === 'selesai') return t.selesai
      if (filter === 'belum') return !t.selesai
      return true
    })
  )

  let jumlahSelesai = $derived(tugas.filter((t) => t.selesai).length)

  function tambah() {
    const isi = teks.trim()
    if (!isi) return

    tugas.push({
      id: crypto.randomUUID(),
      teks: isi,
      selesai: false,
    })
    teks = ''
  }

  function toggle(id) {
    const t = tugas.find((x) => x.id === id)
    if (t) t.selesai = !t.selesai
  }

  $effect(() => {
    localStorage.setItem('tugas', JSON.stringify($state.snapshot(tugas)))
  })

  onMount(() => {
    const simpan = localStorage.getItem('tugas')
    if (simpan) tugas = JSON.parse(simpan)
  })
</script>

<input bind:value={teks} placeholder="Tugas baru" />
<button onclick={tambah}>Tambah</button>

<p>{jumlahSelesai} dari {tugas.length} selesai</p>

<select bind:value={filter}>
  <option value="semua">Semua</option>
  <option value="belum">Belum</option>
  <option value="selesai">Selesai</option>
</select>

<ul>
  {#each terfilter as t (t.id)}
    <li>
      <label>
        <input
          type="checkbox"
          checked={t.selesai}
          onchange={() => toggle(t.id)}
        />
        {t.teks}
      </label>
    </li>
  {/each}
</ul>
```

Perhatikan:

- `tugas` dimutasi langsung;
- `terfilter` dan `jumlahSelesai` memakai `$derived`;
- `$effect` hanya untuk persistensi;
- data awal dimuat di `onMount` agar aman di SSR.

## 📌 Ringkasan

- `$state` untuk nilai yang berubah.
- `$derived` untuk nilai yang dihitung.
- `$effect` untuk efek samping, bukan perhitungan.
- `$state.raw` untuk data besar yang diganti utuh.
- Runes eksplisit dan hanya berlaku di file Svelte.

## 🧪 Latihan

1. Buat counter dengan `$state` dan `$derived`.
2. Buat daftar tugas dengan filter dan hitungan selesai.
3. Simpan daftar ke `localStorage` dengan `$effect`.
4. Ganti satu `$effect` yang menghitung nilai menjadi `$derived`.
5. Jelaskan kapan memakai `$state.raw`.

::: tip 💡 Tips
Jika UI tidak berubah, periksa apakah nilai benar-benar `$state`. Variabel biasa tidak reaktif di Svelte 5. Jika UI berubah terus tanpa henti, cari `$effect` yang menulis ke state yang dibacanya.
:::
