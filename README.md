# Sayan Banerjee · Portfolio

A single-page, resume-driven portfolio built with Next.js 15, TypeScript and Tailwind CSS 4.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing

- All copy lives in `src/content/profile.ts`.
- The downloadable resume is `public/Sayan_Banerjee_Resume.pdf`. Edit `scripts/resume/resume.html`, then run `./scripts/resume/build.sh` (needs Google Chrome).
- The page layout is `src/app/page.tsx`; effects and animations are in `src/app/globals.css`.

## Adding a certification or badge

1. Save the badge image to `public/badges/` (for example `finops-ai-value-l1.webp`).
2. Add an entry to `certifications` in `src/content/profile.ts` with `name`, `issuer`, `date`, `url` and `badge: { src: "/badges/finops-ai-value-l1.webp", alt: "<text on the badge>" }`. `date` and `url` are optional.
