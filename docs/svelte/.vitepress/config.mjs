import { defineConfig } from 'vitepress'

const sections = [
  {
    title: 'Mengenal Svelte',
    chapters: [
      'Apa itu Svelte?',
      'Svelte vs React vs Vue ⭐',
      'Setup & Struktur Project',
    ],
  },
  {
    title: 'Fondasi Svelte',
    chapters: [
      'Anatomi Komponen & Template',
      'Reaktivitas dengan Runes ⭐',
      'Control Flow & Event',
      'Props & Komposisi Dasar',
      'Binding & Form',
    ],
  },
  {
    title: 'Fitur Khas Svelte',
    chapters: [
      'Styling',
      'Transisi & Animasi',
      'Lifecycle & Actions',
      'State Bersama: Store & .svelte.js ⭐',
    ],
  },
  {
    title: 'Komposisi Lanjutan & TypeScript',
    chapters: [
      'Snippets, Children & Elemen Khusus',
      'TypeScript di Svelte',
    ],
  },
  {
    title: 'SvelteKit',
    chapters: [
      'Routing & Layout',
      'Load Function & Data Fetching ⭐',
      'Form Actions ⭐',
      'API Route, Hooks & Middleware',
      'Mode Render & Deployment',
    ],
  },
  {
    title: 'Autentikasi & Database',
    chapters: [
      'Autentikasi & Sesi',
      'Database dengan Drizzle / Prisma',
    ],
  },
  {
    title: 'Testing & Performa',
    chapters: [
      'Testing',
      'Performa, Aksesibilitas & Debugging',
    ],
  },
  {
    title: 'Migrasi & Pindah dari React/Vue',
    chapters: [
      'Svelte 4 → 5 dan Cheat Sheet Perpindahan',
    ],
  },
  {
    title: 'Project: Task Board Full Stack',
    chapters: [
      'Project: Task Board (Kanban) dengan SvelteKit',
    ],
  },
]

const sectionEmojis = ['🟢', '🔵', '🟣', '🟠', '🔴', '🟡', '⚫', '🔁', '🏆']
const chapterEmojis = [
  '📘', '⚖️', '🚀', '🧩', '✨', '🔀', '🧱', '📝', '🎨', '🎬',
  '♻️', '🌐', '🧵', '🟦', '🗺️', '📥', '📤', '🔌', '🚢', '🔐',
  '🗄️', '🧪', '⚡', '🔁', '🏆',
]

let chapterNumber = 0
const sidebar = [
  ...sections.map((section, index) => ({
    text: `${sectionEmojis[index]} Bagian ${index + 1} — ${section.title}`,
    collapsed: index !== 0,
    items: [
      { text: '🗺️ Peta Bagian', link: `/bagian-${index + 1}/index` },
      ...section.chapters.map((chapter) => {
        chapterNumber += 1
        return {
          text: `${chapterEmojis[chapterNumber - 1]} Bab ${chapterNumber} — ${chapter}`,
          link: `/bagian-${index + 1}/bab-${chapterNumber}`,
        }
      }),
    ],
  })),
  {
    text: '🎬 Penutup',
    collapsed: true,
    items: [
      { text: '🔖 Referensi', link: '/referensi' },
      { text: '🎬 Penutup', link: '/penutup' },
    ],
  },
]

export default defineConfig({
  lang: 'id-ID',
  title: 'Ebook Svelte & SvelteKit',
  description: 'Dari Nol Sampai Aplikasi Full Stack — Svelte 5 (Runes), SvelteKit 2, TypeScript, Database, Testing & Project Task Board. Bahasa Indonesia',
  cleanUrls: true,
  lastUpdated: true,

  markdown: {
    theme: {
      light: 'catppuccin-latte',
      dark: 'dracula',
    },
  },

  head: [
    ['meta', { name: 'theme-color', content: '#ff3e00' }],
    ['meta', { name: 'author', content: 'Tim Dokumentasi' }],
    ['meta', { name: 'keywords', content: 'Svelte, SvelteKit, Svelte 5, Runes, JavaScript, TypeScript, Vite, Drizzle, Prisma, Tutorial, Indonesia' }],
    ['meta', { property: 'og:title', content: 'Ebook Svelte & SvelteKit — Dari Nol Sampai Aplikasi Full Stack' }],
    ['meta', { property: 'og:description', content: 'Panduan Svelte 5 dan SvelteKit 2 dalam Bahasa Indonesia: Runes, komponen, routing, load, form actions, autentikasi, database, testing, dan project Task Board.' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'id_ID' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'icon', href: '/images/svelte.svg', type: 'image/svg+xml' }],
  ],

  themeConfig: {
    logo: { src: '/images/svelte.svg', alt: 'Svelte' },
    siteTitle: 'Ebook Svelte',

    outline: {
      level: [2, 3],
      label: 'Di halaman ini',
    },

    docFooter: {
      prev: 'Sebelumnya',
      next: 'Selanjutnya',
    },

    lastUpdatedText: 'Diperbarui pada',
    returnToTopLabel: 'Kembali ke atas',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Ganti ke mode terang',
    darkModeSwitchTitle: 'Ganti ke mode gelap',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Cari',
            buttonAriaLabel: 'Cari',
          },
          modal: {
            noResultsText: 'Tidak ada hasil untuk',
            resetButtonTitle: 'Bersihkan pencarian',
            footer: {
              selectText: 'Pilih',
              navigateText: 'Navigasi',
              closeText: 'Tutup',
            },
          },
        },
      },
    },

    nav: [
      { text: '🏠 Beranda', link: '/' },
      { text: '🧡 Mulai Belajar', link: '/bagian-1/bab-1' },
      {
        text: '📚 Daftar Bagian',
        items: sections.map((section, index) => ({
          text: `${sectionEmojis[index]} Bagian ${index + 1} — ${section.title}`,
          link: `/bagian-${index + 1}/index`,
        })),
      },
      {
        text: '🔗 Tautan',
        items: [
          { text: 'Svelte Documentation', link: 'https://svelte.dev/docs/svelte/overview', target: '_blank', rel: 'noopener' },
          { text: 'SvelteKit Documentation', link: 'https://svelte.dev/docs/kit/introduction', target: '_blank', rel: 'noopener' },
          { text: 'Svelte Tutorial', link: 'https://svelte.dev/tutorial', target: '_blank', rel: 'noopener' },
          { text: 'Svelte REPL', link: 'https://svelte.dev/repl', target: '_blank', rel: 'noopener' },
        ],
      },
    ],

    sidebar,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/sveltejs/svelte' },
    ],

    footer: {
      message: 'Dokumentasi open-source untuk komunitas developer Indonesia',
      copyright: '© 2026 Ebook Svelte & SvelteKit — Dari Nol Sampai Aplikasi Full Stack',
    },
  },
})
