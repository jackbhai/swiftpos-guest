# SwiftPOS Guest — platform guest site

Customer-facing menu/ordering site for SwiftPOS Pro shops. **This is a
separate site from the POS app** (different repo, deployment and origin):
its bundle contains only the guest page — menu, ordering, live order
tracking, the full bill with GST breakup, waiter-call buttons and three
waiting-time mini games. There is no POS code here to find.

One common site serves every shop. A shop's QR link looks like:

```
https://jackbhai.github.io/swiftpos-guest/<shop-slug>/table-6?cfg=…
```

The slug is the shop's public code; the shop's identity (its own
database config — public keys only, never the shop token) rides in
`cfg`. A slug-only link needs a central registry (licence server) and
is a later step, not part of this site yet.

## How it builds

This repo is intentionally thin. The guest code itself lives in the
SwiftPOS Pro repo (`src/pages/QrOrder.tsx` and the guest libraries) —
one source of truth. The GitHub Actions workflow checks that repo out
into `vendor/swiftpos-pro`, builds with Vite, greps the bundle to
prove no POS screen/route slipped in, and deploys to GitHub Pages.

Local build:

```bash
mkdir -p vendor && ln -s ../../swiftpos-pro vendor/swiftpos-pro
npm install && npm run build
```

Path-style links (`/<slug>/table-6`) work on GitHub Pages through
`public/404.html`, which rewrites the path into query parameters the
app understands.

## Data rules

- Guests read only the published menu (`swiftpos_guest_menu`), insert
  orders (`swiftpos_guest_orders`) and waiter calls
  (`swiftpos_guest_calls`), and read back only their own order with
  its per-order token. The shop's data table is never touched.
- A guest order link works while the order runs and for two hours
  after the bill is made, then it closes.
