# Product Portfolio — Next.js

## Run locally (first time)
```
npm install
npm run dev
```
→ open http://localhost:3000 (the prototype lives at http://localhost:3000/prototype)

## Deploy (one-time, ~5 minutes)
1. Create a GitHub account → New repository → name it `portfolio` → upload the contents of this
   folder (drag & drop all files except `node_modules` and `.next`).
2. Sign in to https://vercel.com with GitHub → "Add New…" → Project → Import your repo → Deploy.
3. Vercel detects Next.js automatically and gives you a live URL. Every future change: upload the
   updated files to the repo → Vercel redeploys automatically.

## Structure
```
app/(site)                        — home + case-study pages (nav & footer wrap around them)
  app/(site)/page.jsx             — home
  app/(site)/projects/.../page.jsx — case study #1 (Revisit)
app/prototype                     — interactive prototype (own full-screen layout)
public/docs                       — research kit (interview script, problem brief)
app/globals.css                   — site-wide styles
app/prototype/prototype.css       — prototype styles (namespaced under .proto)
```

## Adding case study #2 (Week 7+)
1. Copy the folder `app/(site)/projects/spaced-revision-companion` to a new name, edit its `page.jsx`.
2. Add a card in `app/(site)/page.jsx` (copy a card block, edit text).
3. Upload to GitHub → Vercel redeploys.

## Note
The older `../portfolio/` folder is the plain-HTML backup version; it can be deleted once this
Next.js site is live.
