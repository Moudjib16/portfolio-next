# Abdelmoudjib Zerrougue: portfolio

My personal site: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and GSAP 3, deployed on Vercel.

## Design

The page reads like a component datasheet: a title block with my name, a ruled table of characteristics, the work as a filterable list, internships as a revision history. Drafting-film grey ground, blue-black ink, 1px rules, and one accent, label-maker yellow, used only as a fill behind text.

Type: Archivo at its widest for headings, Albert Sans for body text, JetBrains Mono for dates, tags and numbers. All three are self-hosted through Fontsource.

Motion (GSAP with ScrollTrigger, Flip and SplitText, all through `useGSAP` so it cleans up on unmount):

- **Load:** the name rises letter by letter, the table's rules draw across, the links settle in.
- **Work:** rows rise in once; the filter re-flows them with Flip; a row opens in place and its key number counts up. In the firewall row, packets cross the network diagram once, and again on hover.
- **Experience:** each entry's rule draws as it enters.
- **Stack:** two keycap marquees that speed up with scroll and stop on hover, focus or the pause button.
- **Off the clock:** cards open from the top edge; the tiling window manager re-tiles with Flip.
- Magnetic primary links and a border highlight that follows the pointer.

With `prefers-reduced-motion: reduce`, nothing moves and everything is visible.

## Editing content

Everything on the page comes from `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.ts` | name, intro, links, the characteristics table, languages |
| `projects.ts` | selected work (order = display order), plus "also on GitHub" |
| `experience.ts` | internships, certificates, the CTF, education, the network diagram |
| `stack.ts` | the tools in the marquee; `icon` is a key in `src/lib/icons.tsx` |
| `offTheClock.ts` | the personal cards; fill in `chess elo` to show it |

Project figures live in `public/films/`. The X-ray image is from Kermany et al., Chest X-Ray Images (Pneumonia), CC BY 4.0.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Deploy

The repository is connected to Vercel; every push to `main` redeploys. Framework preset: Next.js, root directory `./`, no environment variables.
