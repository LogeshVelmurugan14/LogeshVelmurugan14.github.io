# Logesh Velmurugan — Character-Driven 3D Portfolio

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Three.js · React Three Fiber · Drei · GSAP ScrollTrigger · Lenis.

A fixed 3D studio sits behind the page. A black-and-champagne-gold character walks in, sits at the desk and types (Hero), presents a portrait board (About), points at floating skill tiles (Skills), presents real client sites on a large display while a laptop opens (Work), walks along a timeline of monoliths (Journey), then turns to the visitor and waves (Contact).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production check
npm run lint         # type-check (tsc --noEmit)
```

## Where content lives

| What | File |
|---|---|
| Name, email, links, résumé, stats, services, languages | `data/site.ts` |
| Projects (case studies + more-clients logo wall) | `data/projects.ts` |
| Journey timeline | `data/experience.ts` |
| Skill groups | `data/skills.ts` |
| Hero copy | `components/sections/Hero.tsx` |

**Add a project:** append an object to `projects` in `data/projects.ts` and put `<slug>-desktop.jpg` (1440×900) and `<slug>-mobile.jpg` (390×844) in `public/projects/`. Projects with screenshots appear on the 3D display automatically.

All content comes from the résumé and the previous PHP portfolio. Screenshots in `public/projects` were captured from the live sites (hiseyeness.com, gcstechnology.in, knctrust.org, vinayakconcern.com).

## The character

- Model: `public/models/character.glb` — the rigged “X Bot” from the three.js examples (Mixamo skeleton, `idle` + `walk` clips), recoloured in code to matte black with champagne-gold joints.
- Sitting, typing, presenting, pointing, waving and looking at the visitor are added procedurally on top of the clips (`components/scene/Character.tsx`): each pose aims limb bones at directions in the character's own space, so any **Mixamo-rigged** replacement with the same bone names works without code changes.
- To use a custom character: export a Mixamo-rigged GLB with clips named `idle` and `walk`, facing +Z, feet at y = 0, about 1.8 units tall, and replace the file. Optional compression: `npx @gltf-transform/cli optimize in.glb public/models/character.glb --compress meshopt`.

## How the scroll story works

- `lib/state.ts` — scene ids, per-scene poses (camera + character position/rotation), rest action per scene.
- `components/Director.tsx` — one ScrollTrigger per transition; every frame the target pose is computed from all segments in order (deterministic at any scroll speed) and the live pose eases toward it.
- `components/scene/World.tsx` — the studio set: workstation + floating device mockups, portrait board, skill tiles, project display + opening laptop, timeline monoliths, contact portal.

## Contact form

Set `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree, or Web3Forms + `NEXT_PUBLIC_FORM_ACCESS_KEY`) in `.env.local` / Netlify env vars. Without it the form validates but tells the visitor honestly that nothing was sent and shows the email address.

## Accessibility & fallbacks

- `prefers-reduced-motion` and the nav “Motion” toggle: no smooth scroll, no walk/idle animation, poses switch instantly.
- No WebGL / lost context: lightweight gradient background, all content still works.
- Mobile (≤767px): character framed above the text, lower DPR, fewer particles, no parallax. Portrait tablets pull the camera back to keep the set in frame.

## Deploy (Netlify)

Import the repo, build command `npm run build` (already in `netlify.toml`), add the env vars from `.env.example` including `NEXT_PUBLIC_SITE_URL`.
