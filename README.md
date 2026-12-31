# blakepuls.dev

My portfolio: projects, HackTheBox writeups and my resume. It's live at [blakepuls.dev](https://www.blakepuls.dev/).

<picture>
  <source media="(prefers-color-scheme: light)" srcset="public/images/projects/portfolio-hero-light.png">
  <img alt="The homepage, with an introduction on the left and purple cubes floating on the right" src="public/images/projects/portfolio-hero-dark.png">
</picture>

It's built with Next.js, React, TypeScript, Tailwind CSS and three.js.

## How it works

- **The cubes** are drawn live with three.js, in new positions on every visit. They stop rendering when you scroll past them. The code is in [`FloatingCubes`](src/components/FloatingCubes).
- **Projects and writeups** are markdown files in [`src/projects`](src/projects) and [`src/writeups`](src/writeups). Adding a file adds its card and its page.
- **Opening one from the homepage** happens in place, without loading a new page. The URL still changes, so links and the back button work. That's in [`Showcase`](src/components/Showcase/index.tsx).

There's more detail on [the site's own project page](https://www.blakepuls.dev/projects/portfolio).

## Running it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## Adding a project

Create a markdown file in `src/projects`. The file name becomes the URL.

```md
---
title: My project
summary: One line for the card.
thumbnail: /images/projects/my-project-dark.png
thumbnailLight: /images/projects/my-project-light.png
sourceCodeLink: https://github.com/me/my-project
techUsed:
  - TypeScript
year: "2026"
---

The page goes here.
```

`thumbnailLight` is optional, and is shown in light mode. Set `private: true` to hide the source link. In the page itself, an image ending in `-dark` is swapped for the one ending in `-light` when there is one.
