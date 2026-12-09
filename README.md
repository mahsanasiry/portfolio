# Mahsa Nasiri — Portfolio

Personal portfolio of Mahsa Nasiri, Junior Front-End Developer. A static site with project pages, team experience and a contact form.

## Technologies

Next.js (App Router), React, TypeScript, Tailwind CSS, Vitest, ESLint, GitHub Actions, GitHub Pages.

## Features

- Home page, a freelance services section and a page for each project
- Light and dark themes, following the system setting by default
- Mobile navigation and keyboard-friendly controls
- Résumé download and copy-email button
- Contact form with Zod validation, sending through Web3Forms
- Page metadata, sitemap and robots file

## Installation

Requires Node.js 20.9 or newer.

```powershell
npm install
npm run screenshots
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm run test` | Content and form tests |
| `npm run build` | Static export into `out/` |
| `npm run check` | All of the above checks and the build |
| `npm run screenshots` | Copy project screenshots from their repositories |

## Project structure

```text
src/app          routes, metadata, global styles
src/components   shared interface components
src/content      all profile and project text
src/lib          small helpers
public           résumé, images
tests            content tests
```

To change any text, edit the files in `src/content`.

## Contact form

Get a free access key at https://web3forms.com and paste it into `web3formsKey` in `src/content/profile.ts`. Without a key the form opens the visitor's email app.

## Deployment

A push to `main` runs the checks and publishes to GitHub Pages. In the repository, set **Settings → Pages → Source** to **GitHub Actions** once.
