# deelaw98.github.io

The personal portfolio website of Waleed Almahamood, an MSBA student at the
Gies College of Business, University of Illinois Urbana-Champaign.

**Live site:** https://deelaw98.github.io/

## Work items

The home page lists eight items, data and business work first:

| # | Item | Type | Page |
| --- | --- | --- | --- |
| 1 | Which college town is the best deal? | Data analytics | `projects/college-town-home-sales.html` |
| 2 | Chicago rideshare trips before and after COVID-19 | Data analytics | `projects/chicago-rideshare-trips.html` |
| 3 | Fortune 1000 (2021): profit, size and sectors in Tableau | Data visualization | `projects/fortune-1000-tableau.html` |
| 4 | Industry weakness, or a Planet Fitness problem? | Finance | `projects/planet-fitness-data-story.html` |
| 5 | What I learned directing an AI coding agent | Technology (article) | `projects/directing-an-ai-coding-agent.html` |
| 6 | My MSBA journey: from finance to analytics | Blog | `projects/msba-journey.html` |
| 7 | By the sea: Mykonos | Photography | `projects/photography-mykonos.html` |
| 8 | City views: London and Paris | Photography | `projects/photography-london-paris.html` |

## About this site

- Built by directing Claude Code on the web (Opus 5.5), one pull request per step.
  Every prompt and what was made is recorded in [`AGENT_LOG.md`](AGENT_LOG.md).
- Plain HTML, CSS and JavaScript. There is no build step.
- Published by GitHub Pages from the `main` branch, root folder.
- Fonts: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) (headings) and [Inter](https://fonts.google.com/specimen/Inter) (body) from Google Fonts.
- Dark mode by default, with a light mode toggle in the navigation bar that remembers the choice.

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | Home page: short introduction and the grid of work items |
| `about.html` | About page |
| `projects/` | One page per work item |
| `assets/css/style.css` | Shared styles for every page |
| `assets/js/main.js` | Shared script (mobile menu, light/dark toggle, scroll fade-in, footer year) |
| `assets/js/charts.js` | Small SVG charts drawn from data in the page (used on the Chicago rideshare page) |
| `images/` | Card and project images (compressed WebP, plus SVG title graphics). Photos have all metadata removed |
| `AGENT_LOG.md` | Log of the prompts given to the AI coding agent and what it made |

## Adding a work item

Copy a card in the `work-grid` in `index.html` and change its link (`projects/NAME.html`),
image, alt text, tag, title and one-line description. Then copy an existing project page
as the starting point for the new page.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/.
