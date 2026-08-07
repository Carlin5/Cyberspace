# Cyberspace Technologies

The CST marketing site is a Vite + React 18 + TypeScript single-page app with code-split routing, a lightweight React Three Fiber hero scene and accessible responsive layouts.

## Local setup

```bash
npm install
npm run dev
```

Run `npm run lint` and `npm run build` before deploying.

## Deployment

Deploy the project to Vercel with the included `vercel.json` SPA rewrite. The optional `RESEND_API_KEY` environment variable enables email delivery from `api/contact.ts`; without it, valid enquiries are logged and still receive a successful response, making previews and first deployments safe.

Static brand assets live in `public/`. Update the canonical domain in `public/robots.txt`, `public/sitemap.xml`, and the page metadata if the deployment domain changes.
