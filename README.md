# Papa Ji ko samarpit — Thank You Website

A single-page thank-you website for Papa Ji: a layered emerald forest with hanging vines, frosted-glass letters written in Hinglish, and a gallery of all 20 photos from `photos/`.

Everything runs offline. No build step, no internet connection and no server are needed.

## How to open it

**Double-click `index.html`.** It opens in Chrome, Edge, Safari or Firefox with all fonts, photos and animations working.

- The fonts are embedded inside `assets/css/fonts.css` as data URIs, so the page looks the same even when opened straight from disk (`file://`).
- To share it online, upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, etc.). The entry file is `index.html`.
- On first load a short intro curtain shows "Papa Ji", then lifts into the hero.
- In the letters section, **"Print all letters"** prints only the five letters on clean white A4 pages.

## What is on the page

| # | Section | Highlight |
|---|---------|-----------|
| — | Intro curtain | "Poore dil se · Papa Ji" |
| — | Hero `#home` | "Aapne mujhe sabse sundar zindagi di." — portrait stack (photos 06, 03, 11), rotating seal, stats |
| 01 | About `#about` | Short tribute + glass card "Papa Ji, aap ho..." (Mehnat ka doosra naam, 8 jilon ke adhyaksh, Bimaari se badi himmat) |
| 02 | Memories `#memories` | Masonry gallery of all 20 photos (no titles overlaid — just a small number badge) with a full-screen lightbox |
| 03 | Letters `#letters` | Five Hinglish letters in frosted glass, the blessing card (Letter 05), three promises, print button |
| 04 | Dua `#closing` | Closing message, signature, footer |

### Controls

- **Gallery:** click a photo to open the lightbox. Use `←` / `→` or the arrows to move, click a thumbnail to jump, swipe on touch screens, and press `Esc` or click outside the photo to close.
- **Mobile:** below 960 px the nav links fold into a glass menu (menu button top-right). `Esc` closes it.
- **Reading aid:** a thin gold progress line sits at the top; a back-to-top button appears after scrolling; the current section is highlighted in the nav.
- **Reduced motion:** if the device asks for less motion, the intro, vine sway, fireflies and reveal animations are turned off automatically.

## File map

```
index.html                     The whole page (text, letters, gallery markup, inline canopy SVG)
README.md                      This file
photos/                        Your original 20 photos — untouched
assets/
  css/
    fonts.css                  @font-face rules; fonts embedded as base64 (offline-safe)
    style.css                  All styles: forest layers, glass, layout, responsive, print
  js/
    main.js                    Nav, scroll UI, reveals, fireflies, lightbox, print
  fonts/                       Original WOFF2 files (Tiro Devanagari Hindi, Mukta, Kalam, Cormorant Garamond)
  images/
    favicon.svg
    forest-far.svg             Distant forest layer
    forest-mid.svg             Mid trees + sunbeams
    forest-near.svg            Near foliage + ferns
    canopy.svg                 Hanging vines (also inlined into index.html)
    photos/
      photo-01-sm.webp … photo-20-sm.webp    Gallery / thumbnail versions (max edge 900 px)
      photo-01-lg.webp … photo-20-lg.webp    Lightbox versions (max edge 1800 px)
      manifest.json            Curated order: source file, alt text, dimensions
```

## Making changes

### Letters, headings, signatures

All text lives directly in `index.html` in plain Hinglish. Open it in any text editor (Notepad, VS Code…), search for the words you want to change, and edit between the tags. Save, then refresh the browser.

- Letters are the five `<article class="letter …">` blocks inside `<div class="letters__grid">`. Each has a tag (`letter__tag`), a title, body paragraphs (`letter__body`) and a signature (`letter__sign-name`).
- Letter 05 is the special blessing card; its highlighted lines are in `<p class="letter__blessing">`.
- The closing message is in `<section class="closing">`.

### Photos

The site uses the optimised WebP files in `assets/images/photos/`, not the originals in `photos/`.

- **Replace a photo with a new one:** convert it to WebP twice — a small version (longest edge ≈ 900 px) and a large version (longest edge ≈ 1800 px) — and overwrite the matching `photo-NN-sm.webp` and `photo-NN-lg.webp`. Keep the same file names and nothing else needs changing.
- **Curated order:** 01 `5524066f…JPG`, 02 `61033049…PNG`, 03 `91F496E2…PNG`, 04 `66C8E672…PNG`, 05 `IMG_6922.jpg`, 06 `B58FB3AC…JPG` (hero portrait), 07 `62a0746a…JPG`, 08 `78ee4e5a…JPG`, 09 `e6c8b3db…JPG`, 10 `IMG_6674.jpg`, 11 `IMG_6931.JPG` (hero back-right), 12 `IMG_6923.jpg`, 13 `9d4bc9c3…JPG`, 14 `ae793173…JPG`, 15 `IMG_7103.JPG`, 16 `6ffaaec1…JPG`, 17 `IMG_7085.JPG`, 18 `c20fd812…JPG`, 19 `IMG_7032.jpg`, 20 `IMG_7087.jpg`. Full details are in `assets/images/photos/manifest.json`.
- **Photo descriptions (for screen readers only):** the gallery shows no titles over the photos; each photo is a `<button class="gallery__item">` commented `<!-- 01 -->` … `<!-- 20 -->`. If you change a photo, update the `alt` on its `<img>`, the `data-alt` on the button, and the `aria-label` ("Tasveer 07 kholo" — keep the number).
- **Signatures:** every letter, the about section and the closing message are signed **Rajveer** (change the `<span class="letter__sign-name">`, `.about__sign strong` and `.closing__sign strong` text if needed).
- **Hero photos:** the large polaroid is `photo-06-lg.webp`; the two tilted cards behind it are `photo-03-sm.webp` (left) and `photo-11-sm.webp` (right) near the top of `index.html`.

### Look and feel

Colours, fonts, spacing and animations are driven by CSS variables at the top of `assets/css/style.css` (`--gold`, `--cream`, `--forest-900`, `--font-display`, etc.). The fixed background layers are the three `forest-*.svg` images plus the inline canopy SVG in `index.html`.

## Good to know

- The forest, vines, fireflies and grain are all generated locally (SVG / CSS / JS) — there are no external requests at runtime.
- Fonts are from Google Fonts under the SIL Open Font License 1.1: Tiro Devanagari Hindi, Mukta, Kalam and Cormorant Garamond.
- Glass cards use `backdrop-filter`; modern Chrome, Edge, Safari and Firefox all support it. In older browsers the cards fall back to a solid dark-green tint and stay fully readable.
- Printing uses A4 pages with 14 mm margins and only the letters (no forest, no nav, no buttons).