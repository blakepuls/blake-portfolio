---
title: Axishop
summary: A SaaS platform for game communities that runs on Discord. Players spend earned currency in a shop, and the items arrive on the game server.
thumbnail: /images/projects/axishop.png
sourceCodeLink: https://github.com/username/myproject
blogPostLink: /blog/myproject
private: true
techUsed:
  - TypeScript
  - Node.js
  - React
  - Next.js
  - Postgres
  - Prisma
  - Redis
  - Tailwind CSS
year: "2023"
---

Axishop is a SaaS platform for game communities that runs on Discord. Server owners hook up a Minecraft, CS:GO, Rust, or Arma 3 server, set up shops in Discord, and players spend currency they've earned (from games, work commands, daily rewards, or real money via Stripe) on in-game items. When someone buys something, the bot fires the right RCON commands at the game server and the item shows up.

I built it as a full product instead of just a bot. Most of the engineering effort went into the layers underneath the slash commands.

## How the pieces fit together

The codebase is a Yarn monorepo with five packages. The **discord** bot handles every player-facing interaction. The **api** is an internal Express service that the dashboard and the bot lean on for things one of them can't do alone (sending Discord messages, fulfilling Stripe webhooks). The **web** dashboard is a Next.js app where server owners configure their shops, modules, and Stripe subscription. The **docs** site is Docusaurus. The **lib** package holds everything the others share: the Prisma client, the Redis-backed cache, the RCON layer, types, and the leveling system.

Postgres is the source of truth for guilds, users, shops, items, orders, and logs. Redis carries everything that's per-interaction or hot: session state, cooldowns, balance locks, cached guild lookups. The bot and API run as Docker images on a DigitalOcean droplet behind Caddy; the dashboard is on Vercel. A player in Discord talks to the bot, which reads from Postgres and Redis and pushes commands out to a game server over RCON. A server owner in the dashboard talks to the API, which writes to Postgres and invalidates the relevant Redis keys.

## The module loader

Every Discord feature lives in a file ending in `.module.ts` somewhere under `src/modules/`. On boot, the bot globs them up, type-discriminates each export as `command | button | select | modal | event`, and registers it. There's no central command list to keep in sync; dropping a new file in the right directory is the whole act of adding a feature.

Each module type has its own factory, and the generic signature carries the state type through:

```ts
export function createCommandModule<State = unknown>(options: {
  command: Discord.SlashCommandBuilder;
  state?: State;
  cooldown?: Cooldown;
  balanceLock?: boolean;
  premium?: boolean;
  execute: (
    props: BaseExecuteProperties & { state: UseState<ExtractStateData<State>> },
    interaction: Discord.CommandInteraction,
  ) => Discord.Awaitable<void>;
}): CommandModule;
```

A few cross-cutting concerns live on the module options. `cooldown: { type: 'gambling', duration: 30_000 }` gets enforced by the dispatcher with a Redis hash. `balanceLock: true` makes the dispatcher reject other commands that would touch the same user's wallet until this one finishes. `premium: true` blocks the command on servers without an active subscription. The `execute` body only runs once those checks pass, which means a feature author writes the happy path and gets all of that behavior for free.

Event modules are deduped on registration: one Discord listener per event name, fanning out to every module that subscribed.

## A useState hook for Discord interactions

A blackjack hand spans `/blackjack`, then a Hit button, then maybe a Double, then a Stand. They all share one game. Most bots end up doing cache reads and writes scattered across each handler, which gets messy fast, so I built something closer to React's `useState`.

Each interaction module declares its state once: a cache key, a TTL, optional `get`/`set` serializers, and an optional `onExpire` callback. When an interaction comes in, the dispatcher pulls that state out of Redis and hands the handler an object with `.set()`, `.end()`, and `.getExpires()` already attached. The handler reads and writes it like a normal object:

```ts
export const blackjackHit = createButtonModule({
  button: blackjackHitButton,
  state: blackjackState,
  execute: async ({ state, economy }, interaction) => {
    state.game.drawCard(interaction.user.id);

    const points = calculatePoints(
      state.game.getPlayer(interaction.user.id).getHand(),
    );
    if (points > 21) {
      await economy.punish({ money: state.bet });
      return state.end();
    }

    await state.set(state);
  },
});
```

The handler never touches Redis directly. Things that don't serialize cleanly (like the live `Game` instance with its shuffled deck) go through the user-supplied `get`/`set` hooks, so the deck round-trips through `Game.saveState()` and `Game.loadState()` without leaking serialization concerns into the gameplay code. A side effect of this design: any interaction can be resumed after a Discord client refresh, because the state lives in Redis, not in the running process.

## Cleanup via Redis keyspace events

State TTLs do double duty as cleanup triggers. The cache layer subscribes to `__keyevent@0__:expired` and routes expirations through a callback registry. When a blackjack game expires, its `onExpire` fires, grabs the original Discord message, and swaps the buttons out for an "expired" notice. When a shop checkout expires, its thread gets deleted and the user's balance lock is released. No cron job, no polling. Players never see a stale "Hit" button on a game that's already been forgotten.

## Race-safe economy

Two commands can race for the same coins, and only one of them should win. `GuildEconomy.reward()` and `punish()` run inside Prisma `$transaction`s. The Redis-backed `balanceLock` prevents other commands from running against the same user mid-flight. There's also an in-process `ongoingCommands` set that stops users from spamming the same slash command before the previous one has replied. Balances are `BigInt` from the schema all the way through the embeds, after I once watched a high-roller's wallet wrap around `Int32`.

`LevelProgressionSystem` is its own class with a configurable XP curve, level cap, milestone bonuses, and an `onLevelUp` callback. `GuildEconomy` extends it, so every reward also checks whether the user just leveled up and surfaces a "Level up available, use /levelup" hint without the command author having to think about it. Players have to claim the level-up themselves with `/levelup`, which is a deliberate UX choice: it puts the milestone in their hands instead of firing a noisy auto-announcement on every reward.

## RCON, four games, one interface

CS:GO and Minecraft use Valve's RCON. Rust uses WebRCON over WebSockets. Arma 3 uses BattlEye. The bot doesn't care about any of this.

```ts
const rcon = new RCON("rust");
await rcon.connect({ host, port, password });
await rcon.send('inventory.giveto "Player" rifle.ak 1');
```

There's a `Game` interface with `connect / send / disconnect`, and one implementation per protocol behind it. The dashboard's shop editor doesn't need to know either; it just stores a game name on the server record. Adding a new game is one file plus an entry in a map, and every existing shop UI works against it on day one.

## Parametric RCON commands: from dashboard to player form

This is the piece that turns the bot into a real product. Most game-server bots either ship hard-coded item commands or require the server owner to write code. I wanted server owners to be able to wire up any RCON-driven action, with any number of player inputs, without touching the bot.

In the dashboard, an item is just a name, a price, and one or more command templates with `{{variable}}` placeholders, plus a list of prompt strings for each variable:

```
Command:  give {{player}} {{rifle_id}} {{amount}}
Prompts:  ["Your in-game username", "Which rifle?", "How many?"]
```

The bot reads that schema at runtime. When a player buys the item, the bot opens a Discord modal with one text input per prompt, validates that every prompt across every command has an answer, substitutes the answers back into the templates, and fires the result over RCON. The server owner never writes a parser. The player never leaves Discord. The same template format works for Minecraft `give`, CS:GO `mp_give`, Rust `inventory.giveto`, or anything else the game's RCON understands.

Items can have multiple commands (handing out a kit, for example), in which case the bot adds Prev/Next buttons and gates the final Purchase button until every prompt across every command is filled. Answers persist into shop state as the player navigates, so going back and forth doesn't lose work.

## The shop checkout flow

The configured items drive the player-facing flow. The UX choices here were deliberate.

When a player clicks "Open Shop" in a public channel, the bot creates a private Discord thread, adds only that player, and walks them through:

1. **Pick a shop and an item.** Two select menus. State captures the user's balance at session start, so the price check at the end is honest.
2. **Fill out the prompts.** A Discord modal opens with the inputs described above. Multi-command items show Prev/Next; Submit stays disabled until every required prompt across every command has an answer.
3. **Confirm.** A summary embed and a final Purchase button.
4. **Charge and execute.** `economy.charge()` deducts the price inside a Prisma transaction. The bot opens an RCON connection, fires the substituted commands in parallel with `Promise.allSettled`, and disconnects. Success logs a `SHOP / PURCHASE` entry with the literal commands run. A partial failure surfaces a "contact support" message and the user's balance lock is released so they can try again.
5. **Manual fallback.** If the shop wasn't configured with RCON credentials, the purchase turns into an order in a staff-only channel with the item details and the literal commands queued, plus Complete and Refund buttons for staff to act on.

The private-thread choice keeps public channels clean and makes the conversation feel personal. The modal-based prompts keep the player inside Discord (no browser handoff for "go finish your purchase on a webpage"). The balance lock and `BigInt` math mean someone trying to race a refund against another purchase can't end up with a negative balance or a stuck wallet.

## Shared clients across the monorepo

Discord, Prisma, and Redis clients are managed by a single `getClients()` helper that lazy-creates singletons on `globalThis`. The API opts in to the Discord client; serverless contexts skip it; a CLI script can use just Prisma. Each service asks for what it needs and doesn't have to know how to set up the others.

Above that sits a fluent repository: `guilds(guildId).users(userId).update({ balance })`, `guilds(guildId).shops(shopId).items(itemId)`, `guilds(guildId).logs('SHOP').create(...)`. Each chain returns a scoped helper that handles caching, validation, and any premium gating that applies. Reads go through the cache layer with a typed `CacheTypes` map, so `cache.get('blackjack', id)` returns `BlackjackState` instead of `unknown`.

## Monorepo and deployment

TypeScript path aliases (`@lib/...`, `@config`, `@/...`) keep imports tidy across the five-workspace seam. The bot and API ship as Docker images. CircleCI builds them, the droplet pulls them, and Caddy fronts the API with automatic HTTPS and HSTS. Express runs Helmet's CSP and an API-key check on every route except the Stripe webhook, which is signature-verified instead. The Next.js dashboard deploys to Vercel and talks to the droplet over that gated surface. Stripe's `customer.subscription` events flip a `premiumUserId` on the guild record, which is what the bot reads to unlock premium-only commands.
