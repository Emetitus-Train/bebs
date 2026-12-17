# Bebs Barbing Salon website

React + Vite + Tailwind (TypeScript). Single page, no backend. Bookings and reviews open in WhatsApp.

## Run locally
 ol icon   npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs to dist/

## Edit your content
- `src/config.ts`: name, motto, phone, address, hours, prices, reviews, Google review link, map coordinates.
- Logo: add `src/assets/logo.png` (or .svg/.webp). It replaces the placeholder automatically. Replace `public/favicon.svg` for the browser-tab icon.
- Hero photo: put one image in `src/assets/hero/`.
- Gallery: put photos in `src/assets/gallery/` (shown in filename order).
- Prices in config are typical Lagos estimates. Replace them with yours.

## Deploy
- **Vercel**: import the project (or `vercel` CLI). Settings are in `vercel.json`.
- **Netlify**: import the project or drag-drop `dist/` after `npm run build`. Settings are in `netlify.toml`.
- **Lovable**: push this folder to a GitHub repo, then import the repo in Lovable.
- **Custom host / cPanel**: run `npm run build` and upload the contents of `dist/` to `public_html` (works in a sub-folder too).
