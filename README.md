# Abdelmoudjib Zerrougue — Portfolio

Personal engineering portfolio focused on network security, Linux infrastructure, and reliable production systems.

**Live:** [portfolio-moudjib16.vercel.app](https://portfolio-moudjib16.vercel.app/)

## Stack

- **Next.js 16** (App Router, static build) with **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- Self-hosted **JetBrains Mono** via Fontsource; icons from `lucide-react`
- Deployed on **Vercel**

## Run it locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Moudjib16/portfolio-next.git
cd portfolio-next
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint
npm run build    # production build
npm start        # serve the production build
```

No environment variables are required.

## Editing content

All portfolio content lives in typed modules under `src/data/`:

| File | Contents |
| --- | --- |
| `profile.ts` | Identity card, hero headline, slash commands, about copy, and `zsh` lines |
| `experience.ts` | Perimeter/intranet highlight metrics and internship history |
| `projects.ts` | Featured projects, verification details, and architecture flows |
| `labs.ts` | Security labs, mobile/SaaS case studies, and additional GitHub links |
| `skills.ts` | Categorized skills matrix mapped to production and lab usage |
| `education.ts` | ESTIN degree, coursework, final-year project, certifications, and languages |

## Deploy

Connected to Vercel on `main`. Framework preset: Next.js, root directory `./`, no environment variables required.
