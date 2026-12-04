import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import QrOrder from '@/pages/QrOrder';
import '@/index.css';

/* ── SwiftPOS GUEST — alag platform site ki entry ──────────────────
 * Is bundle me SIRF guest page (menu + order + bill + games) hai —
 * POS ka koi page, shell, route ya data is pate par bheja hi nahi
 * jata. Link ghuma-phira kar bhi yahan POS milega hi nahi.
 *
 * Link ke roop:
 *   /<slug>            → 404.html use ?s=<slug> bana deta hai
 *   /<slug>/table-6    → ?s=<slug>&t=Table 6
 *   ?s=..&t=..&cfg=..  → seedha bhi chalega
 *   ?s=..&m=..         → bina-DB wala sirf-dekhne ka menu link
 * QrOrder HashRouter ke search params padhta hai — isliye query ko
 * hash roop me badal dete hain, component ko chhedna nahi padta.
 * Menu ki tasveerein (menu-art) POS site ke pate se aati hain —
 * wo public sajawati files hain, koi data nahi. */
const ART_BASE = 'https://jackbhai.github.io/swiftpos-pro/';
try {
  const cur = new URL(window.location.href);
  cur.searchParams.set('__artbase', ART_BASE);
  history.replaceState(null, '', cur.toString());
} catch { /* ignore */ }
if (location.search && !location.hash) {
  history.replaceState(null, '', `${location.pathname}#/order${location.search}`);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <QrOrder />
    </HashRouter>
  </React.StrictMode>,
);
