# Ledgerly – SaaS Landing + Dashboard (Tailwind CSS + Vite)

8 real pages: `index.html` (landing) + `overview.html`, `customers.html`, `orders.html`, `analytics.html`, `reports.html`, `settings.html`, `profile.html` (dashboard).

## Setup
```
npm create vite@latest ledgerly-final   # Vanilla + JavaScript
cd ledgerly-final
npm install
npm install tailwindcss @tailwindcss/vite
```
Copy these files over the template: all `.html` files, `vite.config.js`, `src/style.css`, `src/main.js`, `src/page.js`. Delete `src/counter.js`.

## Commands
- `npm run dev` – development server
- `npm run build` – production build (outputs `dist/`)
- `npm run preview` – preview the production build

## Structure
- Design tokens (colors, font) live in `@theme` in `src/style.css`.
- Small shared patterns (`.btn`, `.card`, `.field`, `.badge`) use `@apply`.
- The dashboard sidebar and top bar are built once in `src/page.js` and shared by all dashboard pages.
