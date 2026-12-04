# chia-chang.github.io

My portfolio: data analytics projects and product case studies.
Live at **https://chia-chang.github.io**

Plain HTML, CSS and JavaScript. No build step, no framework, nothing to install.

## Files

| File | What's in it | When to edit |
| --- | --- | --- |
| `content.js` | Every project: card text, tags, links, and the full project page | Most edits happen here |
| `index.html` | Hero, About and contact text | Changing your intro, bio or values |
| `styles.css` | Colours, fonts, spacing | Changing the look |
| `app.js` | Turns `content.js` into cards and pages | Rarely |
| `polaroid.js` | The hero polaroid: front photos (`FRONTS`) and backs (`BACKS`), shown in order as you click | Changing the photos or what's written on the back |
| `images/` | Photo and screenshots | Adding images |

## Common edits

**Change a project's text**
Open `content.js`, find the project by its `id` (for example `id:"peeko"`), and edit the text. The card is in the list `P`; the project page is in `BODY`, under the same id.

**Add a project**
1. Copy one entry in `P` and give it a new `id`.
2. Add `BODY["your-id"]` with a `lead` and some `secs`.
3. The card appears in the group named by `g` (`"data"` or `"product"`).

**Add an image to a project page**
Put the file in `images/`, then add a block to a section in `BODY`:

```js
"img:images/my-chart.png|Caption that says what to notice"
```

Use `img-s:` instead of `img:` for a small image.

**Change the polaroid backs**
Open `polaroid.js`. Each back is one function (`mapSVG`, `rankHTML`, `filmHTML`, `puzzleHTML`, `plotSVG`); the order is the `BACKS` list near the bottom.

**Change the colours**
The top of `styles.css` defines the colours. The yellow highlighter is `--hl`. Tag colours are near the bottom, under the comment `picked 2026-12-03`.

## Preview before pushing

Open `index.html` in a browser, or for the most accurate preview run:

```bash
python3 -m http.server
```

and open http://localhost:8000.

## Deploy

Push to `main`. GitHub Pages serves the repository root (Settings → Pages → Deploy from a branch → `main` / root). Changes appear in about a minute.
