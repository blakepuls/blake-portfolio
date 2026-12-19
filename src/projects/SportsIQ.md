---
title: SportsIQ
summary: Clubs, leagues, and facilities use SportsIQ to take registrations, run competitions, and book their courts and fields.
role: I'm on the engineering team, building features from the database up to the screens people use every day.
ongoing: true
thumbnail: /images/projects/sportsiq/admin-dashboard-calendar.png
sourceCodeLink: https://github.com/username/myproject
blogPostLink: /blog/myproject
private: true
techUsed:
  - C#
  - .NET
  - SQL Server
  - TypeScript
  - React
  - Next.js
  - Azure
  - Docker
  - Playwright
year: "2024"
---

SportsIQ is a sports management platform for clubs, leagues, and facilities. Organizations use it to take registrations and payments, run leagues and tournaments, and book and schedule facilities. I joined the engineering team in mid-2024 and have worked across the whole stack since: the .NET APIs, the web apps, the database, and the delivery pipelines. I'm the author of roughly a third of the commits in the monorepo.

## How it's built

The system is a monorepo of several services and apps:

- **Three .NET APIs** (Management, Leagues, and a Public data API), plus Azure Functions for notifications and messaging, all on SQL Server.
- **Four web apps** that share a UI package: an admin dashboard for organizations, a league management app, a player registration portal, and an operations app for facility staff.
- **Infrastructure and operations code** for containers, observability, and deploys, living alongside the product code.

## What I've built

I tend to get the work that cuts across layers, where a rule has to hold in the database, the API, and the UI at once.

**Facility waivers and contracts.** A customer organization can't be invited, and a renter can't pay, until the right waiver is signed. I built the shared check, the refusal shape the APIs return, and a "Sign now" component the apps drop in wherever that refusal can happen, so the rule lives in one place instead of being re-implemented per screen. It also covers the awkward edge cases, like links that were already sent before the rule existed and payers who aren't the renter.

**Bookings and scheduling.** I worked on timeslots, schedule blocks, and play-area pricing. That includes bookings that run past midnight, a date and time model for the block form, scheduled rates that apply to timeslots, and a CSV import for existing bookings. Dates and time zones are where scheduling software quietly goes wrong, so a lot of this work was about boundaries, such as an event staying open through its last day and a facility move rechecking competition days.

Staff see everything on one calendar, with filters by facility and play area:

![Admin dashboard in week view, showing a calendar of bookings across several courts and a turf field](/images/projects/sportsiq/admin-dashboard-calendar.png)

Self-service booking lets players reserve time themselves. Staff define the bookable hours as rules on a weekly grid, each with its own booking lengths, rates, and advance-booking window:

![Admin self-service hours editor for a court, with a weekly grid of colour-coded rules and a rule list](/images/projects/sportsiq/self-service-hours-admin.png)

Players then pick a day, a space, a start time, and a length, and see the exact price before they commit:

![Player portal "Book a space" page with a calendar, available start times, a length picker, and a price preview](/images/projects/sportsiq/self-service-timeslot-wizard.png)

**Leagues and tournaments.** Team join links, player invites, divisions, a granular tournament builder, and a portal team page with a waiver step at join and a roster view for directors. Entry fees are charged per accepted team, and a registrant who names another manager gets them listed as a second manager.

**Registration and payments.** Family and household registration, with members, a split-payment prompt, and discounts that survive the payment page remounting, plus payment flows for scheduled and pay-later bookings. Organizations build their own registration forms in a visual designer, with pages, field types, and a preview mode:

![Registration form designer for a youth soccer registration, with a field palette and a multi-page form](/images/projects/sportsiq/registration-builder.png)

**Public API.** I designed the contract for the Public data API and built its delivery pipeline, including verifying the image it ships.

**Frontend platform work.** A generic setup-wizard kit for guided setups, a show-once "What's new" backed by the APIs, and rebuilds of core Management screens like the user portal and the organization picker.

## Quality and delivery

The repository enforces its own standards. Pull requests are gated by a build-validation policy that diffs the change and runs only the stages for the areas it touches: .NET build, unit and integration tests with coverage thresholds, and for the frontend a full chain of formatting, lint, type-check, unit tests, mocked end-to-end tests with Playwright, and a build of every app. Gates expire when `main` moves, so the commit that merges is the commit that was tested.
