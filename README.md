# Rudraa Khadela — Portfolio

A modern, animated portfolio for **Rudraa Khadela — ML • AI • Developer**, rebuilt from the original static site with Next.js (App Router), TypeScript, Tailwind CSS and React Bits.

The original HTML/CSS/JS version is preserved in [`legacy/`](./legacy) for reference and is not part of the build.

The current design is intentionally monochrome: black background, white text, grayscale surfaces and grayscale imagery, with a simple portrait (no 3D, orbit or floating-badge animations).

## Tech stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **React Bits** (TypeScript + Tailwind variants, installed as source via the shadcn registry)
- **next-themes** (dark / light)
- **next/font** (Space Grotesk + Inter)
- **next/image**
- **react-hook-form + zod** and **sonner** for the contact form
- **Resend** (optional) for email delivery
- **motion** only where React Bits does not already provide the interaction

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. If port 3000 is busy, Next.js will pick the next free port and print it.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run assets` | Regenerate `og.png` and app icons (requires `sharp`, included) |

## Editing content

All copy and content live in `data/` — no JSX changes needed for normal updates.

| File | Contents |
| --- | --- |
| `data/site.ts` | Name, brand, metadata, nav, hero roles/intro/chips, stats, about copy, hobbies, section headings |
| `data/projects.ts` | Project cards, categories/filters, tech tags, GitHub links, images |
| `data/skills.ts` | Skill groups, proficiency percentages, marquee technologies |
| `data/socials.ts` | GitHub, LinkedIn and email links |
| `data/blog.ts` | Blog cards, full post bodies, slugs and excerpts |
| `data/resume.ts` | Education, internship, certifications, resume summary and PDF path |

### Images

- Profile photo: `public/profile.png`
- Project images: `public/images/project1…8.*`
- Certificates: `public/images/*certificate*`
- Open Graph image: `public/og.png`
- App icons: `public/icon.png`, `public/apple-icon.png` (also mirrored in `app/`)

Use `next/image` when adding new images so they are optimized automatically.

### Resume PDF

The current `public/resume.pdf` is a **generated placeholder**. Replace it with the real PDF — every download/view button updates automatically.

To regenerate the placeholder (optional, requires Python and `reportlab`):

```bash
python scripts/generate-resume.py
```

### Resume timeline placeholders

`data/resume.ts` contains clearly marked placeholder entries for education and the internship because those details were never in the old site. Update:

```ts
{
  id: "degree",
  period: "2022 — 2026",
  title: "B.Tech in Computer Engineering",
  organisation: "Your University",
  location: "Surat, Gujarat, India",
  description: "…",
  tags: ["AI/ML"],
}
```

Remove `placeholder: true` once real details are added to hide the “Add details” badge.

### Contact form

The form validates on the client and server with `zod`, then posts to `app/api/contact/route.ts`.

- **With Resend:** set `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`). Messages send from the route handler.
- **Without a key:** the API returns a prefilled `mailto:` fallback and the UI opens the visitor’s email app. The form still validates fully.

Copy `.env.example` to `.env.local`:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=rrudrakhadela@gmail.com
CONTACT_FROM_EMAIL=Rudraa Portfolio <onboarding@resend.dev>
```

`NEXT_PUBLIC_SITE_URL` drives canonical URLs, Open Graph URLs, `sitemap.xml` and `robots.txt`.

## Project structure

```
app/
  layout.tsx              Root layout, fonts, metadata, JSON-LD
  page.tsx                Home (Hero → About → Projects → Skills → Resume → Blog → Contact)
  globals.css             Brand tokens, utilities, light/dark themes
  blog/page.tsx           Blog index
  blog/[slug]/page.tsx    Static blog post routes
  api/contact/route.ts    Contact endpoint (Resend + mailto fallback)
  sitemap.ts, robots.ts   SEO routes
  not-found.tsx           Custom 404
components/
  Navbar.tsx, Hero.tsx, About.tsx, Projects.tsx, Skills.tsx,
  Resume.tsx, Blog.tsx, Contact.tsx, Footer.tsx, SocialSidebar.tsx
  ThemeToggle.tsx, SectionHeading.tsx, BlogCard.tsx, SkillBar.tsx
  Background.tsx, ClickSparkProvider.tsx, ThemeProvider.tsx
  ui/                     React Bits source components
data/                     Editable content
hooks/                    useActiveSection (scroll spy)
lib/contact-schema.ts     Shared zod schema
public/                   Images, resume, OG image, icons
legacy/                   Original static site (reference only)
```

## React Bits components used

Registered once in `components.json`:

```json
"registries": {
  "@react-bits": "https://reactbits.dev/r/{name}.json"
}
```

| Where | Component | Install command |
| --- | --- | --- |
| Hero roles | **TextType** | `npx shadcn@latest add @react-bits/TextType-TS-TW` |
| Hero intro | **BlurText** | `npx shadcn@latest add @react-bits/BlurText-TS-TW` |
| Chips + desktop CTA | **StarBorder** | `npx shadcn@latest add @react-bits/StarBorder-TS-TW` |
| Social sidebar | **Magnet** | `npx shadcn@latest add @react-bits/Magnet-TS-TW` |
| Desktop navbar | **PillNav** | `npx shadcn@latest add @react-bits/PillNav-TS-TW` |
| Mobile menu | **StaggeredMenu** | `npx shadcn@latest add @react-bits/StaggeredMenu-TS-TW` |
| About pull quote | **ScrollReveal** | `npx shadcn@latest add @react-bits/ScrollReveal-TS-TW` |
| About stats | **CountUp** | `npx shadcn@latest add @react-bits/CountUp-TS-TW` |
| Project cards | **SpotlightCard** | `npx shadcn@latest add @react-bits/SpotlightCard-TS-TW` |
| Skills marquee | **LogoLoop** | `npx shadcn@latest add @react-bits/LogoLoop-TS-TW` |
| Desktop click effect | **ClickSpark** | `npx shadcn@latest add @react-bits/ClickSpark-TS-TW` |

The CLI writes components to `components/`; this project keeps them in `components/ui/` and imports them from there. Dependencies pulled by the components: `gsap`, `motion`.

### Performance / accessibility notes

- ClickSpark and the animated StarBorder chips are **desktop-only**, disabled under `prefers-reduced-motion`.
- The hero portrait is a plain `next/image` — no tilt, orbit, glow or floating badges.
- The marquee pauses on hover; heavy canvas effects never run on mobile.
- All sections are semantic, keyboard accessible and have visible focus rings.
- The monochrome light theme is black-on-white; dark is the default brand theme.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repo.
3. Framework preset: **Next.js** (auto-detected). Build command `npm run build`.
4. Add environment variables:
   - `NEXT_PUBLIC_SITE_URL` = your production URL (for canonical/OG/sitemap)
   - `RESEND_API_KEY` (optional, for the contact form)
   - `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` (optional)
5. Deploy. No other configuration is required.

For a custom domain, add it in Vercel and update `NEXT_PUBLIC_SITE_URL` to match.

## Content decisions

- The old “Creating Building intelligent AI solutions” line is now grammatical: _Building intelligent AI solutions, engineering innovative digital experiences, and turning complex problems into impactful technology._
- Instagram is intentionally hidden because the old site linked to `#`. Add it back in `data/socials.ts` when a real profile URL exists.
- The old non-functional light-mode toggle is now a real `next-themes` toggle.
- The placeholder certificate assets that were unused on the old site now appear in the Resume section.
