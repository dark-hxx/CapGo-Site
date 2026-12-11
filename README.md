# CapGo Official Website

Official product website for [CapGo](https://github.com/dark-hxx/CapGo) built with **Astro + React Islands + TypeScript + Tailwind CSS v4 + lucide-react**. Release versions, installer sizes, and download links automatically sync with the latest [GitHub Release](https://github.com/dark-hxx/CapGo/releases) via build-time fetching and silent client-side refresh.

## Features

- Static bilingual routes (`/` for Simplified Chinese, `/en/` for English) with strong-typed i18n dictionary
- Light & Dark themes aligned with CapGo's native UI palette
- Interactive live product demos built as pure React components (no heavy video embeds):
  - Split Hero with an interactive multi-mode Studio window (`Annotate`, `Top Pin Shelf`, `Privacy & CLI`)
  - Auto-cycling & interactive 9-tool Annotation Playground
  - Top Pin Shelf slide-out & PNG drag-out demo
  - Local PP-OCRv6 & Auto Privacy Redact live toggle + Markdown table
  - In-Place Image Translation (`Original | Translated`) preserving tilted & vertical text
  - Interactive Scrolling Long Capture & Live `REC` Screen Recording / Screen Ruler
  - AI Agent & `CapGo.com` headless CLI interactive lab

## Development

```powershell
npm install
npm run dev
```

## Production Build

```powershell
npm run build
npm run preview
```

Outputs a purely static bundle to `dist/` ready for GitHub Pages, Cloudflare Pages, or Vercel.
