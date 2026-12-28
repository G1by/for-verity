# For Verity

A vintage scrapbook–style romantic website: a love letter, a soundtrack, a
polaroid photo gallery, and a set of "Open When…" letters. Built as a fully
static site — plain HTML, CSS, and JavaScript with zero dependencies — so it
hosts for free on GitHub Pages.

All personal content lives in **one file**: `js/content.js`. Nothing else
needs to be touched to make the site yours.

---

## Project structure

```
for-verity/
├── index.html              # page skeleton + section containers
├── css/
│   └── style.css           # the full design system (palette, type, animations)
├── js/
│   ├── content.js          # ← ALL personal content goes here (edit only this)
│   └── app.js              # renders content.js and wires up interactions
├── assets/
│   ├── favicon.svg         # heart favicon
│   └── photos/             # placeholder images — replace with real photos
│       ├── placeholder-photo-1.svg … placeholder-photo-6.svg
│       └── placeholder-cover-1.svg … placeholder-cover-3.svg
└── README.md
```

## Running locally

Any static server works. The easiest:

```bash
# from the project folder
python -m http.server 8000
# then open http://localhost:8000
```

Or just double-click `index.html` — it works from the filesystem too,
because every path is relative (no hardcoded localhost or absolute paths).

## Customizing the content

Open **`js/content.js`**. Every placeholder is clearly marked with the word
`PLACEHOLDER`. The sections mirror the site:

| Key in content.js        | What it controls                                  |
|--------------------------|---------------------------------------------------|
| `hero`                   | Homepage kicker, title, subtitle, hint            |
| `letter`                 | The main love letter (greeting, paragraphs, sign-off) |
| `songs`                  | Soundtrack cards — add/remove entries freely      |
| `photos`                 | Polaroid gallery — caption and date are optional  |
| `openWhen`               | The "Open When…" envelopes and their letters      |
| `footer`                 | Footer note                                      |

**Photos:** drop your images into `assets/photos/` (or any folder) and update
the `src` paths in `content.js`. Recommended: `.jpg` or `.webp`, ~1200 px
wide, under ~400 KB each for fast loading. If an image is missing or fails to
load, the site shows a styled "photo coming soon" tile instead of breaking.

**Songs:** each entry takes `title`, `artist`, `note` (why it's yours),
`cover` (image path), and `link` (a full Spotify or YouTube URL). An empty
`link` hides the listen button automatically. No music files are stored or
downloaded — links only.

**Letters:** paragraphs are arrays of strings. Add or remove strings freely;
the paper grows with your text.

Nothing about the layout or styling depends on the content — change as much
or as little as you like.

## Deploying to GitHub Pages (free)

1. Create a repository on GitHub (e.g. `for-verity`) and push this folder:

   ```bash
   cd for-verity
   git init
   git add .
   git commit -m "For Verity — initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/for-verity.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages**, set **Source** to `main` branch and
   folder `/ (root)`, then **Save**.

3. After a minute or two, the site is live at:
   `https://<your-username>.github.io/for-verity/`

That's it — no build step, no configuration files needed. All asset paths are
relative, so the site works both at the domain root and under a repository
subpath like `/for-verity/`.

> Tip: if you'd rather serve from the root (`https://<username>.github.io/`),
> name the repository `<your-username>.github.io` instead.

## Design notes

- **Palette:** warm cream paper, muted burgundy, dusty rose, earthy kraft tones.
- **Typography:** Cormorant Garamond (elegant serif) for structure, Dancing
  Script for the handwritten feel of letters and captions.
- **Texture:** a subtle SVG noise "paper grain" overlay, faint ruled lines on
  letter paper, sepia wash on photos — the film-photography look.
- **Motion:** envelope flap animations, a slowly spinning vinyl record, hero
  rise-in, hover lifts. All animations are disabled under
  `prefers-reduced-motion` for accessibility.
- **Accessibility:** keyboard-openable envelopes and polaroids, visible focus
  rings, Escape closes overlays, readable contrast and font sizes, mobile
  breakpoints down to small phones.

## What's left to do manually

1. Replace every `PLACEHOLDER` string in `js/content.js` with real writing.
2. Replace the placeholder images in `assets/photos/` with real photos and
   update the paths.
3. Fill in song titles/artists and their Spotify/YouTube links.
4. Push to GitHub and enable Pages (steps above).