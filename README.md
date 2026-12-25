# Arenal Golf Flat — website

Plain HTML/CSS/JS. No build step, no Lovable, no dependencies.

Live: https://propertycostadelsol.github.io/

## Changing a photo

All photos are in the `images/` folder.

**Easiest:** replace a file with a new one that has the **exact same name** (e.g. a new `kitchen.jpg`). Commit and push. Done.

Tips:
- Use `.jpg`, about 1200–1600 px wide, under ~400 KB.
- If the new photo has a very different shape, also update its `width`/`height` in `index.html`.
- If you change what a photo shows, update its `alt="..."` text in `index.html` (search engines read it).

| File | Where it appears |
|---|---|
| arenal-golf-banner.jpg | Big top (hero) photo + social share preview |
| owner-family.jpg | "About the owners" |
| living-room-portrait.jpg | "The flat" |
| pool-mountain.jpg | "Resort" |
| floor-plan.jpg | Floor plan |
| terrace-view.jpg | Gallery (large first photo) |
| all others | Gallery |

## Changing text

Edit `index.html`. If you change a fact (price, sizes, contact), also update:
- the FAQ text **and** the matching JSON-LD block at the top of `index.html`
- `llms.txt` (what AI assistants read)
- the "Last updated" date in the footer and `dateModified` in the JSON-LD

## Files
- `index.html` – the page, meta tags and structured data (schema.org)
- `styles.css` – design (colours at the top)
- `script.js` – photo viewer
- `llms.txt` – plain-text summary for AI assistants (ChatGPT, Claude, Perplexity…)
- `robots.txt`, `sitemap.xml` – for search engines

## Wording rules (lexicon)
Visible website text uses only the insider vocabulary ("What they say" column): the flat, little perch, lock-up-and-leave, pied-à-terre, sitting room, the Coast, Andalucía, The Golden Mile, handy for…, within easy reach of….
Search-engine words (Costa del Sol, Marbella, Puerto Banús, apartment, full golf-club names, "andalucia" without accent) go only in the page title, meta description, social preview, structured data, `llms.txt`, the sitemap and the blogs.
Lexicon files: `C:\Users\admin1\Documents\arenal-golf-seo\lexicon\`.
