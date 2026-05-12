---
title: Axishop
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
  - tailwindcss
year: "2023"
---
Axishop is a SaaS project built around a Discord bot for game communities. It connects Discord to game servers like Minecraft and CS:GO so communities can run an economy, manage a shop, and handle in-game purchases from one place.

The project includes a customer-facing frontend, the bot, an API, shared packages, deployment tooling, and documentation. I treated it as a full product instead of a single bot command file, which meant spending time on the boring parts too: configuration, database design, deployment, caching, and maintenance.
## Monorepo Design
Axishop is structured as a monorepo with separate packages for the bot, API, frontend, docs, and shared library. Keeping those pieces together made it easier to work across the product without duplicating types or drifting between services.
## Backend Deployment
The bot and internal API are hosted on a DigitalOcean droplet, while the frontend is deployed on Vercel.
## CI/CD
CircleCI handles backend builds and deployment to the DigitalOcean droplet.
## Database and ORM
Postgres is the primary database, with Prisma handling schema management and application queries.
## Caching
Redis is used for caching frequently accessed data and keeping bot interactions responsive.
## Dockerized for Easy Deployment
The backend stack runs with Docker and docker-compose so local setup and server deployment stay consistent.
## Frontend
A Next.js frontend gives customers a place to purchase through Stripe and configure the bot from a dashboard.
## Documentation
The project is documented with Docusaurus so setup, configuration, and product behavior are easier to maintain over time.
