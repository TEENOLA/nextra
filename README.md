# Nextra Technologies website

Single-page site for Nextra Technologies Ltd (solar and surveillance).
Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in /dist
```

## Deploying to Netlify

Connect the repo in Netlify, or drag the `dist` folder after `npm run build`. `netlify.toml` already sets the build command and publish folder.

## Where things live

| Path | What it is |
| --- | --- |
| `src/data/content.ts` | **All the text.** Anything in [square brackets] is a placeholder. Edit here to update the site. |
| `src/components/` | One component per section, in page order (see `src/App.tsx`). |
| `src/components/Reveal.tsx` | Wrapper that fades content in as it scrolls into view. |
| `src/hooks/useInView.ts` | The scroll-detection hook behind `Reveal`. |
| `tailwind.config.js` | Brand colours (from the logo) and fonts. |
| `public/images/hero.jpg` | Hero and contact-banner background. |
| `public/images/installs/` | Installation photos used in the hero, about, industries and projects sections. Paths are set in `content.ts`. |

## Before launch

1. Fill in `content.ts` (phone, WhatsApp number as digits e.g. `2348012345678`, email, address, prices, specs, FAQ answers).
2. Confirm the installation photos are Nextra's own work, and add more so photos are not repeated.
3. Replace the placeholder reviews with real ones, or remove `<Reviews />` from `src/App.tsx`.
4. The contact form opens WhatsApp with the enquiry typed out. To send email instead, change `handleSubmit` in `src/components/Contact.tsx`.
5. Add the business email in `content.ts` once it is ready. If you want a transparent full logo for the dark footer, replace `public/images/logo-full.jpg`.

## Animations

- Hero text fades up on load (`animate-fade-up` in `tailwind.config.js`).
- Sections fade up on scroll using `<Reveal>`.
- FAQ and mobile menu open with a height transition.
- Buttons and cards lift on hover.
- All motion is switched off for visitors who set "reduce motion" in their system.
# nextra
