import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';

/* SwiftPOS GUEST — alag platform site (Phase 4).
 * Ye repo jaanboojh kar PATLA hai: asal guest code (menu page, order,
 * bill, games) SwiftPOS Pro repo ke band guest hisso se CI ke samay
 * `vendor/swiftpos-pro` me checkout hokar aata hai — EK hi source of
 * truth, do jagah copy nahi. Is site ke bundle me POS ke pages,
 * AppShell, routes ya DB schema aate hi nahi (build ke baad CI me
 * grep-parakh hoti hai).
 * Pehchan sirf link se: /<slug>[/table-6]?cfg=… — 404.html path wale
 * link ko query roop me badalta hai, main.tsx use samajhta hai. */
const buildId = (() => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
})();

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'vendor/swiftpos-pro/src'),
    },
  },
  server: { host: '0.0.0.0', port: 5174, allowedHosts: true, cors: true, fs: { allow: [path.resolve(__dirname, '..')] } },
  define: {
    __APP_VERSION__: JSON.stringify('guest-1.0.0'),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    __BUILD_ID__: JSON.stringify(buildId),
    __COMMIT__: JSON.stringify('guest'),
  },
  build: {
    chunkSizeWarningLimit: 1200,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          data: ['dexie', 'dexie-react-hooks', 'zustand'],
          media: ['qrcode'],
        },
      },
    },
  },
});
