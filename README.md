# Abdelmoudjib Zerrougue: portfolio (Next.js)

Personal portfolio built with Next.js 16, React 19 and TypeScript, deployed on Vercel.
A mirror of the same site, built with Astro, is deployed on GitHub Pages so one copy stays up if the other host is down.

## Design

The page is a radiology lightbox. Work is clipped onto the backlit panel as films (dark) or printouts (paper).
The hero is a viewer for my chest X-ray classifier:

- The confusion matrix is the real held-out test result (618 images).
- Each matrix cell is a button that loads a real test image from that cell.
- A wipe compares the original film with the model's Grad-CAM attention map.

Type is Bricolage Grotesque (condensed widths for display) and Atkinson Hyperlegible for body text, both self-hosted through Fontsource.
The light and dark themes follow the system setting.

## Content

Every word and number on the page lives in [`src/content/portfolio.ts`](src/content/portfolio.ts).
Metrics were checked against each project's own report files.
The X-ray images are cropped from the chest X-ray project's Grad-CAM figure. They come from the dataset by Kermany et al. (CC BY 4.0).

The Astro mirror uses byte-identical copies of `src/content/portfolio.ts`, `src/styles/site.css` and `public/films/`.
Change them here first, then copy them across.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Keep the detected settings (framework: Next.js, root directory: `./`) and choose **Deploy**.

Every push to `main` redeploys automatically.
