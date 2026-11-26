# Logesh Velmurugan — 3D Interactive Developer Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Three.js · React Three Fiber · Drei · GSAP + ScrollTrigger · Lenis.

A fixed 3D scene sits behind the page. A character walks, sits and types, points at your skills, walks along your experience timeline and finally turns to face the visitor — all driven by scroll across six scenes: **Intro → About → Skills → Projects → Experience → Contact** (plus a small Playground).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production check
npm run lint         # type-check (tsc --noEmit)
```
Requires Node 20+.

## What is real and what is a placeholder

| Item | Status |
|---|---|
| Hero text, skills, About facts (1.5+ yrs, 35+ projects, B.Com, MCA), LinkedIn/GitHub | Real (from your brief) |
| Resume | Your PDF from the old site, copied to `public/resume/Logesh-Velmurugan-Resume.pdf` |
| **Projects (6 cards)** | **Placeholders.** Edit `data/projects.ts` |
| **Email** | **Placeholder** `your-email@example.com`. Set `NEXT_PUBLIC_CONTACT_EMAIL` or edit `data/site.ts` |
| **Character** | **Placeholder procedural figure** until you add `public/models/character.glb` |
| Experience dates/employers | Intentionally generic. Add real ones in `data/experience.ts` |
| Contact form | Real validation. Real submission **only once you set an endpoint** (below). Until then it shows an honest "not sent" message — never a fake success |

## Change content
- `data/site.ts` — name, email, links, resume path, form endpoint
- `data/skills.ts` — skill groups (no percentages on purpose)
- `data/experience.ts` — timeline milestones
- `data/projects.ts` — projects (title, summary, stack, role, `liveUrl`, `repoUrl`, `device: "desktop" | "phone" | "both"`). Set `placeholder: false` for real ones. Each entry drives its card and its detail modal.
- Headline/hero copy: `components/sections/Hero.tsx`. About copy: `components/sections/About.tsx`
- Colours: `tailwind.config.ts` (ink `#111111`, graphite `#1C1C1C`, gold `#D6A85F`, ivory `#F5F0E8`, stone `#A6A29C`, softgold `#E8C98D`)

## Make the contact form send real messages
1. Create a free form at Formspree (or Web3Forms).
2. Put the endpoint in `.env.local` (copy `.env.example`):
   ```
   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
   ```
   Web3Forms: endpoint `https://api.web3forms.com/submit` plus `NEXT_PUBLIC_FORM_ACCESS_KEY=...`.
3. Restart the dev server. Submit a test message and confirm it arrives in your inbox. "Thanks — your message was sent" appears only when the service returns success.

## Replace the character with your own GLB
The app loads `public/models/character.glb` automatically if it exists; otherwise it shows the procedural placeholder.

**Workflow (Mixamo + Blender):**
1. Get a rigged humanoid: make one in Ready Player Me / VRoid / Blender, or download a free one from Sketchfab (check the licence).
2. Upload it to **mixamo.com** (auto-rig if needed). Download these animations **"With Skin"** for the first and **"Without Skin"** for the rest, FBX, 30 fps: *Idle*, *Walking*, *Sitting / Typing* (e.g. "Sit To Type" or "Typing"), *Pointing*, *Waving*.
3. In **Blender**: import the skinned FBX, import the other FBXs, and in the Nonlinear Animation editor push each action down as a strip. **Rename the actions exactly:** `idle`, `walk`, `type`, `point`, `wave`. (Different names? edit `GLB_CLIPS` in `components/scene/Character.tsx`.)
4. Export as **glTF Binary (.glb)** with *Animation → NLA tracks / all actions* enabled.
5. Compress (target 2–5 MB):
   ```bash
   npx @gltf-transform/cli optimize character.glb public/models/character.glb --compress meshopt --texture-compress webp
   ```
   Meshopt is recommended because it needs no external decoder download.
6. Check facing: the model must face **+Z** at rotation 0 and stand with feet at y = 0. Scale so it is about 1.8 units tall (the code scales it by 1.1 on desktop).
7. The chair/desk in the About scene are sized for the placeholder. Adjust `Desk` in `components/scene/World.tsx` if your model sits differently.

## Add or change a scene
- Poses per scene: `buildPoses()` in `lib/state.ts` (camera, character x, rotation). Rest action per scene: `REST_ACTIONS`.
- Scroll wiring (GSAP ScrollTrigger): `components/Director.tsx`.
- 3D props: `components/scene/World.tsx`. Character logic/animations: `components/scene/Character.tsx`.

## Performance, accessibility, fallbacks
- Mobile (≤767px): lower DPR, no antialias, fewer particles, no mouse parallax, smaller character placed above the content.
- `prefers-reduced-motion` and the nav "Motion" toggle: disables smooth scroll, loader animation, reveal animations, walking/idle motion and parallax.
- No WebGL, or a lost WebGL context: the 3D layer is replaced by a lightweight gradient background and a notice; all content still works.
- The 3D bundle is loaded with `next/dynamic` (client only). The GLB is only fetched if present. R3F disposes scene resources on unmount; GLB geometries/materials are disposed explicitly.
- Keyboard: skip link, focus styles, accessible modal (focus trap, Esc to close), labelled form with error messages.
- A single `404` request to `/models/character.glb` in the browser console is expected until you add a GLB (it is how the app checks whether the file exists).

## Deploy to Netlify
1. Push the project to GitHub.
2. Netlify → *Add new site → Import from Git*. Build command `npm run build` (already in `netlify.toml`). Netlify detects Next.js automatically.
3. Add the environment variables from `.env.example` (Site settings → Environment variables), including `NEXT_PUBLIC_SITE_URL` with your final URL (used for SEO/OG tags), then redeploy.
4. Replace `public/og.png` (1200×630) with a real social preview image.

## Tested
See the end of this README's delivery note; nothing here is claimed beyond: production build passes, type-check passes, and a headless Chromium run covering every scene, modal, form validation, mobile viewport, no-WebGL fallback and reduced motion. It has **not** been tested on a real GPU, on real phones, on Safari/Firefox, or deployed to Netlify.
