---
title: Portfolio
summary: This site. The cubes are live three.js, and every project and writeup is a markdown file.
thumbnail: /images/projects/portfolio-hero-dark.png
thumbnailLight: /images/projects/portfolio-hero-light.png
sourceCodeLink: https://github.com/blakepuls/blake-portfolio
private: false
techUsed:
  - TypeScript
  - React
  - Next.js
  - three.js
  - Tailwind CSS
year: "2023"
---

This is the site you're on now. It holds my projects, my HackTheBox writeups and my resume, and it's built with Next.js, React and Tailwind CSS.

## The cubes

The cubes on the homepage are drawn live with three.js. Each visit puts them in new random spots, and any that would overlap another cube are left out. Half drift up and half drift down, and when one leaves the top or bottom it comes back in from the other side. Once you scroll past them, they stop rendering.

On larger screens, they also show through the header as a soft glow. After every frame, the strip of cubes behind the header is copied onto a small canvas inside it and blurred. The copy is a quarter of the size, which the blur hides.

## Opening a project

Clicking a card on the homepage opens the project in place. Its content is already on the page, so there's nothing to load, and in browsers that support view transitions the title moves from the card to the top of the page.

The URL changes too, so every project and writeup still has its own link, and reloading gives you the full page. Going back returns you to the card you clicked. The site sets the scroll position for that itself, because the browser would do it before the homepage is showing again.

## Markdown files

Every project and writeup is one markdown file. The details at the top fill in the card, and the headings become the list of links beside the page. Adding a project means adding a file.

Screenshots can come in pairs, one dark and one light, and the site shows the one that matches your theme.
