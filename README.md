# Abdelmoudjib Zerrougue — Portfolio

Personal engineering portfolio focused on security, cloud, Linux infrastructure, and reliable production systems — styled as an Arch Linux / Hyprland + Omarchy desktop workspace.

**Live:** [portfolio-moudjib16.vercel.app](https://portfolio-moudjib16.vercel.app/)

## Features

- **Hyprland / Omarchy desktop layout** — 8 horizontal workspaces on desktop (`Home`, `Profile & Terminal`, `Infrastructure & Experience`, `Systems & Security`, `Side Domains & Labs`, `Toolchain`, `Education`, `Contact`) with dwindle-style window spawn animations, a boot lock splash, frosted-glass panes, and a bottom dock; falls back to a standard vertical flow on mobile and tablet.
- **4 Omarchy theme presets** — `Tokyo Night` (default), `Matte Black`, `Vantablack`, and `Everforest`, each paired with a pre-mounted wallpaper and a WAAPI diagonal-wipe transition.
- **Command palette & interactive shell** — Global command palette for workspace navigation, project track filtering (`Security`, `Cloud & Network`, `Systems & Go`), theme switching, language toggling, and quick actions (`whoami`, `lock`, `copy:email`), alongside an interactive `zsh` terminal pane.
- **Bilingual UI (EN / FR)** — Instant English / French switcher persisted in `localStorage`.
- **Project case studies** — Track-filterable systems and security projects (including `raft-kv-k8s`, `gcp-posture-scanner`, `netflow-ids-xai`, and `BitTorrent-client-Go`) with custom illustrations, verification details, and architecture modals.

## Stack

- **Next.js 16** (App Router) with **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **GSAP** (`gsap`, `@gsap/react`) + Web Animations API for workspace and theme transitions
- Self-hosted **JetBrains Mono** (`@fontsource-variable/jetbrains-mono`); icons from `lucide-react`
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
| `labs.ts` | Side domains, security labs, mobile/SaaS case studies, and additional GitHub links |
| `skills.ts` | Categorized skills matrix mapped to production and lab usage |
| `education.ts` | ESTIN degree, coursework, final-year project, certifications, and languages |
| `types.ts` | Shared TypeScript interfaces for portfolio data |

Desktop behavior and presets live under `src/lib/` (`themes.ts`, `i18n.ts`, `boot.ts`, `gsap.ts`, `scroll.ts`).

## Deploy

Connected to Vercel on `main`. Framework preset: Next.js, root directory `./`, no environment variables required.
