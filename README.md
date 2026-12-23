# Kajuu Birthday Website 💗

A responsive, romantic birthday experience built with React, Vite, Framer Motion, Lucide icons, and canvas-confetti.

## Run locally

1. Install Node.js (Node 18+ recommended).
2. Open this folder in VS Code.
3. In the terminal, run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite (usually http://localhost:5173).

To create a production build:

```bash
npm run build
npm run preview
```

## Personalize it before sharing

Open `src/data.js`:

- `birthdayName`: change the display name.
- `birthdayDate`: set the birthday date/time in `YYYY-MM-DDTHH:mm:ss` format. The countdown uses this value.
- `letter`: rewrite the private birthday letter.
- `memories`: replace the sample image URLs, titles, and captions with your own photos and memories.

For your own photos, place image files in `public/` (for example `public/photo1.jpg`) and use `/photo1.jpg` as the `image` value in `src/data.js`.

## Background music

Use **Add song** in the top navigation and choose an audio file from your device. The song plays locally in the browser; it is not uploaded to a server. Browsers require a user action before audio can play.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy and share the generated URL.

## Notes

- The sample gallery photos are remote Unsplash images. Replace them with personal photos for the final version.
- The cake is a CSS 3D-style illustration with interactive candle animation.
- The fireworks and confetti run in the browser.
- No backend or database is required.
