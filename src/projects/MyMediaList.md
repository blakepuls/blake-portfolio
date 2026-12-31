---
title: MyMediaList
summary: Track what you watch and read, then drag your favorites into ranked tiers.
thumbnail: /images/projects/mymedialist/rankings-dark.webp
thumbnailLight: /images/projects/mymedialist/rankings-light.webp
sourceCodeLink: https://github.com/blakepuls/my-media-list
private: false
techUsed:
  - Next.js
  - React
  - TypeScript
  - Supabase
  - Tailwind CSS
year: "2023"
---

MyMediaList keeps track of the movies, shows, anime, and manga you're watching or reading, and lets you rank them on a tier list. Everyone gets a profile with a watchlist, a readlist for manga, and their rankings.

## Tiers and scores

A score out of ten doesn't always say which of two favorites you like more. Here, every title gets a tier from S to E as well as a score, and its place within the tier counts too. If you change your mind, you drag the card somewhere else.

The drag and drop uses dnd-kit. Cards shift out of the way as you move one over them, including when it crosses into another tier. The new order saves about three seconds after your last change, so rearranging a whole tier is one write to the database instead of one for every drop.

Each card also shows how far through you are and how many times you've seen it. You set all of that in one window, with scores in quarter points.

![Editing Fallout. A small window has sliders for progress and rating, a tier button set to A, a watch count, and buttons to drop it, move it to the watchlist, or complete it](/images/projects/mymedialist/edit-ranking-dark.webp)

## Watchlist and readlist

Both lists have three groups: what you're on now, what's next, and what you dropped. You can drag titles between them or use the buttons that appear when you hover over a cover. When you finish something, it comes off the list and its ranking stays.

![The watchlist, with Fallout, Severance, and The Sopranos in progress and seven more titles waiting underneath](/images/projects/mymedialist/watchlist-dark.webp)

Anyone can open your profile, but the cards only move for you.

## Search

Movies and shows come from TMDB, and manga comes from AniList. One search checks both through the Consumet API and puts the results on one page. You can rank a title or add it to a list from there, and anything already on your list has a remove button instead.

![Search results for "The", showing two rows of movie and show posters with their years and ratings](/images/projects/mymedialist/search-dark.webp)

The first time anyone adds or ranks a title, the app saves its name, artwork, release date, and rating in its own database. After that, everyone's lists point to the same saved copy, so opening a profile doesn't need another trip to TMDB or AniList.

## Accounts

Supabase handles the database and sign-in, with either Google or an email and password. The profile picture you upload is stored there too.

The code is [on GitHub](https://github.com/blakepuls/my-media-list).

*The screenshots use a sample account.*
