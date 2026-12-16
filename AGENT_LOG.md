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

---

## Entry 2: First work item, "Which college town is the best deal?"

### Prompt

> Step 2: add the first work item. I attached 3 screenshots of the site:
> two from a phone (the top of the page with Q1, and the map with the key
> numbers) and one from a desktop (the sales-per-month line chart). Use
> them as the images (put them in an images/ folder, compressed for the
> web). Crop the phone status bar and browser bar out of the screenshots.
> Use the desktop line chart as the card image on the home page. The
> phone map screenshot has a price filter of $250,000 to $5,000,000 set;
> if you caption it, say so. Use only the facts below. Do not invent
> anything.
>
> Item: "Which college town is the best deal?"
> - One-line description: An interactive website analyzing 35,442 home
>   sales near 11 university campuses, built by directing an AI coding
>   agent.
> - Course: BDI 475 / ACCY 593 (Introduction to Data Analytics
>   Applications in Business), Gies College of Business, Fall 2026.
>   Individual project.
> - What it is: a one-page report that answers ten business questions
>   (Q1 to Q10) about home prices, speed of sale, property tax and
>   distance to campus, each with a written answer and a chart, plus an
>   Insights section and an "Explore the sales" section with filters.
> - What I did: I directed Claude Code on the web (model Opus 5.5) in
>   one pull request per step, then three design rounds. I checked every
>   number against an answer key computed independently from the SQLite
>   file, reviewed each pull request, and tested the live site on
>   desktop and phone. I caught problems such as a wrong count of
>   skipped rows (6,400 instead of 7,400) and a broken map basemap that
>   showed "API KEY REQUIRED" on the live site.
> - Key findings (exact, from the live site):
>   - Davis, CA has the highest median sale price, $889,000.
>   - Athens, GA has the largest gap between mean and median (32.8%),
>     caused by a single $81,510,000 sale.
>   - University of Illinois Urbana-Champaign had the largest increase
>     in median price from 2024 to 2025 (+7.6%); UNC Chapel Hill
>     (-4.6%) and UC Davis (-1.7%) fell.
>   - University of Georgia is the slowest market (median 27 days on
>     market); four campus areas tie for fastest at 7 days.
>   - Property tax is highest relative to price around the University
>     of Illinois Urbana-Champaign (1.93%) and lowest around Purdue
>     (0.63%).
> - Features: filters with live key numbers, an interactive map,
>   a miles-to-campus range slider, garage / basement / fireplace
>   filters, shareable links, side-by-side comparison, sortable table,
>   light and dark mode.
> - Tools: Claude Code (Opus 5.5), HTML/CSS/JavaScript, Chart.js,
>   Leaflet with OpenStreetMap, Python and SQLite for the checks,
>   GitHub Pages.
> - Links: live site https://deelaw98.github.io/college-town-home-sales/
>   and code https://github.com/deelaw98/college-town-home-sales
> - Data credit: College-town home sales dataset, version 1.0 (2026).
>   University of Illinois-Deloitte Foundation Center for Business
>   Emerging Technologies.
>
> Build a project page in projects/ that stands on its own (a viewer
> understands the work without opening the links), and add a card for
> it to the home page work grid. Remove the "Projects coming soon" text.
> It must work on a phone. Add an entry to AGENT_LOG.md.
>
> When the step is done, check that no private files (resume, photos of
> other people, addresses, phone numbers, keys) and no placeholder text
> are in the changes, then merge the pull request into main yourself and
> tell me what to check on the live site.

### What was made in step 2

- `images/`: three WebP images, about 130 KB in all:
  - `college-town-sales-by-month.webp` (1200x675): the desktop line chart, cropped to the
    chart card and padded to 16:9 so it fits the home page card without being cut off.
  - `college-town-phone-q1.webp` and `college-town-phone-map.webp` (722x1376): the phone
    screenshots with the status bar and browser bar cropped off.
- `projects/college-town-home-sales.html`: the project page. It covers course, term and type;
  what the site is; the key findings; the features; what I did; the phone screenshots; tools;
  links; and the data credit. All text comes from the facts in the prompt. The map caption
  says the $250,000 to $5,000,000 price filter is set.
- `index.html`: the first card in the Work grid (chart image, title, one-line description)
  replaces "Projects coming soon". A comment in the grid explains how to add the next card.
- `assets/css/style.css`: styles for project pages (back link, course details, figures with
  captions, findings list, phone screenshot grid).
- `README.md`: images now live in `images/` (the plan in entry 1 said `assets/img/`).
- Checked at phone width (320px) and desktop width (1280px) in a headless browser: no
  sideways scrolling, all images load, the card opens the project page, and the phone menu
  works on the project page.

---

## Entry 3: Second work item, "Fortune 1000 (2021): Profit, Size and Sectors in Tableau"

### Prompt

> Step 3: add the second work item. I attached 6 screenshots of
> worksheets from my Tableau Public workbook (D1, D5, D7, D9, D10, D15).
> Crop the Tableau menus, side panels, sheet tabs and status bar out of
> each image so only the chart (with its title, labels and axes) is
> left, and put them in images/, compressed for the web. Use only what
> is readable in the images and the facts below. Do not invent numbers,
> companies or findings.
>
> Facts about the data:
> - Revenue, profit and market value are in millions of US dollars. An
>   axis value of "80K" means $80,000 million (about $80 billion).
>   Always write values in millions or billions of dollars.
> - Fortune ranks companies by revenue: rank 1 is the largest company
>   by revenue.
> - Profit margin is a decimal in the chart (0.30 = 30%). Write it as a
>   percentage.
> - Rank change: a positive value means the company moved up the list
>   compared with the previous year.
> - Totals from Tableau's status bar: the employee treemap (D7) covers
>   34,615,976 employees in total, and the companies treemap (D10)
>   covers all 1,000 companies.
> - Some small treemap boxes in D7 and D10 have no label. Do not guess
>   which sectors they are; only name sectors whose labels are visible.
>
> Item: "Fortune 1000 (2021): Profit, Size and Sectors in Tableau"
> - One-line description: Tableau visualizations of the 2021 Fortune
>   1000 companies, comparing profit, employees, sectors and profit
>   margin.
> - Course: BDI 475 / ACCY 593 (Introduction to Data Analytics
>   Applications in Business), Gies College of Business, Fall 2026,
>   Case Study 5. Individual assignment.
> - What I did: I built 12 worksheets in Tableau Public from the
>   Fortune 1000 (2021) dataset, using Top N and context filters, null
>   filters, a calculated field for profit margin, and bar charts,
>   treemaps, a pie chart and a scatter plot. This page shows six of
>   them:
>   - D1 Top 20 Profit (bar chart)
>   - D5 Rank Change Technology (bar chart, technology sector)
>   - D7 Employees by Sector (treemap)
>   - D9 Avg Profit by Sector (bar chart)
>   - D10 Companies by Sector (treemap)
>   - D15 Profit Margin Top 100 (scatter plot of profit margin against
>     rank for the top 100 companies)
> - Tools: Tableau Public, Fortune 1000 (2021) dataset provided in the
>   course.
>
> Build a project page in projects/ that stands on its own: for each
> chart, a short heading, the image, and one or two sentences saying
> what the chart shows and the main thing a viewer should notice, using
> only values readable in the image. Give the charts clear titles (not
> "D1", "D5"...). Do not add the .twbx file to the repository. Add a
> card for the item to the home page work grid (use D1 as the card
> image). It must work on a phone (images scale down, nothing scrolls
> sideways). Add an entry to AGENT_LOG.md.
>
> When the step is done, check that no private files (resume, photos of
> other people, addresses, phone numbers, keys) and no placeholder text
> are in the changes, then merge the pull request into main yourself and
> tell me what to check on the live site.

### What was made in step 3

- `images/fortune-1000-*.webp`: six chart images (about 20 to 30 KB each). The Tableau
  menus, side panels, sheet tabs, status bar and Windows taskbar are cropped off. The
  colour legends of the two treemaps are also cropped, because they sat in Tableau's grey
  side panel; the treemap boxes carry their own labels. `fortune-1000-card.webp` is the
  D1 chart padded with white to 16:9 for the home page card.
- `projects/fortune-1000-tableau.html`: the project page. It has course details, what I
  did, a "How to read the numbers" list (units, rank, rank change, margin as a
  percentage), and six chart sections with clear titles:
  1. The 20 most profitable companies (D1)
  2. Technology companies: who moved up or down the ranking (D5)
  3. Where the employees are: employees by sector (D7)
  4. Average profit per company, by sector (D9)
  5. How many companies are in each sector (D10)
  6. Profit margin against rank for the top 100 companies (D15)
  Exact numbers come from the labels printed in the charts and the totals in the prompt.
  Values read from bar lengths or point positions are written as "about", "just over" or
  "more than". Counts (20 companies, 40 technology companies, 21 sectors, 21 up / 16
  down, three margins above 30%) were counted from the images. No unlabelled treemap
  box is named. Each chart links to its full-size image.
- `index.html`: second card in the Work grid.
- `assets/css/style.css`: spacing for chart sections and a narrower figure for the
  square scatter plot.
- No `.twbx` file was added.
- Checked at 320px and 1280px in a headless browser: no sideways scrolling, all images
  load, the card opens the page, and the phone menu works.

---

## Entry 4: Design round 1, dark and modern restyle

### Prompt

> Design round 1: the site looks too plain. Restyle the whole site
> before we add more items, so every future project page uses the new
> look. Do not change any text content or facts.
>
> Style direction: dark and modern, for tech, data and analytics
> employers.
> - A dark background (near-black or deep charcoal, not pure black)
>   with one bright accent color (electric blue or green) used
>   consistently for links, buttons, tags and highlights. Text must
>   stay easy to read (good contrast).
> - A strong hero section on the home page: my name large, a one-line
>   headline about business analytics and finance, and two buttons
>   (View my work, Contact).
> - Large bold headings with a clear type scale, using a modern Google
>   Font pairing (one for headings, one for body text).
> - Project cards on slightly lighter dark surfaces with rounded
>   corners and soft shadows or a subtle glow, each with an image,
>   title, one-line description and a small tag (for example "Data
>   analytics", "Tableau", "Writing"), with a smooth hover effect.
> - Subtle animations only (for example sections fading in on scroll,
>   cards lifting on hover). Keep them light, and turn them off for
>   visitors who prefer reduced motion.
> - Generous spacing, a sticky navigation bar, and a simple footer with
>   LinkedIn and email links.
> - Dark mode is the default, with a toggle to a light mode that
>   remembers the choice. Both modes must look finished.
> If I attached reference screenshots, follow their overall feel
> (layout, spacing, colors) but do not copy their text, images, logos
> or code.
>
> It must work on a phone (no sideways scrolling, readable text,
> working menu). Add an entry to AGENT_LOG.md. When the step is done,
> check that no private files and no placeholder text are in the
> changes, then merge the pull request into main yourself and tell me
> what to check on the live site.

(No reference screenshots were attached.)

### What was made in design round 1

- `assets/css/style.css`, rewritten. Every page, including future project pages, gets the
  new look from this one file, using the same class names as before.
  - Colours: dark theme with a deep navy-charcoal background (`#0b0f17`), slightly lighter
    card surfaces and one electric-blue accent (`#4f9cff`) for links, buttons, tags,
    labels, list markers and highlights. The light theme uses the same layout with a
    deeper blue (`#1a5fd6`) so it keeps its contrast. All text and background pairs pass
    WCAG AA; the lowest is 5.4:1.
  - Fonts: Space Grotesk for headings and Inter for body text, both from Google Fonts,
    with a clear type scale. The home page name is the largest text on the site.
  - Hero: a soft blue glow and a faint data-grid pattern behind it.
  - Cards: lighter dark surfaces, rounded corners, a soft shadow, and a small accent tag.
    On hover they lift, glow slightly, zoom the image a little and turn the title blue.
  - Project pages: course details in small panels, key findings as cards with an accent
    edge, and chart images with rounded corners and shadows.
  - Navigation and footer: a sticky, slightly see-through navigation bar, and footer
    links (LinkedIn and Email) shown as pill buttons.
- `assets/js/main.js`:
  - Light/dark toggle. The choice is saved in `localStorage` and the icon and label
    update.
  - Sections fade in as they scroll into view, with nothing hidden that is already on
    screen. The fade is skipped entirely for visitors who prefer reduced motion, and
    other animations and transitions are turned off for them in the CSS.
  - The mobile menu still works as before.
- All four pages: an inline script in `<head>` applies the saved theme before the page
  draws (dark by default, so there is no flash), plus the theme button in the navigation
  bar and the new font link.
- Home page:
  - The hero shows the name large, with "Hi, I'm" above it.
  - The new one-line headline, "Business analytics, with a background in finance.", is
    built only from existing facts (the MSBA program and the finance background).
  - The buttons now read "View my work" and "Contact". Contact goes to the Contact
    section of the About page, which now has the anchor `#contact`.
  - Card tags: "Data analytics" for the college-town project and "Tableau" for the
    Fortune 1000 project.
  - No other text or facts changed.
- `README.md`: fonts, themes and the script's jobs updated.
- Checked in a headless browser at 320px (iPhone SE and Galaxy S9+), 390px and 1280px,
  in both themes, on all four pages:
  - no sideways scrolling, and the menu button stays on the same row as the name;
  - the menu opens and goes to the right page;
  - the saved theme carries across pages;
  - every section becomes visible after scrolling;
  - no fade-in or transitions with reduced motion on;
  - no script errors.

---

## Entry 5: Fortune 1000 fix and third work item, "What I learned directing an AI coding agent"

### Prompt

> Step 4. First a small fix, then a new work item.
>
> 0. Fortune 1000 page fix: the rank-change chart (D5) shows 40
>    technology companies, but there are 109 technology companies in
>    the list (see the companies-by-sector treemap). The chart only
>    includes technology companies that also had a rank the previous
>    year (it uses a Prev Rank filter). Wherever the page mentions the
>    40 companies, say they are the 40 technology companies that also
>    had a previous-year rank, out of 109 technology companies on the
>    list. Change nothing else on that page.
>
> 1. Add a blog-style work item. Write it in first person, from my
>    point of view, about 500 to 800 words. Use only the real events
>    below. Do not add events that did not happen, and do not invent
>    numbers.
>
> Item: "What I learned directing an AI coding agent"
> - One-line description: Lessons from building two data websites by
>   directing Claude Code instead of writing the code myself.
> - Context: In BDI 475 / ACCY 593 at Gies (Fall 2026) I built a public
>   data website, "Which college town is the best deal?", that analyzes
>   35,442 home sales, and then this portfolio. I used Claude Code on
>   the web (Opus 5.5) and worked in small steps, one pull request per
>   step, reviewing each pull request's changed files and checking the
>   live site after each merge.
> - Real lessons, with the real examples:
>   1. Check the numbers yourself. The agent once said 6,400 rows were
>      skipped for days on market; the data description sheet implied
>      35,442 - 28,042 = 7,400, and the agent confirmed its arithmetic
>      slip.
>   2. Build an independent check. The agent wrote an answer key that
>      computes every answer directly from the SQLite file, plus a
>      check that recomputes everything from the website's data file.
>      It planted errors on purpose to prove the check could fail.
>   3. The agent cannot see everything. Its test environment could not
>      load map tiles, so it missed that the live map showed
>      "API KEY REQUIRED" on every tile; I found it on the live site and
>      we switched to OpenStreetMap tiles.
>   4. Good agents flag doubts instead of guessing. Two garage columns
>      in the data disagreed (one was never blank, the other was blank
>      on 12,225 rows); the agent asked me to decide.
>   5. Tests catch hidden bugs. In a design round, the agent's new
>      tests found that hovering a chart in Q1 to Q5 showed Q6's data
>      in the tooltip, and it fixed it.
>   6. Small steps keep control. One pull request per step made each
>      change easy to review and gave a clear history.
> - My view: I prefer the coding agent for building interactive
>   websites. It works much faster than I could code by hand, so I
>   spent my time analyzing results and checking numbers instead of
>   doing slow, repetitive coding. In a Jupyter notebook I see every
>   step myself, which is better for a quick one-off analysis, but a
>   notebook cannot easily produce filters, a map, shareable links and
>   dark mode.
> - Link: https://deelaw98.github.io/college-town-home-sales/
>
> Build it as a readable article page in projects/ (good line length,
> clear headings for each lesson) in the site's current style, and add
> a card to the home page work grid with the tag "Technology". Add an
> entry to AGENT_LOG.md. It must work on a phone. When the step is done,
> check that no private files and no placeholder text are in the
> changes, then merge the pull request into main yourself and tell me
> what to check on the live site.

### What was made in step 4

- **Fix, `projects/fortune-1000-tableau.html`:** the three places that mention the 40
  companies in the rank-change chart now say they are the 40 technology companies that
  also had a previous-year rank, out of 109 technology companies on the list. These are
  the image's alt text, the caption and the "main thing to notice" sentence. Nothing else
  on the page changed.
- **`projects/directing-an-ai-coding-agent.html`:** the article.
  - About 720 words, written in first person.
  - An introduction with the context, six numbered lesson headings, each with its real
    example, and a "My view" section.
  - It ends with links to the college-town website and its project page.
  - It uses only the events and numbers given in the prompt. Short sentences about why
    each lesson matters are the author's reflections, not new events.
- **Article layout:** new styles in `assets/css/style.css`.
  - A reading column of about 70 characters per line, slightly larger body text and
    numbered lesson badges.
  - A "See the work" box at the end. On narrow phones its buttons go full width.
- **`images/ai-agent-lessons-card.svg`:** a title graphic for the home page card, since
  no screenshot was supplied.
  - It shows the article title and two lines taken from the article ("6 lessons, one
    pull request per step" and "check the numbers yourself").
  - The small line chart is decoration, not data.
- **`index.html`:** third card, with the tag "Technology".
- **Checks:** at 320px and 1280px in a headless browser, in both themes.
  - No sideways scrolling, and all images load.
  - The card opens the article.
  - Every section becomes visible after scrolling.
  - The article measures about 70 characters per line on desktop.

---

## Entry 6: Card graphic fix and fourth work item, "Industry weakness, or a Planet Fitness problem?"

### Prompt (summary of the user's step 5 message)

> Step 5. First a small fix, then a new work item.
>
> 0. Card fix: remove the decorative line chart from the "What I learned directing an AI
>    coding agent" card graphic, because on a data portfolio it could look like a made-up
>    chart. Keep the title graphic; if it needs a visual, use a simple non-data icon (for
>    example a code or terminal symbol), never anything that looks like a chart. Do not
>    change the article text.
>
> 1. New work item from 5 screenshots of the team's final slide deck (slides 1, 6, 7, 9
>    and 10 of 10). Crop each image to one slide only, put them in images/ compressed for
>    the web, and use only the facts given and what is readable in the slides.
>    - Item: "Industry weakness, or a Planet Fitness problem?", BDI 513 (Innovation Data
>      Storytelling), Gies, Fall 2026, team "Team Protein", final presentation December 9,
>      2026.
>    - Team: Ayush Dudi, Grace Requeno, Junwei Chang and Waleed Almahamood. My part:
>      collected the numbers from the Q1 and Q3 2026 press releases with a source link
>      for every number, and presented slides 6 and 7.
>    - Content given: the decision-maker; the main finding (PLNT -30.9% after removing
>      SPY, peers -3.9% to +9.2%, and the company's own reasons); three "not a January
>      problem" points; the Xponential caution; the recommendation; nine sources (five
>      with links); tools; and the AI disclosure.
>    - Build a stand-alone project page with the five slides and short captions. Add a
>      home page card tagged "Finance" using slide 9 as the image. It must work on a
>      phone. Add a log entry, check for private files and placeholder text, merge, and
>      say what to check.

### What was made in step 5

- **`images/ai-agent-lessons-card.svg`:** the decorative line chart and its dots are
  removed. In their place is a terminal-window icon (a ">_" prompt). Nothing in the
  graphic looks like a chart now. The article text is unchanged.
- **`images/planet-fitness-slide-*.webp`:** five slides (1, 6, 7, 9, 10).
  - Each is cropped to exactly one slide, without the neighbouring slides' edges, the
    viewer's scroll bar or the page-number widget. On slide 6 a faint ghost of that
    widget sat in the empty bottom-left margin, so it was painted over with the slide's
    background colour.
  - Each is 1400 px wide and about 50 to 80 KB.
- **`projects/planet-fitness-data-story.html`:** the project page. It covers:
  - the question and the decision-maker;
  - the main finding, with three key-number tiles and the company's three reasons;
  - the three "not a January problem" points as numbered cards;
  - the Xponential caution in an amber box, and the recommendation;
  - the five slides with captions that use only values readable in the slides (slides 6
    and 7 marked "presented by me");
  - the team credit and my part;
  - all sources, with the five given links;
  - tools and the AI disclosure.
- **`assets/css/style.css`:** reusable callout boxes (normal and caution), key-number
  tiles and numbered point cards. A caution colour was added for each theme.
- **`index.html`:** fourth card, tagged "Finance", with slide 9 (the verdict) as its
  image.
- **Checks:** at 320px and 1280px in a headless browser, in both themes.
  - No sideways scrolling, and all images load.
  - The card opens the page.
  - Every section becomes visible after scrolling.

---

## Entry 7: Fifth work item, "My MSBA journey: from finance to analytics"

### Prompt (summary of the user's step 6 message)

> Step 6: add a blog-style work item, written in first person in simple, clear English
> (short sentences, no fancy words), about 400 to 600 words, using only the facts given.
> Do not add events, numbers, people or feelings that are not in the list.
>
> - Item: "My MSBA journey: from finance to analytics".
> - One-line description: "Why I joined the MSBA at Gies, what I learned this semester,
>   and what was hard."
> - Facts given: why I joined (finance background, moving into analytics, learning
>   Python, SQL and Tableau); three things learned in Fall 2026 (Python, pandas and SQL in
>   BDI 475; directing AI coding agents; teamwork on the Planet Fitness data story in
>   BDI 513, a logistics data warehouse with team "Big Curry" in BADM 554, and a team
>   pricing project in BADM 550); two challenges (learning to code, many deadlines at
>   once), described only with general statements; and what's next (keeping options
>   open, exploring roles where finance and data meet).
> - Build a readable article page with the headings Why I joined, What I learned, What
>   was hard and What's next, with links to my other project pages. Add a "Blog" card
>   with a simple title graphic and a non-data icon (never anything that looks like a
>   chart). Add a log entry. It must work on a phone. Check for private files and
>   placeholder text, merge, and say what to check.

### What was made in step 6

- **`projects/msba-journey.html`:** the blog post.
  - About 430 words, first person, short sentences.
  - Sections: Why I joined; What I learned (three numbered parts); What was hard (two
    parts); What's next.
  - It links to the Fortune 1000, college-town, AI coding agent and Planet Fitness pages.
    BADM 554 and BADM 550 have no pages yet, so they are not linked.
  - The challenges use only general statements ("I worked in small steps", "I planned my
    week around deadlines").
  - The few added sentences are plain explanations with no new events, numbers, people
    or feelings. For example, what Python, SQL and Tableau are, and what cleaning data
    means.
- **`images/msba-journey-card.svg`:** a title graphic in the site's style. It has a
  "Blog" label, the title, the subtitle "Why I joined, what I learned, what was hard" and
  a graduation cap icon. It contains no chart or data shape.
- **`index.html`:** fifth card, tagged "Blog".
- **`assets/css/style.css`:** small sub-headings with numbered badges inside articles.
- **Checks:** at 320px and 1280px in a headless browser, in both themes.
  - No sideways scrolling, and all images load.
  - The card opens the page, and all internal links on the page work.
  - Every section becomes visible after scrolling.

---

## Entry 8: Sixth and seventh work items, two photography galleries

### Prompt (summary of the user's step 7 message)

> Step 7: add two photography work items from 7 photos I took myself on my phone.
> Privacy first: remove ALL metadata from every photo (especially GPS location, date and
> device data) before adding it to the repository, and confirm that the files in images/
> contain no GPS or EXIF data. Resize and compress them for the web (keep them sharp).
>
> - Item A: "By the sea: Mykonos". Two photos in Mykonos, Greece: the seaside terrace at
>   sunset with a cruise ship in the distance, and the white terrace with a wooden table
>   and a sea view in bright daylight.
> - Item B: "City views: London and Paris". Five photos: the Eiffel Tower at night from
>   the Champ de Mars, Paris; the lit footbridge in St James's Park, London; a rainy
>   street at night in King's Cross, London; a concert at The Water Rats, London, under
>   red lights; looking up through a glass roof in Soho, London.
> - For each item: a short intro (2 or 3 sentences) saying these are my own photos and
>   what I like to capture (light, color, and views framed by buildings), and a short
>   caption per photo with the place above. No dates, no places not listed.
> - A clean gallery: large images, tap or click to open full size, one photo per row on
>   a phone with no sideways scrolling.
> - Two home page cards tagged "Photography", using the Mykonos sunset terrace and the
>   Eiffel Tower. Add a log entry. Check for private files, location data and
>   placeholder text, merge, and say what to check.

### What was made in step 7

- **Photos in `images/`** (seven gallery photos, all 952 x 1269 pixels, WebP):
  - `photo-mykonos-sunset-terrace.webp`, `photo-mykonos-daylight-terrace.webp`
  - `photo-paris-eiffel-tower-night.webp`, `photo-london-st-james-park-footbridge.webp`,
    `photo-london-kings-cross-rain.webp`, `photo-london-water-rats-concert.webp`,
    `photo-london-soho-glass-roof.webp`
  - Two card crops: `photo-mykonos-sunset-terrace-card.webp` (sea, terrace and cruise
    ship) and `photo-paris-eiffel-tower-night-card.webp`.
- **Metadata removed:** each photo was converted to sRGB, then rebuilt from its raw
  pixels only, so no EXIF, GPS, date, device, XMP or colour-profile data is carried over.
  Saved as WebP at quality 86. A check of every file's internal chunks shows image data
  only (`VP8`), no EXIF and no GPS fields.
- **`projects/photography-mykonos.html`** and **`projects/photography-london-paris.html`:**
  a short intro, a tap-to-enlarge hint and a gallery. Each photo links to its full-size
  file and has a caption with the place above a few words on what is visible. No dates
  and no other places.
- **`assets/css/style.css`:** gallery styles. Two large columns on wide screens, one
  photo per row on a phone, rounded frames and a gentle zoom on hover (off when the
  visitor prefers reduced motion).
- **`index.html`:** two cards tagged "Photography".
- **Checks:** at 320px and 1280px in a headless browser, in both themes.
  - No sideways scrolling, one photo per row on a phone, and all images load.
  - The cards open the right pages, and every section becomes visible after scrolling.

---

## Entry 9: Eighth work item, "Chicago Rideshare Trips Before and After COVID-19"

### Prompt (summary of the user's step 8 message)

> Keep the photos as they are; no blurring or cropping needed.
>
> Step 8: add the eighth work item from my attached notebook (BDI 475 Case Study 4,
> Chicago rideshare trips). Use only its saved outputs; do not rerun the analysis and do
> not invent numbers. Decode the saved Plotly JSON and redraw the charts in the site's
> style (same numbers, clear titles, axis labels with units, formatted values).
>
> - Item: "Chicago Rideshare Trips Before and After COVID-19", with the given one-line
>   description. Course BDI 475 / ACCY 593, Gies, Fall 2026, Case Study 4. Say clearly
>   that it was a guided assignment: the course provided the questions, hints and some
>   starter code; I wrote the analysis code and produced the charts. Write the findings
>   fresh (do not copy the notebook's "Interpreting" notes). Leave out the instructor's
>   email and the cover image.
> - Data: Transportation Network Providers trips, City of Chicago, Chicago Data Portal;
>   a course-provided random sample of about 1% of 2019 and 2020 trips (1,388,193 trips,
>   15 columns). Tools: Python, pandas, Plotly.
> - Five sections, each with the question, a redrawn chart or small table, and one or
>   two sentences: total trips; monthly trips; tip percent; July 4th 5-6 PM duration vs
>   distance (no shared trips in 2020); top 20 pickup areas. At most one short code
>   snippet with a plain-English explanation. End with 2 or 3 sentences of "What I
>   learned".
> - Do not add the .ipynb file. Add a "Data analytics" card using the monthly trips chart.
>   Phone support, log entry, check for private files, other email addresses and
>   placeholder text, merge, and say what to check.

### What was made in step 8

- **Data taken from the notebook's saved outputs only** (nothing was rerun). The Plotly
  outputs store their arrays in base64, which a small script decoded. Checks: the monthly
  counts add up to 966,346 (2019) and 421,847 (2020), and the 20 pickup areas add up to
  1,084,442 trips, all matching the printed outputs.
- **`projects/chicago-rideshare-trips.html`:** the project page.
  - A "My part" box saying it was a guided assignment and what I did.
  - The data source and a note that counts are for the 1% sample.
  - Five sections: key numbers for total trips; line charts of monthly trips and of tips
    as a percent of fares; side-by-side scatter plots for July 4th, 5-6 PM (143 trips in
    2019, 26 of them shared; 66 in 2020, none shared); and two bar charts for the top 20
    pickup areas (Near North Side busiest with 237,605 trips; O'Hare highest average trip
    total, $36.51).
  - Each chart has a title, axis labels with units, a legend where there are two groups,
    values on hover or tap, and a data table (a summary table for the scatter plots).
  - One code snippet: the pickup-area groupby I wrote, with a plain-English
    explanation. The monthly groupby was not used because the course provided that code.
  - The scatter plots show trip duration in minutes (the notebook has seconds; the
    tooltip shows both).
  - Not included: the instructor's email, the cover image, the notebook's
    "Interpreting" notes and the `.ipynb` file.
- **`assets/js/charts.js`:** a small script, with no library, that draws line, scatter and
  bar charts as SVG at the real width of the screen, so labels stay readable on a phone.
  The charts redraw when the theme changes.
- **`assets/css/style.css`:** chart, tooltip, legend, data table and code block styles,
  plus two chart colors per theme (blue and orange) that passed a color-blind check in
  both themes.
- **`images/chicago-rideshare-monthly-trips-card.svg`:** the card image, a dark-style
  line chart of monthly trips drawn from the same numbers.
- **`index.html`:** eighth card, tagged "Data analytics". **`README.md`:** lists `charts.js`.
- **Checks:** at 320px and 1280px in a headless browser, in both themes.
  - No sideways scrolling, every chart is drawn, no script errors or missing files.
  - The card opens the page, and the hover tooltip shows the right values.

---

## Entry 10: Final review (proofreading, links and polish)

### Prompt (summary of the user's final review message)

> Final review round, as its own pull request titled "Final review: proofreading, links
> and polish". Do not change any numbers or facts.
>
> 1. Proofread every page for spelling, grammar, consistent capitalization and tone; fix
>    only wording.
> 2. Check every link (internal links, the college-town site and repository, the Planet
>    Fitness source links, LinkedIn and email); report broken ones and fix internal ones.
> 3. Check that every image loads and has alt text, and that no page has placeholder
>    text, leftover agent text or raw code dumps.
> 4. Make the 8 project cards consistent (title length, one-line description, tag) and
>    put the data and business items first on the home page.
> 5. Check every page on a phone and a computer, in dark and light mode.
> 6. Update README.md to list all 8 items and say the site was built with Claude Code on
>    the web (Opus 5.5); make sure AGENT_LOG.md has an entry for every step.
> List what changed, check for private files and placeholder text, merge, and say what
> to check.

### What was changed in the final review

- **Home page order:** college town, Chicago rideshare, Fortune 1000, Planet Fitness, then
  the AI agent article, the MSBA blog post and the two photography items.
- **Cards:** all titles in sentence case. The Fortune 1000 card title was shortened to
  "Fortune 1000 (2021): profit, size and sectors" and its tag changed from "Tableau" (a
  tool) to "Data visualization". The Planet Fitness card description was shortened
  (same facts). The Work intro now mentions writing and photography.
- **Wording fixes (no facts changed):**
  - Chicago rideshare and Fortune 1000 page titles in sentence case, and the matching
    link text on the MSBA page.
  - Fortune 1000: chart caption "profit of the top 20 companies by profit" reworded to
    "the 20 companies with the highest profit".
  - College town: "a broken map basemap" changed to "a broken basemap".
  - Planet Fitness: term line punctuation, and "full-year 2025" in the sources.
  - AI agent article: the course line now gives the full course name, like other pages.
- **Removed:** a leftover HTML comment with instructions for adding cards (now in the
  README instead).
- **README.md:** a table of all eight items, a line saying the site was built with
  Claude Code on the web (Opus 5.5), and how to add a work item.
- **Checks:**
  - All internal links and anchors resolve, all images exist and have alt text, and
    there is no placeholder text. The only code on the site is the one short snippet on
    the Chicago page.
  - The college-town repository exists. The live sites, LinkedIn, the Chicago Data
    Portal and the Planet Fitness sources could not be opened from the build environment
    (its network blocks those sites), so they were left for a manual check.
  - All 10 pages at 320px and 1280px, in both themes: no sideways scrolling, no text
    smaller than 12px, every chart drawn, the phone menu opens, and no errors or
    missing files.
