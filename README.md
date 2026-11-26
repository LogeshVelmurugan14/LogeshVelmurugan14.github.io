# Logesh Velmurugan — Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · GSAP · Lenis. Editorial dark design with one amber accent.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
npm run lint                 # type-check
```

## Layout rules
- Container (`.wrap` in `app/globals.css`): **80%** width on desktop (≥1024px), **85%** on tablet (768–1023px), **90%** on mobile.
- Colour tokens live in `tailwind.config.ts` and `:root` in `globals.css` (`bg`, `surface`, `paper`, `muted`, `accent`).

## Content
| What | File |
|---|---|
| Name, role, links, facts, services, nav | `data/site.ts` |
| Featured projects, recent work table, research project, client logos | `data/projects.ts` |
| Work history & education | `data/experience.ts` |
| Skill groups | `data/skills.ts` |

Sources: the résumé (`public/resume`) and the 2025–26 Weone Digital annual performance report. Screenshots in `public/projects` were captured from the live sites.

**Add a featured project:** add an object to `projects` in `data/projects.ts` (pick a `layout`: `wide`, `split`, `split-reverse` or `stacked`) and add `<slug>-full.jpg` (1440px wide full-page capture, ~2600px tall) and `<slug>-mobile.jpg` (390×844) to `public/projects/`. Hovering a preview scrolls through the full-page screenshot.

## Contact form
Submission order:
1. `NEXT_PUBLIC_FORM_ENDPOINT` set (Formspree, or Web3Forms + `NEXT_PUBLIC_FORM_ACCESS_KEY`) → JSON POST there.
2. Deployed on **Netlify** → Netlify Forms (form definition in `public/__forms.html`). Enable form notifications in Netlify → Forms to receive emails.
3. Neither (e.g. local dev) → the form validates, says honestly that nothing was sent, and offers a pre-filled email link.

## Deploy (Netlify)
Import the repo; build command `npm run build` (in `netlify.toml`). Set `NEXT_PUBLIC_SITE_URL` to the final URL for SEO/OG tags. Replace `public/og.png` (1200×630) with a real preview image.
