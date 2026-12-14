# PLABON KRISHNA BANIK — Beyond the Code

An immersive AI Research Laboratory personal portfolio built with **Next.js (App Router, Static Export)**, **JavaScript/JSX**, **Tailwind CSS**, **Three.js / React Three Fiber / Drei**, **GSAP + ScrollTrigger**, **Lenis**, **Howler.js**, and **Chess.js**.

## Running Locally

```bash
npm install
npm run dev
```

## Static Export (Vercel / Static Hosting)

```bash
npm run build
```

The static site is generated in `out/`.

## Personalizing Verified Assets & Content

All personal data is centralized in `src/data/`:

- **Portrait**: Place your authentic portrait at `public/images/portrait.jpg`, then update `PROFILE.portrait.src` to `'/images/portrait.jpg'` and `isPlaceholder: false` in `src/data/profile.js`.
- **Project Screenshots**: Place real screenshots in `public/images/projects/` and set each project's `screenshot` field in `src/data/projects.js`.
- **Certificates & Achievements**: Add verified credentials in `src/data/achievements.js`.
- **Research & Publications**: Add preprints or publications in `src/data/research.js`.
- **Contact & CV**: Update your direct email, LinkedIn URL, and optional CV PDF (`public/documents/Plabon-Krishna-Banik-CV.pdf`) in `src/data/profile.js`.
