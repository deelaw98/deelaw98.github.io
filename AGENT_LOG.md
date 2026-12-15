# Agent log

A record of each prompt given to the AI coding agent (Claude Code) and what it
made in response.

---

## Entry 1: Site plan and step 1 (home page, About page, navigation, shared styles)

### Prompt

> This is my personal portfolio website for employers. The repository
> is empty except for the README. Build it with plain HTML, CSS and
> JavaScript (no build step), published by GitHub Pages from the main
> branch, root folder.
>
> Plan the whole site first, then do step 1 only.
>
> Site plan:
> - Home page: a short introduction and a grid of my work items (cards
>   with a title, one-line description and an image).
> - About page.
> - One page per work item (in a projects/ folder). There will be at
>   least 8 items, at least 3 about data analytics or business. We will
>   add them one by one in later steps.
> - Shared CSS and JS, a clear navigation bar that works on a phone,
>   and a free Google Font.
>
> Step 1 only:
> 1. The home page, the About page, the navigation and the shared
>    styles. Do not add any placeholder work items or "lorem ipsum";
>    the work grid can say "Projects coming soon" until we add items.
> 2. The About page, using only this information:
>    - Name: Waleed Almahamood
>    - Program: Master of Science in Business Analytics (MSBA), Gies
>      College of Business, University of Illinois Urbana-Champaign
>    - Background: finance
>    - Interests: business and financial analytics, data visualization
>      and data storytelling, pricing analytics, and using AI coding
>      agents to build data products
>    - Coursework this semester includes data analytics in Python,
>      pandas, SQL and Tableau; data storytelling; and a team pricing
>      project
>    - LinkedIn: https://www.linkedin.com/in/waleedalmahmood
>    - Email: wal.almahmood@gmail.com
>    Do not invent anything about me that is not in this list.
> 3. AGENT_LOG.md with a first entry (my prompt, what you made), and a
>    README.md that says what the site is and links to
>    https://deelaw98.github.io/
> 4. It must work on a phone (no sideways scrolling, readable text,
>    working navigation).
>
> Rules: the repository is public. Never add a resume file, my home
> address, my phone number, API keys or passwords.
>
> Open one pull request, tell me what to check, and stop and wait for
> me.

### Site plan

```
/
├── index.html            Home: introduction + work grid (cards)
├── about.html            About page
├── projects/             One page per work item, e.g. projects/pricing-analysis.html
├── assets/
│   ├── css/style.css     Shared styles (all pages)
│   ├── js/main.js        Shared script (mobile menu, footer year)
│   └── img/              Card and project images
├── .nojekyll             Tells GitHub Pages to serve files as they are
├── README.md
└── AGENT_LOG.md
```

- **Navigation:** the same header on every page (Home, Work, About). On
  screens 640px wide or less the links fold behind a menu button. If
  JavaScript is off, the links stay visible.
- **Work cards:** each card links to `projects/<name>.html` and has an
  image, a title and a one-line description. A copyable card pattern is in
  a comment inside the grid in `index.html`.
- **Project pages:** live in `projects/` and link to the shared files with
  `../assets/...`. Each will have a title, summary, the problem, the data and
  tools, the approach, results, and links (where they exist).
- **Later steps:** add the work items one at a time (at least 8, at least
  3 on data analytics or business), each with its page, card and image.

### What was made in step 1

- `index.html`: home page with a short introduction built only from the
  facts above, and a Work section whose grid shows "Projects coming soon".
- `about.html`: About page with education, background, this semester's
  coursework, interests and contact links (LinkedIn and email).
- `assets/css/style.css`: shared styles: Inter font, colours, sticky
  header, mobile menu, card grid, footer. Text is 17px on phones and the
  layout has no fixed widths, so there is no sideways scrolling.
- `assets/js/main.js`: opens and closes the mobile menu (also closes with
  Escape or after choosing a link) and sets the footer year.
- `.nojekyll`, `README.md` and this log.
- Checked at phone width (375px) and desktop width in a headless browser:
  no horizontal overflow, and the menu button opens and closes the links.
