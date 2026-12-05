# Tejas Rathi — Personal Portfolio Website

Dual-identity portfolio for **Tejas Rathi** (**Video Editor** & **Social Media Manager**), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis**.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm run start
```

## Replacing Portfolio Content & Media

All portfolio content lives in a single centralized file: **`src/data/portfolio.ts`**.

### 1. Brand Logos
Extracted transparent assets from your original brand files are located in `public/assets/logos/`:
- `wordmark-light-body.png` & `wordmark-light-dot.png` (used in `Wordmark` so the final dot transitions between `#D4FA52` and `#FF2E93`)
- `monogram-light.png` & `monogram-dark.png`
- `favicon-192.png` (also copied to `src/app/icon.png`)

### 2. Videos & Thumbnails (Video Editor Mode)
1. Place `.mp4` / `.webm` videos in `public/assets/videos/` (or use external YouTube/Vimeo/CDN URLs).
2. Place thumbnails in `public/assets/thumbnails/`.
3. Update `VIDEO_PROJECTS` in `src/data/portfolio.ts` (`thumbnailUrl`, `previewVideoUrl`, `videoUrl`, and optional `client`). Remove `isPlaceholder: true`.

### 3. Case Studies, Analytics & Creatives (Social Media Manager Mode)
1. Place Instagram analytics screenshots in `public/assets/analytics/` and creative assets in `public/assets/creatives/`.
2. Update `CASE_STUDIES` in `src/data/portfolio.ts` (starting with **Kaiio** — verify the metrics and set `imageUrl` on `analyticsScreenshots` and `creatives`, or append additional `CaseStudy` objects).

### 4. Portrait, Testimonials & Contact Info
- **Portrait:** Add your portrait to `public/assets/portrait/` and set `ABOUT_CONTENT.portraitUrl` in `src/data/portfolio.ts`.
- **Testimonials:** Add entries to `TESTIMONIALS` in `src/data/portfolio.ts`. The section stays hidden while `TESTIMONIALS` is empty.
- **Contact & Social Links:** Update `CONTACT_INFO` in `src/data/portfolio.ts` (`email`, `instagramUrl`, `linkedinUrl`, `bookingUrl`, and set `emailIsPlaceholder: false`).
