# Jafi Painters Group

Next.js website for Jafi Painters Group PTY LTD, covering residential and commercial painting services.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run lint
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin when using a custom domain. The default is `https://jafi-painters-group-pty-ltd.vercel.app`.

## Main pages

- `/` - Home
- `/services` - Painting services
- `/projects` - Illustrative portfolio and before/after comparisons
- `/about` - Company and work process
- `/faqs` - Frequently asked questions
- `/contact` - Quote request

Crawler and sharing endpoints include `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, and `/llms.txt`.

## Image organization

Website images are served from `public/images` and grouped by purpose:

- `hero/` - Homepage hero
- `company/` - Company and craft imagery
- `services/` - Service cards
- `projects/project-XX/` - Each portfolio project's `before.jpg` and `after.jpg` pair

The project gallery content is sourced from `src/data/projectPortfolio.json`; each project's before/after photos live in its matching `public/images/projects/project-XX/` folder. These are illustrative samples with AI-generated images, not verified client jobs.

AI Studio design references are kept under `src/assets/references/aistudio`.
