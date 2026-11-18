# AceSocialz

**Behind every brand is a person.**

Website for AceSocialz, a creative content studio specialising in personal brands and luxury lifestyles. Built from the AceSocialz Brand Board v1.0.

**Live:** https://steveroe21.github.io/acesocialz/

It's a static site (plain HTML, CSS and a little JavaScript) with no build step and no dependencies.

## Structure

```
index.html          Page content and sections
styles.css          Brand tokens, layout and responsive styles
script.js           Mobile menu, edit-style picker, copy-email button
assets/
  fonts/            Inter Tight (headlines) and Inter (body), self-hosted
  img/              Photography (currently placeholders, see below)
  favicon.svg
```

## Sections

1. **Hero:** "Behind every brand is a person." with the studio intro
2. **Film strip:** four frames in the house photo style
3. **Approach:** "Your Instagram is your digital passport", with a planned 3×3 feed
4. **Services:** Video, Photography, Strategy & management
5. **Pick a look:** interactive switcher that previews the four edit styles (black & white, dark & moody, warm film tones, natural & clean)
6. **How it works:** Plan, Shoot, Edit, Post
7. **Contact:** email and Instagram

## Brand tokens

| Token     | Hex       | Use                                   |
|-----------|-----------|---------------------------------------|
| Charcoal  | `#202020` | Text, dark sections, buttons          |
| Off-white | `#F2F0E8` | Page background                       |
| Stone     | `#D0D0C8` | Rules, borders, quiet surfaces        |
| Scarlet   | `#E4442D` | The full stop only: logo, headlines, active states |

- **Primary type (Modern Swiss):** Inter Tight, ExtraBold, tight tracking, for headlines
- **Secondary type (Contemporary):** Inter, for body copy and captions

All tokens live at the top of `styles.css` as CSS variables.

## Before going live: swap the placeholders

- **Email:** `hello@acesocialz.com` appears in `index.html` (contact section, twice: the link and the copy button's `data-copy`).
- **Instagram:** `@acesocialz` / `https://www.instagram.com/acesocialz/` in the contact section.
- **Photography:** the images in `assets/img/` are cropped from the brand board moodboard, so they're low resolution. Replace them with real shoot photos using the same file names (or update the `src` attributes). Recommended sizes:
  - `hero-car.jpg`: portrait, at least 1400 × 2000
  - strip, services and look images: at least 1200px on the long edge
  - `feed-*.jpg`: square, at least 600 × 600

## Preview locally

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

- **Vercel or Netlify:** import this repo; no build command, output directory is the repo root.
- **GitHub Pages:** Settings → Pages → deploy from the `main` branch, root folder. (On a free GitHub plan the repo needs to be public for Pages.)
