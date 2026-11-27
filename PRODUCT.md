# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP 3 with ScrollTrigger, Flip and SplitText through `@gsap/react`. Deployed on Vercel. Icons from `lucide-react` and `react-icons` (Simple Icons, Font Awesome 6). Fonts self-hosted through Fontsource.

## Users

Primary: admissions committees and supervisors reviewing applications to Master's programmes in cybersecurity, network engineering and cloud computing (2027 intake). They read many applications and want evidence fast: what the applicant has actually deployed, broken and built.

Secondary: engineering teams hiring interns or juniors for web, ML or security work.

## Product Purpose

The personal site of Abdelmoudjib Zerrougue, final-year AI & Data Science engineering student at ESTIN, Constantine, Algeria (graduating 2027). It shows real work across networks and security, machine learning and full-stack web, with links to every repo, and offers the CV as a download. Success: a reviewer finishes with a concrete picture of what he has done and opens a repo, the CV or an email.

## Positioning

A general software engineer, not an AI-first profile: he hardened a university network (pfSense, Suricata, Squid TLS interception), shipped a hospital portal that replaced paper reports, and trains models that are measured on held-out data. The breadth is the point; security and networks lead for the Master's audience.

## Operating Context

Reviewers open the site from an application PDF or email, on a laptop, mostly in daylight. They skim, then open GitHub repos to check. Everything on the page must survive that check.

## Capabilities and Constraints

- One page: intro, selected work (filterable by domain), experience and education, stack, off the clock, contact.
- All content lives in `src/data/` so it can be edited without touching components.
- Every fact must match the CVs and the project repos. No invented metrics, testimonials or projects.
- Private repos (ai-customer-support, clinic-management-app, blockchain-js) stay linked; the owner will make them public.
- Undecided: chess Elo (owner will add), Xbox 360 RGH/JTAG modding card (owner may add later).

## Brand Commitments

- Voice: first person, plain, lowercase or sentence-case headings. Banned: "passionate developer", "crafting digital experiences", "turning coffee into code", "digital playground", "let's build something amazing together", "pixels with purpose", "ninja/wizard".
- No all-caps eyebrows above headings; no accent-coloured single words in headlines.
- Animation-heavy with GSAP is wanted, but never sluggish; reduced motion respected.

## Evidence on Hand

- CVs: `../CV_Zerrougue_Abdelmoudjib_2027.pdf` (general), `../CV_Zerrougue_Abdelmoudjib_Security_Cloud.pdf` (security/cloud), served from `public/cv/`.
- Project figures: `public/films/xray-tn-cam.webp` (Grad-CAM), `public/films/shap-beeswarm.webp` (SHAP summary).
- Metrics verified November 2026 against each repo's report files (see `src/data/projects.ts`).
- No photographs of the owner, no testimonials. Do not fabricate either.

## Product Principles

1. Evidence over adjectives: every claim points at a repo, a number from a test set, or a deployed system.
2. Security and networks first for this audience, without hiding the web and ML work.
3. It should read like an engineer made it carefully, not like a template.
4. Editing content takes seconds: data files, not markup.

## Accessibility & Inclusion

WCAG 2.2 AA: contrast, keyboard access, visible focus, reduced motion (everything visible and static), a pause control on the marquee.
