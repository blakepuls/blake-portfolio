---
title: Axishop
summary: A SaaS platform that lets game communities run an in-game store from Discord, built on a bot framework I designed for multi-step, stateful interactions.
role: I designed and built the whole product, from the Discord bot and its framework to the dashboard, API, database, and deployment.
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
  - Docker
year: "2023"
---

Axishop turns a Discord server into a storefront for a game server. Owners connect their Minecraft, CS:GO, Rust, or Arma 3 servers and build shops in a web dashboard. Players earn currency by chatting, working, and playing mini-games, or buy it through Stripe. When a player buys something, the bot sends the right console commands to the game server, and the item shows up in their inventory a few seconds later.

It's a TypeScript monorepo of about 19,000 lines across five packages: a Discord bot, a Next.js dashboard, an Express API, a shared library, and a docs site.

Discord.js gives you events and nothing else. Every click is a fresh event with no memory of the last one, and every handler has to do its own permission checks, cooldowns, and cache bookkeeping. Rather than repeat that in every feature, I wrote a small framework on top of it. Most of this page is about that framework, because it's what made the product possible to build alone.

## Highlights

- **A bot framework.** Features are typed modules discovered at startup. A single dispatcher routes every interaction and enforces cooldowns, wallet locks, and premium checks before any feature code runs.
- **A `useState` hook for Discord.** Multi-step interactions keep typed state in Redis behind a React-style API, with sliding expiry and cleanup callbacks.
- **A no-code item builder.** Server owners write a command template with `{{placeholders}}`. The bot turns it into a Discord form and runs the finished command on the game server.
- **One interface for four game protocols.** Valve RCON, Rust's WebSocket RCON, and BattlEye all sit behind the same `connect / send / disconnect` API.
- **A typed data layer** shared by the bot, API, and dashboard, with a fluent repository and a cache keyed by a single type map.

## The product

### The item builder

Most game-server bots either hard-code their items or make the server owner write code. I wanted owners to be able to sell anything the game's console can do, without code and without changes to the bot.

In the dashboard, an item is a name, a price, and one or more command templates. Each `{{variable}}` in a template gets a prompt for the player to answer:

![The item editor. The command "inventory.giveto {{steamid}} stones 10000" is being edited, with "steamid" mapped to the prompt "What is your steam64 ID?"](/images/projects/axishop/shop.png)

When a player buys the item, the bot reads that schema at runtime and opens a Discord form with one field per prompt. It substitutes the answers into the templates and sends the finished commands over RCON. The same format works for Minecraft `give`, Rust `inventory.giveto`, or anything else the game's console accepts.

An item can run several commands, for example to hand out a kit. The bot then adds Previous and Next buttons, keeps answers as the player moves between commands, and only enables Purchase once every prompt is filled in.

The rest of the economy is set up on the same page: which channels the shop and orders use, the maximum bet for games, and how fast players level up.

![The economy settings page, with a list of shops, shop and order channel pickers, a max bet for games, and an XP multiplier slider](/images/projects/axishop/economy.png)

### The checkout flow

When a player clicks Open Shop, the bot creates a private thread that only they can see and walks them through it:

1. **Pick a shop and an item** from two dropdowns.
2. **Answer the prompts** in a Discord form.
3. **Confirm** on a summary card.
4. **Pay and deliver.** The bot checks the balance again, charges it, connects to the game server, sends every command in parallel, and disconnects. The purchase is logged with the exact commands that ran. If any command fails, the player is told to contact support and their wallet is unlocked.
5. **Manual fallback.** If the shop has no RCON credentials, the purchase becomes an order in a staff-only channel, with the commands ready to run and buttons to complete or refund it.

The private thread keeps public channels clean, and the forms mean the player never leaves Discord. The whole flow is five modules sharing one piece of state, which is where the framework comes in.

## The framework

### Features are files

Every feature is a file ending in `.module.ts`. At startup the bot finds them all, reads every export that has an `execute` function, sorts them into commands, buttons, dropdowns, forms, and events, and registers slash commands with Discord. In development, commands register to a single test server so changes show up instantly. There's no central list to keep in sync: adding a feature means adding a file, and disabling one is a flag.

Each kind of module has its own factory:

```ts
export function createButtonModule<State = unknown>(options: {
  button: Discord.ButtonBuilder;
  state?: State;
  cooldown?: Cooldown;     // e.g. { type: 'gambling', duration: 30_000 }
  balanceLock?: boolean;   // refuse if the user's wallet is locked
  premium?: boolean;       // only on servers with a subscription
  execute: (
    props: BaseExecuteProperties & { state: UseState<ExtractStateData<State>> },
    interaction: Discord.ButtonInteraction,
  ) => Discord.Awaitable<void>;
}): ButtonModule;
```

One detail I like here: the `ButtonBuilder` a module declares is both the UI component and its route. The factory reads the button's `custom_id` and uses it as the module's ID. Any feature that wants to show that button imports the same builder, so the button and its handler can't drift apart.

Event modules are deduplicated as well. If three modules listen for the same Discord event, the bot registers one listener and fans the event out to all three.

### One pipeline for every interaction

Every command, click, dropdown, and form submission goes through the same dispatcher, in this order:

1. **In-flight guard.** If the user is already running this command, refuse. This stops double-submits from impatient clicking.
2. **Route** the interaction to its module by command name or `custom_id`.
3. **Cooldown.** Check the user's cooldown for this category in a Redis hash. Cooldowns are grouped by category, so related commands can share one timer.
4. **Load state** for this user and module (more on this below).
5. **Load context:** the guild's config, the user's record, and an economy object bound to both.
6. **Premium check** against the guild's subscription.
7. **Wallet check.** If the module touches money and the user's wallet is locked, refuse.
8. **Run** the module's `execute`, then set the cooldown. On an error, log it with the full interaction, reply with a friendly message, and clear the in-flight guard.

A feature author writes only the success path. Every cross-cutting rule lives in one place, so it can't be forgotten in one feature and enforced in another.

### State across clicks: a `useState` for Discord

This is the part of Axishop I'm proudest of.

A blackjack hand is several separate interactions: `/blackjack`, then Hit, maybe Double, then Stand. Each arrives as a new event with no memory of the others, and the bot may have restarted in between. The usual approach is to scatter cache reads and writes through every handler, which buries the game logic under bookkeeping. I wanted handlers to read like React components: declare the state once, then just use it.

#### Declaring state

A state is declared once, next to the feature, and shared by every module in that flow:

```ts
export const blackjackState = createState({
  cache: 'blackjack',   // key into the typed cache map
  expires: 5 * 60,      // seconds of inactivity before the game ends

  // Stored form → working form. Rebuild the live Game from its saved snapshot.
  get: async (stored) => ({
    ...stored,
    game: stored.gameState ? Game.loadState(stored.gameState) : undefined,
  }),

  // Working form → stored form. Snapshot the Game back into plain JSON.
  set: async (state) => ({
    guildId: state.guildId,
    channelId: state.channelId,
    messageId: state.messageId,
    bet: state.bet,
    gameState: state.game?.saveState(),
  }),

  // Runs when the TTL lapses: swap the game's buttons for an "expired" notice.
  onExpire: async (state) => { /* edit the original message */ },
});
```

The key idea is that **state has two forms**. The stored form is plain JSON that Redis can hold. The working form is whatever is easiest to program against. `get` and `set` convert between the two, so the conversion lives in exactly one place.

That split pays off differently in each feature:

- **Blackjack** stores a snapshot of the deck and hands, and the handler gets a live `Game` object with methods like `drawCard()`.
- **The shop** stores only IDs and looks up the shop and item through the repository on every click. Dashboard edits clear the cached shops, so if an owner changes a price mid-checkout, the player sees the new price. The balance is stored as a string, because JSON can't hold a `BigInt`, and turned back into a `BigInt` on the way in.

#### Using it

Handlers receive the working form with three methods attached: `set`, `end`, and `getExpires`. The Hit button is just game logic:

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

There are no cache keys, no JSON parsing, and no expiry handling in that code.

#### What happens on each click

When an interaction arrives for a module with state, the dispatcher:

1. Reads the stored form from Redis, keyed by the state's cache name and the user's ID.
2. Resets the TTL, so the timeout is measured from the user's last click, not from when the game started.
3. Registers the state's `onExpire` callback for that key.
4. Runs `get` to build the working form, attaches `set`, `end`, and `getExpires`, and passes it to the handler.

Because state is keyed by user and lives in Redis, two players can run their own games side by side, and a game in progress survives a bot restart.

#### Types that flow end to end

Every cache entry is declared once, in a single `CacheTypes` map in the shared library. `createState` takes a key from that map, and the types follow from there. The stored form comes from the map, the working form is inferred from what `get` returns, and the module factories pull it back out with a conditional type:

```ts
type ExtractStateData<T> = T extends State<any, infer D> ? D : unknown;
```

So inside the Hit handler, `state.game` is a `Game` and `state.bet` is a `number`, with no annotations in the feature code. Rename a field in the stored type and every module that uses it fails to compile.

#### Cleanup on expiry

The TTL also drives cleanup. The cache subscribes to Redis key-expiry notifications and routes each one to the matching `onExpire` callback. When a blackjack game times out, its buttons are replaced with an "expired" notice. When a checkout times out, its private thread is deleted. There's no cron job and no polling, and players never see a button for a game that no longer exists.

There's a catch: Redis expiry events contain only the key, not the value, because the data is already gone when the event fires. So the callback can't look anything up. My answer was a callback registry keyed by `cache:id`, which is refreshed every time the state is touched, so the latest callback is always ready when the key expires.

### A typed cache

The cache sits behind the same `CacheTypes` map. Each entry also declares how it's stored: game and session state go into RedisJSON, while cooldowns and wallet locks are plain Redis hashes, so checking one is a single `HGET` or `HEXISTS`. Callers don't need to know which: `cache.get('blackjack', id)` returns a `BlackjackState`, and passing the wrong shape to `cache.set` is a compile error.

### The economy

Money flows through one `GuildEconomy` class with `reward`, `punish`, and `charge`, each running inside a Prisma transaction. Commands that touch money take a per-user lock in a Redis hash, and the dispatcher refuses other money commands while it's held. Balances are stored as `BigInt`.

Leveling is built into the same path. `GuildEconomy` extends a `LevelProgressionSystem` with a configurable XP curve, level cap, and level-up hook. Every reward pays a bonus scaled by the player's level, checks whether they can level up, and tells them to claim it with `/levelup`. Command authors get all of this by calling `economy.reward()`.

### One interface for four games

Each game speaks a different protocol. Minecraft and CS:GO use Valve RCON, Rust uses RCON over WebSockets, and Arma 3 uses BattlEye. The rest of the code doesn't need to know which one it's talking to:

```ts
const rcon = new RCON("rust");
await rcon.connect({ host, port, password });
await rcon.send('inventory.giveto "Player" rifle.ak 1');
```

Each protocol is one class behind a shared `Game` interface, chosen from a typed map. The dashboard stores only the game's name on the server record. Supporting a new game means adding one class and one map entry, and every existing shop works with it right away.

## The platform

![The dashboard home for a Rust community, with a Discord webhook URL and three connected game servers with live status indicators](/images/projects/axishop/dashboard.png)

- **One shared library.** The bot, API, and dashboard all import the same Prisma client, typed cache, RCON layer, and data helpers. A `getClients()` helper lazily creates each client once and stores it on `globalThis`. The bot asks for a Discord connection, while serverless routes skip it.
- **A fluent repository.** Data access reads like the domain: `guilds(id).users(userId).get()`, `guilds(id).shops(shopId).items(itemId)`, `guilds(id).logs('SHOP').create(...)`. Each step handles caching, so features never decide whether to hit Redis or Postgres.
- **Postgres** stores guilds, users, shops, items, orders, and audit logs. **Redis** holds anything short-lived: state, cooldowns, locks, and cached guild config.
- **Deployment.** The bot and API ship as Docker images built by CircleCI and run behind Caddy, which handles HTTPS. The API uses Helmet and requires an API key on every route except the Stripe webhook, which verifies Stripe's signature instead. The dashboard runs on Vercel. Stripe subscription events mark a guild as premium, which is the flag the dispatcher's premium check reads.
