# MEIGNANAGANESAN S — Portfolio

Personal portfolio for Meignanaganesan S, a full stack developer. Built with React, Vite, Tailwind CSS, Framer Motion, GSAP, and Lucide icons.

Live site: [meignanaganesan.vercel.app](https://meignanaganesan.vercel.app/)

## Tech stack

- React 19 + Vite
- Tailwind CSS
- Framer Motion
- GSAP
- Lucide icons

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Lint:

```bash
npm run lint
```

Production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Content

- Profile, skills, experience, projects, and education live in `src/data.js`.
- Section copy is in the components under `src/components/`.
- The downloadable resume is `public/Meignanaganesan_S_Resume.pdf`.
- Theme tokens are in `tailwind.config.js` and `src/index.css`.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel and keep the defaults:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
3. `vercel.json` is already included for the SPA fallback. Static files, including the resume PDF, are served before that rewrite.
