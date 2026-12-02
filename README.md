# The Paris Review — Hover States Prototype

A clickable HTML prototype of the desktop designs from the Figma file *The Paris Review – Design* (page "Hover States"), with every hover variant applied across all similar elements.

- **Prototype mode:** 9 pages at the 1440px desktop size, scaled to fit the window. Switch pages from the top right (‹ › or the dropdown). In-page links between the Interviews views work too.
- **Hover states mode** (toggle top left, or press `H`): the 10 hover styles with their animation timing; select one to see up to 4 real modules from the pages, live and hoverable.

Plain HTML, CSS and JavaScript. No build step, no dependencies. This is the lite build: under 100 files (fits a single GitHub web upload), ~8 MB.

## Run it

The shell loads pages into an iframe and reads examples with `fetch`, so serve it over HTTP (opening `index.html` straight from disk won't work):

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. To host it, enable **GitHub Pages** (Settings → Pages → Deploy from branch → `main` / root).

## Fonts

The pages use **Founders Grotesk** (Regular, Medium) and **Heldane Text** (Regular, Italic) from Klim Type Foundry, bundled in `fonts/` as WOFF2. These are commercial, licensed fonts: keep the repository **private** unless your Klim licence covers web use where you host it.

## Structure

```
index.html            shell: mode toggle, page switcher, hover-styles list
css/hover.css         fonts, design tokens and the hover system (shared by shell and pages)
css/base.css          page base: type styles, shared header and footer
js/page.js            runs in each page (tab selection)
pages/*.html          the 9 prototype pages
pages/_specimens.html hover examples, cloned live from the pages
assets/               images (max 1400px; JPEG, or WebP where transparency is needed; shared
                      images stored once; small icons are inlined in the HTML)
fonts/                4 WOFF2 files
```

## Hover styles

Each style is a `data-hover="…"` hook defined in `css/hover.css`.

| Style | Change | Animation |
|---|---|---|
| Outline button | no fill → black fill, text white | Smart animate · Ease out · 150ms |
| Outline button, dark | no fill → white fill, text black | Smart animate · Ease out · 150ms |
| Underlined link | text + 2px rule → 48% black | Instant |
| Text dim | text and icon → 48% black | Instant |
| Text brighten, dark *(inferred)* | white 64% → 100% | Instant |
| Title underline | underline 2.5% thick, 21% offset, #333333; meta 64% → 100% | Instant |
| Card darken | adds 20% black layer over the image | Smart animate · Ease out · 300ms |
| Image lighten | adds 10% white layer over the image | Instant |
| Tab | text → 48%; click selects (2px bottom rule) | Instant |
| Muted text brighten *(inferred)* | 48% → 100% black | Instant |

*Inferred* styles have no Figma variant yet; they extend the existing ones to elements on dark or muted backgrounds.
