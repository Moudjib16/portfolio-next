# Abdelmoudjib Zerrougue: portfolio (Next.js)

Personal portfolio built with Next.js 16, React 19 and TypeScript, deployed on Vercel.
A mirror of the same site, built with Astro, is deployed on GitHub Pages so one copy stays up if the other host is down.

## Design

Constantine is the city of bridges, and the site uses that as its idea. My work covers three areas: web applications, machine learning, and networks and security. Each is a span of the same bridge.

Motion uses GSAP 3 (ScrollTrigger, SplitText, DrawSVG):

- **Hero:** a suspension bridge draws itself, the name assembles letter by letter, and a line rotates through what I build.
- **Areas:** full-screen panels that pin and stack as you scroll, each drawing its own span.
- **Work:** nine projects in a pinned horizontal gallery, with counters for the key numbers.
- **The rest:** a timeline that draws as you read, a skills marquee that speeds up with your scroll, and a rippling email link.

All animation code lives in [`src/lib/motion.ts`](src/lib/motion.ts) and has no framework dependency.
Nothing animates when the visitor prefers reduced motion, and the page reads fully without JavaScript.

The typeface is Bricolage Grotesque, self-hosted through Fontsource. Condensed widths are used for display.

## Content

Every word and number on the page lives in [`src/content/portfolio.ts`](src/content/portfolio.ts). Metrics were checked against each project's own report files.

The Grad-CAM image is from the chest X-ray project. Its X-ray comes from the dataset by Kermany et al. (CC BY 4.0).

The Astro mirror uses byte-identical copies of these files:

- `src/content/portfolio.ts`
- `src/lib/motion.ts`
- `src/lib/bridge.ts`
- `src/styles/site.css`
- `public/films/`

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
