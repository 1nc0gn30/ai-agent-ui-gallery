# AI Agent UI Gallery

Production-ready gallery of chatbot UI patterns and interaction variants for React apps.

## What this project is
- A catalog of AI chat UI layouts, themes, and micro-interactions.
- Includes docs pages, API reference content, and interactive previews.
- Useful as a reference implementation for AI UX teams.

## Tech stack
- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4

## Local development
```bash
npm install
npm run dev
```

## Environment
Copy `.env.example` to `.env.local` and set:
- `GEMINI_API_KEY` for Gemini-backed preview behavior.

## Scripts
- `npm run dev` - start local dev server on port 3000
- `npm run build` - production build
- `npm run preview` - preview build output
- `npm run lint` - TypeScript check (`tsc --noEmit`)
- `npm run clean` - remove `dist/`

## Deployment
Deploy the built `dist/` output to your static hosting provider (Netlify, Vercel, Cloudflare Pages, etc.).
