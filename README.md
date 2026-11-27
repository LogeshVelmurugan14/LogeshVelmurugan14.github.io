# Logesh Velmurugan — Portfolio

Next.js 15 · TypeScript · Tailwind CSS · GSAP (ScrollTrigger + SplitText) · Lenis smooth scroll.
Layout follows `design/portfolio-design.png`.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things are
| What | File |
|---|---|
| Text, stats, education, tools, services, journey | `data/site.ts` |
| Projects (cards + details) | `data/projects.ts` |
| Character art, object art, videos | `public/media/` (replace a file with the same name to update it) |
| Sections | `components/Hero.tsx`, `About.tsx`, `Education.tsx`, `Skills.tsx`, `Projects.tsx`, `Build.tsx`, `Journey.tsx`, `Footer.tsx` |
| Animations | `components/Anim.tsx` — add `data-anim="heading|fade|card|image|left|right|line|pop|draw|count"` to any element |

## Hero video
`hero-intro.mp4` (walk in, sit) plays once, then `hero-loop.mp4` (seated) loops. If a browser can't play video, or reduced motion is on, the still `hero-character.webp` shows instead.

## Contact form
Opens from "Let's Connect" / "Contact Me". Sends through `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree / Web3Forms) if set, or Netlify Forms when deployed on Netlify (`public/__forms.html`). Otherwise it says nothing was sent and offers email.
