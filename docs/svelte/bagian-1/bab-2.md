---
title: "Bab 2 — Svelte vs React vs Vue"
---

# ⚖️ Bab 2 — Svelte vs React vs Vue ⭐

> 🎯 **Tujuan Bab:** membandingkan ketiganya dengan kode nyata dan trade-off jujur, bukan sekadar klaim “lebih cepat”.

## 2.1 💻 Kode yang Sama di Tiga Framework

### React

```jsx
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  const double = count * 2

  return (
    <button onClick={() => setCount(count + 1)}>
      {count} × 2 = {double}
    </button>
  )
}
```

### Vue

```vue
<script setup>
import { ref, computed } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">{{ count }} × 2 = {{ double }}</button>
</template>
```

### Svelte 5

```svelte
<script>
  let count = $state(0)
  let double = $derived(count * 2)
</script>

<button onclick={() => count++}>
  {count} × 2 = {double}
</button>
```

Ketiganya menghasilkan UI yang sama. Perbedaannya ada pada **model reaktivitas** dan **cara framework bekerja**.

## 2.2 🧠 Perbedaan Cara Kerja

| Topik | React | Vue | Svelte |
|---|---|---|---|
| Saat state berubah | Komponen dijalankan ulang, virtual DOM dibandingkan | Efek reaktif memicu render ulang | Bagian DOM terkait diperbarui langsung |
| Aturan khusus | Hooks, dependency array, immutability | `.value` pada `ref`, `ref` vs `reactive` | Mutasi `$state` langsung |
| Optimasi manual | `useMemo`, `useCallback`, `memo` | Jarang | Jarang |
| Array/object | Buat salinan baru | Mutasi langsung boleh | Mutasi langsung boleh |
| Lokasi tampilan | JSX di dalam JavaScript | Template terpisah | Markup di bawah `<script>` |

## 2.3 🗺️ Peta Istilah

| Konsep | React | Vue | Svelte 5 |
|---|---|---|---|
| State lokal | `useState` | `ref()` | `$state()` |
| Nilai turunan | `useMemo` | `computed()` | `$derived()` |
| Efek samping | `useEffect` | `watch`/`watchEffect` | `$effect()` |
| Props | parameter fungsi | `defineProps()` | `$props()` |
| Two-way binding | `value` + `onChange` | `v-model` | `bind:value` |
| Kondisional | `cond && <X/>` | `v-if` | `{#if cond}` |
| Looping | `.map()` | `v-for` | `{#each}` |
| Slot/children | `children` | `<slot>` | `{@render children()}` |
| Event | `onClick` | `@click` | `onclick` |
| Lifecycle mount | `useEffect(..., [])` | `onMounted` | `onMount` |
| Context | `createContext` | `provide/inject` | `setContext`/`getContext` |
| State global | Redux/Zustand | Pinia | `.svelte.js` + Runes |
| Async di template | Suspense/library | `<Suspense>` | `{#await}` |
| Meta-framework | Next.js | Nuxt | SvelteKit |

## 2.4 ✅ Keunggulan Svelte

| Keunggulan | Penjelasan |
|---|---|
| Kode ringkas | Lebih sedikit boilerplate |
| Tanpa virtual DOM | Update langsung ke DOM |
| Bundle kecil | Runtime minimal |
| Reaktivitas sederhana | Tidak ada aturan hooks |
| Fitur bawaan | Scoped CSS, transisi, binding form, `{#await}` |
| Kurva belajar landai | Dekat dengan HTML/CSS/JS |
| Pesan error ramah | Termasuk peringatan a11y saat kompilasi |

> ⚠️ **Catatan jujur:** klaim “Svelte lebih cepat” sangat bergantung pada aplikasi. Pada aplikasi nyata yang ditulis dengan baik, ketiganya cukup cepat. Pilih berdasarkan tim, ekosistem, dan kebutuhan.

## 2.5 ⚠️ Trade-off Svelte

| Kekurangan | Dampak |
|---|---|
| Ekosistem lebih kecil | Lebih sedikit library dan komponen UI |
| Pasar kerja lebih kecil | Lowongan Svelte lebih sedikit |
| Tutorial bercampur versi | Banyak materi Svelte 3/4 |
| Sintaks khusus | `{#if}`, runes, dan blok bukan JavaScript biasa |
| Tooling pihak ketiga | Sebagian library hanya untuk React/Vue |
| Komunitas lebih kecil | Kasus niche lebih sulit dicari |

## 2.6 🎯 Kapan Memilih yang Mana?

| Situasi | Kecenderungan |
|---|---|
| Butuh ekosistem terbesar dan mudah merekrut | React |
| Tim campuran, template familiar | Vue |
| Project baru kecil-menengah, kode ringkas | Svelte |
| Situs konten/aplikasi interaktif ringan | SvelteKit |
| Codebase besar React/Vue | Tetap, kecuali ada alasan kuat |
| Belajar untuk karier | React, plus Svelte sebagai nilai tambah |

## 2.7 🔬 “Tanpa Virtual DOM” Bukan Jaminan Selalu Cepat

Virtual DOM bukan satu-satunya sumber biaya. Aplikasi bisa lambat karena:

- query database yang buruk;
- render daftar besar tanpa virtualisasi;
- bundle JavaScript terlalu besar;
- gambar dan font tidak dioptimasi;
- state global yang memicu update berlebihan.

Svelte menghilangkan sebagian overhead framework, tetapi tidak menghilangkan kebutuhan optimasi aplikasi.

## 2.8 🧬 Fine-Grained Reactivity

Svelte 5 memakai reaktivitas berbasis **signal**. Idenya:

- setiap nilai reaktif punya dependensi;
- ketika nilai berubah, hanya pembaca yang bergantung padanya yang diperbarui;
- tidak perlu membandingkan seluruh pohon virtual DOM.

Framework lain juga bergerak ke arah serupa (signal di Vue, React Compiler, dan eksperimen tanpa VDOM). Jadi “Svelte vs React” bukan pertarungan ide yang sepenuhnya berbeda; ketiganya saling meminjam.

## 2.9 ❓ Pertanyaan Umum

**“Apakah Svelte siap production?”**
Ya. SvelteKit dipakai untuk aplikasi nyata. Tetap evaluasi kebutuhan library, tim, dan dukungan jangka panjang.

**“Apakah Svelte akan ditinggalkan?”**
Tidak ada jaminan untuk framework apa pun. Svelte punya komunitas aktif dan pengembangan berkelanjutan. Risiko ini sama seperti memilih teknologi lain.

**“Apakah harus pindah dari React?”**
Tidak, kecuali Svelte menyelesaikan masalah nyata Anda: kode lebih ringkas, bundle lebih kecil, atau pengalaman developer yang lebih cocok.

## 📌 Ringkasan

- Ketiganya bisa membangun aplikasi yang sama.
- Svelte memindahkan banyak pekerjaan ke waktu kompilasi.
- React unggul di ekosistem dan pasar kerja.
- Vue menawarkan keseimbangan template dan reaktivitas.
- Pilihan framework adalah trade-off, bukan agama.

## 🧪 Latihan

1. Tulis ulang contoh counter dalam ketiga framework.
2. Sebutkan tiga keunggulan dan tiga kekurangan Svelte.
3. Kapan Anda **tidak** memilih Svelte?
4. Jelaskan arti fine-grained reactivity.
5. Cari satu library React yang tidak punya padanan Svelte dan diskusikan dampaknya.

::: tip 💡 Tips
Jika sedang membangun produk nyata, buat spike kecil di dua framework dengan fitur yang sama. Keputusan berdasarkan pengalaman tim biasanya lebih baik daripada benchmark.
:::
