// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://itqaan.sgi.ngo',

  // Astro 7 changed the default to 'jsx', which drops the space between inline
  // elements written on separate lines ("أكثر من 14,000مشاركة", "Donate…See the…").
  // Keep the HTML-aware compression the copy was written for.
  compressHTML: true,

  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en'],
    routing: {
      prefixDefaultLocale: false,
    }
  },

  vite: {
    plugins: [tailwindcss()]
  }
});
