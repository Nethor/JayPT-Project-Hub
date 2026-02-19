# Boardroom: Chat + Mission Control

Two-tab UI:
- **/chat** → embeds the current Boardroom Chat UI via iframe (with “open in new tab” fallback)
- **/control** → Mission Control (V1: To-do list + Approvals queue)

## Local dev

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Cloudflare

This project is configured for **static export** (`next.config.ts` sets `output: "export"`).

Build output:

```bash
npm run build
```

Static files will be in `out/`.

### Cloudflare Pages (recommended)
- Build command: `npm run build`
- Output directory: `out`

### Cloudflare Workers (static assets)
If you’re hosting via a Worker, configure it to serve the `out/` directory as static assets.

## Notes

- V1 persistence is **localStorage** (per-browser). We can upgrade to shared storage later (Cloudflare D1/KV) + Cloudflare Access auth.
