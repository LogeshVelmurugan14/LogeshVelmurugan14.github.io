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

## Put it online (Netlify, free)
1. Push this folder to a GitHub repository.
2. On netlify.com: **Add new site → Import from GitHub** → pick the repo. Build settings come from `netlify.toml`.
3. In **Site settings → Environment variables** add `NEXT_PUBLIC_SITE_URL` = your live address (e.g. `https://logesh.netlify.app`), then redeploy. This makes the share preview (`/og.png`), sitemap and Google data point at the real site.
4. Contact form: works automatically on Netlify (Netlify Forms; messages appear under **Forms** and can be emailed to you). Or set `NEXT_PUBLIC_FORM_ENDPOINT=https://api.web3forms.com/submit` and `NEXT_PUBLIC_FORM_ACCESS_KEY` (free key from web3forms.com) to deliver straight to your inbox anywhere.

## Put it online with GitHub Pages (free)
1. Create a **public** repository named `<your-username>.github.io` (this name serves the site at `https://<your-username>.github.io` with no sub-path).
2. Push this project to its `main` branch.
3. Repo **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.
4. Optional: in **Settings → Secrets and variables → Actions → Variables** add `FORM_ENDPOINT` (`https://api.web3forms.com/submit`) and `FORM_ACCESS_KEY` so the contact form sends to your inbox. Without them it offers to email you instead.
