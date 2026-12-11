---
title: "Bab 22 — Testing"
---

# 🧪 Bab 22 — Testing

> 🎯 **Tujuan Bab:** menguji logika, komponen, dan alur pengguna SvelteKit dengan Vitest dan Playwright.

## 22.1 🧠 Piramida Testing

| Lapisan | Alat | Kecepatan | Jumlah |
|---|---|---|---|
| Unit | Vitest | Sangat cepat | Banyak |
| Komponen | Testing Library | Cepat | Sedang |
| End-to-end | Playwright | Lambat | Sedikit, kritis |

Fokus pada perilaku pengguna, bukan detail implementasi.

## 22.2 📦 Instalasi

```bash
npm install -D vitest @testing-library/svelte @testing-library/jest-dom jsdom
npm install -D @playwright/test
npx playwright install
```

## 22.3 ⚙️ Konfigurasi Vitest

`vite.config.js`:

```js
import { defineConfig } from 'vitest/config'
import { sveltekit } from '@sveltejs/kit/vite'

export default defineConfig({
  plugins: [sveltekit()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.js'],
    include: ['src/**/*.{test,spec}.{js,ts}'],
  },
})
```

`src/tests/setup.js`:

```js
import '@testing-library/jest-dom/vitest'
```

Script `package.json`:

```json
{
  "scripts": {
    "test": "vitest",
    "test:run": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

## 22.4 🧮 Unit Test

`src/lib/utils/format.test.js`:

```js
import { describe, expect, it } from 'vitest'
import { formatTanggal } from './format'

describe('formatTanggal', () => {
  it('memformat tanggal Indonesia', () => {
    expect(formatTanggal(new Date('2026-01-15'))).toBe('15 Januari 2026')
  })

  it('mengembalikan tanda hubung untuk tanggal kosong', () => {
    expect(formatTanggal(null)).toBe('-')
  })
})
```

Unit test terbaik untuk fungsi murni: input jelas, output jelas, tanpa browser/database.

## 22.5 🧩 Komponen

`src/lib/components/Tombol.svelte`:

```svelte
<script>
  let { label, onclick, disabled = false } = $props()
</script>

<button {disabled} {onclick}>{label}</button>
```

`src/lib/components/Tombol.test.js`:

```js
import { fireEvent, render, screen } from '@testing-library/svelte'
import { describe, expect, it, vi } from 'vitest'
import Tombol from './Tombol.svelte'

describe('Tombol', () => {
  it('menampilkan label', async () => {
    await render(Tombol, { props: { label: 'Simpan' } })

    expect(screen.getByRole('button', { name: 'Simpan' })).toBeInTheDocument()
  })

  it('memanggil onclick', async () => {
    const onclick = vi.fn()
    await render(Tombol, { props: { label: 'Simpan', onclick } })

    await fireEvent.click(screen.getByRole('button'))

    expect(onclick).toHaveBeenCalledOnce()
  })

  it('bisa dinonaktifkan', async () => {
    await render(Tombol, { props: { label: 'Simpan', disabled: true } })

    expect(screen.getByRole('button')).toBeDisabled()
  })
})
```

Pada Svelte 5, event handler adalah prop (`onclick`), bukan `createEventDispatcher`.

## 22.6 🧪 Menguji Form

```js
it('menampilkan error saat judul kosong', async () => {
  await render(FormTugas, {
    props: {
      form: { error: 'Judul wajib diisi' },
    },
  })

  expect(screen.getByText('Judul wajib diisi')).toBeInTheDocument()
})
```

Uji state error, loading, dan hasil sukses. Jangan hanya menguji render awal.

## 22.7 🔌 Menguji Kode Server

Pisahkan logika dari SvelteKit agar mudah diuji:

```js
// src/lib/server/tugas.js
export function validasiJudul(judul) {
  const bersih = judul?.trim() ?? ''
  if (bersih.length < 3) return { ok: false, error: 'Minimal 3 karakter' }
  return { ok: true, nilai: bersih }
}
```

```js
import { expect, it } from 'vitest'
import { validasiJudul } from './tugas'

it('menolak judul pendek', () => {
  expect(validasiJudul('ab')).toEqual({
    ok: false,
    error: 'Minimal 3 karakter',
  })
})
```

Untuk `load`, panggil fungsi dengan objek event tiruan dan mock database:

```js
vi.mock('$lib/server/db', () => ({
  db: {
    select: vi.fn().mockReturnValue({
      from: vi.fn().mockReturnValue({
        where: vi.fn().mockResolvedValue([{ id: '1', judul: 'Tes' }]),
      }),
    }),
  },
}))
```

Mock `$app/navigation` dan modul SvelteKit lain bila diperlukan:

```js
vi.mock('$app/navigation', () => ({
  goto: vi.fn(),
  invalidateAll: vi.fn(),
}))
```

## 22.8 🎭 End-to-End dengan Playwright

`playwright.config.js`:

```js
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:5173',
  },
  webServer: {
    command: 'npm run dev',
    port: 5173,
    reuseExistingServer: !process.env.CI,
  },
})
```

`e2e/auth.spec.js`:

```js
import { expect, test } from '@playwright/test'

test('pengguna bisa login dan melihat board', async ({ page }) => {
  await page.goto('/login')

  await page.getByLabel('Email').fill('demo@example.com')
  await page.getByLabel('Password').fill('password123')
  await page.getByRole('button', { name: 'Masuk' }).click()

  await expect(page).toHaveURL(/\/board$/)
  await expect(page.getByRole('heading', { name: 'Board' })).toBeVisible()
})
```

Alur E2E yang layak diuji:

- register → login → logout;
- tambah tugas → muncul di board;
- pindah kolom;
- hapus tugas;
- akses route terproteksi tanpa login.

## 22.9 🧹 Prinsip Test yang Baik

- Uji perilaku, bukan nama fungsi internal.
- Satu test satu alasan gagal.
- Hindari tidur `setTimeout`; tunggu elemen/keadaan.
- Data test harus isolated.
- Jangan menguji library pihak ketiga.
- Test yang flaky harus diperbaiki, bukan diabaikan.

## 22.10 🔁 CI

```yaml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm run check
      - run: npm run test:run
      - run: npm run build
```

Tambahkan E2E di job terpisah dengan database test.

## 📌 Ringkasan

- Vitest untuk unit dan komponen.
- Testing Library menguji dari sudut pandang pengguna.
- Playwright untuk alur kritis.
- Pisahkan logika server agar mudah diuji.
- Mock modul SvelteKit dan database dengan hati-hati.
- CI menjaga kualitas seiring perubahan.

## 🧪 Latihan

1. Tulis unit test untuk validator.
2. Tulis test komponen tombol.
3. Uji tampilan error form.
4. Buat E2E login.
5. Jalankan semua test di CI.

::: tip 💡 Tips
Mulai dari satu alur kritis: login. Setelah itu tambahkan test untuk bug yang benar-benar pernah terjadi. Test yang tidak pernah gagal untuk alasan yang berguna hanya menambah biaya.
:::
