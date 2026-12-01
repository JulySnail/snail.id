# snail.id

Personal site for Matilda Snail, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serves the built site
```

## Adding a project

Projects live in `src/content/projects/`, one markdown file each:

```md
---
title: Bird feeder cam
order: 1                     # position on the homepage; the lowest is featured
summary: One line for the card and page description.
parts: XIAO ESP32S3 · PIR · Solar
drawing: bird-feeder         # line drawing in src/components/drawings/
draft: false                 # true = card shows, but doesn't link to a page yet
status: In progress          # optional, shown on the project page
specs:                       # optional spec sheet on the project page
  - label: Board
    value: "Seeed XIAO ESP32S3 Sense"   # quote values that contain commas
cover: ./bird-feeder.jpg     # optional photo for the project page
coverAlt: The feeder on the balcony
---

The write-up, in markdown.
```

A new drawing goes in `src/components/drawings/` as its own `.astro` file, gets
added to `drawings/index.ts`, and its name added to the `drawing` list in
`src/content.config.ts`. Keep one red accent (`var(--red)`) per drawing.

Published projects get a page at `/projects/<file-name>/`.
