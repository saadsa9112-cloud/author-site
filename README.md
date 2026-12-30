# KYLE WEST — 3D Animated Author Website

A dark-luxury, fully 3D, animated author showcase built with **React + Vite**, **Three.js**, **Framer Motion**, and **Lenis** smooth scrolling.

## Features
- **Interactive 3D WebGL Scene**: Sculpted gilded hardcover book, floating brass astrolabe rings, and ambient golden dust particles responding to mouse movement and scroll depth.
- **Butter-Smooth Scroll Reveals**: Lenis inertia scrolling paired with staggered Framer Motion scroll reveals, masked display headings, and an animated golden chronicle spine.
- **3D Hardcover Book Collection**: Select any book from the 3D shelf to preview a concise teaser, rating, pages, and hook line.
- **Direct Amazon Redirect**: Clicking **Want to Buy · Amazon** opens the selected book's exact Amazon URL in a new tab with a confirmation toast.
- **360° Interactive Book Inspector**: Drag to rotate any selected hardcover book in 3D space (front cover, spine, gilded pages, back cover).
- **Define Everything (Two Ways)**:
  1. Edit `src/data/siteConfig.js` directly in code, **or**
  2. Click **Define Site / Open Studio Editor** inside the website navbar or footer to edit Author Name, Bio, Headlines, Books, Short Teasers, Prices, and Amazon URLs live (saved to `localStorage`, with one-click **Export JSON** & **Reset Default**).

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```

## Adding Your Real Book Covers & Amazon Links
- Place custom cover artwork inside `public/images/` and update `coverImage` in `src/data/siteConfig.js`.
- Replace each book's `amazonUrl` in `src/data/siteConfig.js` (or live via the Studio Editor) with your exact Amazon product URL (`https://www.amazon.co.uk/dp/...` or `https://www.amazon.com/dp/...`).
