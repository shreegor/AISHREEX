# SHREE GOR — Premium Personal Portfolio

A responsive React + TypeScript portfolio built with Vite, Tailwind CSS, GSAP ScrollTrigger and Three.js via React Three Fiber.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Before publishing — verify these details

1. **University:** The UI currently says `University of Oxford — confirm before publishing`. Keep this only if this is the actual institution attended. Official institution name: University of Oxford.
2. **Internships:** Replace the three `Company name to be added` cards with verified company, role, duration and description.
3. **GitHub:** Confirm whether the intended username is `shreeegor` or `shreegor`, then update the two GitHub links in `src/App.tsx`.
4. **LinkedIn:** Add the real profile URL before turning the LinkedIn row into a link. No URL has been guessed.
5. **Apple experience:** Confirm that the six-month data-entry role and wording accurately reflect the employment arrangement and duties.
6. **Images:** The site uses remote Unsplash image URLs. For a production launch, download properly licensed image assets into `public/images` and update the URLs for reliability and performance. Replace the generic workspace visual with a portrait if desired.

## Main edits

- Portfolio text and links: `src/App.tsx`
- Styling and responsive layout: `src/styles.css`
- Page metadata: `index.html`

The miniature Burj Khalifa is a small Three.js scene, fixed at the bottom-right. Selecting it opens the contact panel without navigating away.
