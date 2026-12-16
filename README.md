# deelaw98.github.io

The personal portfolio website of Waleed Almahamood, an MSBA student at the
Gies College of Business, University of Illinois Urbana-Champaign.

**Live site:** https://deelaw98.github.io/

## About this site

- Plain HTML, CSS and JavaScript. There is no build step.
- Published by GitHub Pages from the `main` branch, root folder.
- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings) and [Inter](https://fonts.google.com/specimen/Inter) (body) from Google Fonts.
- Dark mode by default, with a light mode toggle in the navigation bar that remembers the choice.

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | Home page: short introduction and the grid of work items |
| `about.html` | About page |
| `projects/` | One page per work item (added one at a time) |
| `assets/css/style.css` | Shared styles for every page |
| `assets/js/main.js` | Shared script (mobile menu, light/dark toggle, scroll fade-in, footer year) |
| `assets/js/charts.js` | Small SVG charts drawn from data in the page (used on the Chicago rideshare page) |
| `images/` | Card and project images (compressed WebP) |
| `AGENT_LOG.md` | Log of the prompts given to the AI coding agent and what it made |

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/.
