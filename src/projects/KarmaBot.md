---
title: Karma Bot
summary: A Discord bot that verified members, tracked VIP, and listed live game servers for a network of over 8,000 players.
thumbnail: /images/projects/karma-gaming/karma-logo-dark.png
thumbnailLight: /images/projects/karma-gaming/karma-logo-light.png
sourceCodeLink: https://github.com/blakepuls/karma-bot
private: false
techUsed:
  - TypeScript
  - Node.js
  - Postgres
  - Prisma
year: "2021"
---

I built Karma Bot for [Karma Gaming](https://karma-gaming.net/), a gaming network with over 8,000 players. It checked new members, kept track of who had VIP, and showed what was happening on the game servers.

The original was JavaScript and MySQL. In 2026 I rebuilt it in TypeScript on a smaller version of the framework I wrote for [Axishop](/projects/axishop), and that's the version described here.

## Verifying members

New members press a button and get a link to a captcha that only they can see. The link has a random key in it and lasts three minutes. The captcha page and the bot share a database, so when someone finishes, the page marks their row and the bot gives them the role a few seconds later.

Accounts more than 30 days old skip the captcha. Anyone who leaves and comes back with a newer account has to do it again.

The captcha page also saves a hash of the visitor's IP address. If it matches another member's, the bot sends staff a list of the accounts and how old each one is.

The original started a separate timer for every person verifying, so a restart lost track of anyone partway through. Now a single loop reads the pending requests from the database, and a restart doesn't matter.

## VIP

Staff give someone VIP with `/vip add`, and the bot shows the end date and asks them to confirm. It messages the member a day before their VIP runs out. When the time is up, it takes the role away and tells staff.

`/permissions` sets which staff groups can use commands like that one.

## The server board

The bot keeps one Discord message listing 14 servers. For the six Counter-Strike 2 servers it can query, it shows the current map and how many people are on.

Every ten seconds it moves to the next server in the list, queries it and edits the message, so it never hits them all at once. If a server doesn't answer, the board keeps the last result it had.

`/populate` helps fill an empty server by pinging a role to come and play. Each role has its own cooldown, 15 minutes by default, so nobody can spam it. The bot also posts new alerts from Karma's forum in Discord.
