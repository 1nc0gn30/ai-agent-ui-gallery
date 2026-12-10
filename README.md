# AI Agent UI Gallery

React and TypeScript gallery showcasing AI chatbot UI layouts, themes, and interactive previews.

## What It Does

- Catalogs chatbot UI variants and theme configurations from `src/data/chatbotVariants.ts` and `src/config/chatbotThemes.ts`.
- Provides live interactive previews (`ChatbotPreview.tsx`), syntax-highlighted code inspection (`CodeViewer.tsx`), and variant configuration viewers (`VariantConfigViewer.tsx`).
- Supports AI-backed chat preview behavior through `src/hooks/useAI.ts` using `@google/genai` and `openai`.
- Ships documentation, API reference, community, contact, privacy, and terms views in `src/pages/`.
- Configures Netlify production builds (`dist/`), prerendering, asset compression, and SPA fallback routing (`/* -> /index.html`, `200`) in `netlify.toml`.

## Tech Stack & Structure

- **Core:** React 19, TypeScript 5.8, Vite 6, React Router DOM 7
- **Styling & UI:** Tailwind CSS 4 (`@tailwindcss/vite`), `motion`, `lucide-react`, `react-syntax-highlighter`, `clsx`, `tailwind-merge`
- **AI & Backend Packages:** `@google/genai`, `openai`, `express`, `dotenv`

| Path | Purpose |
| --- | --- |
| `index.html` | Root HTML document |
| `netlify.toml` | Netlify build, prerender, asset optimization, and SPA redirect rules |
| `public/` | `_redirects`, `robots.txt`, `sitemap.xml`, logos, and OG images |
| `src/config/chatbotThemes.ts` | Chatbot theme presets |
| `src/data/chatbotVariants.ts` | Gallery variant definitions |
| `src/hooks/useAI.ts` | Client hook for AI preview responses |
| `src/components/` | `ChatbotPreview.tsx`, `CodeViewer.tsx`, `VariantConfigViewer.tsx`, `WaitlistModal.tsx`, `Tooltip.tsx` |
| `src/pages/` | `UIKitPage.tsx`, `DocumentationPage.tsx`, `APIReferencePage.tsx`, `CommunityPage.tsx`, `ContactPage.tsx`, `PrivacyPage.tsx`, `TermsPage.tsx` |

## Quickstart

```bash
git clone https://github.com/1nc0gn30/ai-agent-ui-gallery.git
cd ai-agent-ui-gallery
npm install
cp .env.example .env.local
```

Set `GEMINI_API_KEY` in `.env.local` for Gemini-backed preview behavior, then start the dev server:

```bash
npm run dev
```

Available scripts from `package.json`:

- `npm run dev` — Start the Vite dev server on `0.0.0.0:3000`.
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`).
- `npm run build` — Build the production bundle to `dist/`.
- `npm run preview` — Preview the production build locally.
- `npm run clean` — Remove `dist/`.

---

Engineered by Neal Frazier Tech ([@1nc0gn30](https://github.com/1nc0gn30)) • [NullAI Platform](https://nullai.tech)
