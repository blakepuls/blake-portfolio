---
title: SportsIQ
summary: SportsIQ runs a sports facility on one system, from bookings, leagues, and tournaments to payments, concessions, and the player's phone.
role: I'm one of a small team of engineers behind it. I work across the whole product, and I take features from the first design through the database, the API, and the screens people use every day.
ongoing: true
thumbnail: /images/projects/sportsiq/calendar-dark.png
thumbnailLight: /images/projects/sportsiq/calendar-light.png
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

It's Saturday at a sports facility. A tournament has two of the courts, a youth league has the turf, and there's a birthday party at 1:30. Someone is at the desk asking if they can rent a court tonight, and a parent wants to know why they got a bill.

A lot of facilities run a day like that on a spreadsheet, a paper calendar, and a few apps that don't talk to each other. SportsIQ replaces all of that with one system for the staff, the players, and everyone in between.

## The calendar

Everything that happens in the building ends up on the calendar at the top of this page. Games, rentals, clinics, parties, and time that's still for sale sit next to each other, with a column for each court or field. When a game goes on the schedule, that court stops being for sale.

It looks simple, and it should. Underneath, a booking can run past midnight, or fall on the night the clocks change, or be made by someone in another time zone. "Saturday at 6" has to mean the same thing on every screen, every invoice, and every reminder.

## Self-service booking

An empty court makes no money, and filling it by phone takes up someone's whole afternoon. So staff draw the hours they want to open on a weekly grid, and players book themselves in.

![Self-service hours for a court. A weekly grid shows weekday mornings, weekday evenings, and weekend evenings, next to a list of the rules behind them](/images/projects/sportsiq/self-service-hours-dark.png)

Those blocks are rules, not a pile of saved time slots. The open times are worked out at the moment someone looks, minus whatever has been booked since. Nobody has to keep a list up to date, and the grid never promises a court that's already gone.

On the other side, a player picks a day, a time, and a length, and sees the full price before they commit. The same portal shows what they owe, when they play next, and what they've booked.

![Booking a court on a phone. A 6 to 8 PM slot is selected, with a button that reads "Book for $180.00"](/images/projects/sportsiq/book-a-court-phone-dark.png) ![The player portal home on a phone, with a balance due, upcoming games, and reservations](/images/projects/sportsiq/portal-home-phone-dark.png)

If the facility needs a signed waiver first, the player signs it and comes back to the time they had picked.

## Registration

Camps, clinics, tryouts, and leagues all start the same way: a lot of parents filling in a form. But every program asks for something different, so organizations design the form themselves. They drag in the questions they need, split them across pages, and add choices that change the price. Then they can preview it and do a test run before any parent sees it.

![The registration form designer, with a palette of question types, a youth soccer form being edited, and a settings panel](/images/projects/sportsiq/form-designer-dark.png)

Parents sign up several kids at once, sign the waiver, and pay in one go. A camp can be split into sessions, each with its own ages, price, and limit, and when one fills up the next family goes on its waitlist.

Once it's open, staff share a link or a QR code and watch it fill. They can move people off the waitlist, sign someone up over the phone, and email everyone who registered.

![The registration page for a summer camp, showing 112 of 140 spots filled, each session's numbers, and the most recent sign-ups](/images/projects/sportsiq/event-registration-dark.png)


## Leagues and tournaments

Plenty of people sign up for a league without a team. Someone has to turn that list into fair teams, usually the week before the season starts. The team builder keeps everyone still waiting on one side and the teams on the other, and directors drag people across until the list is empty.

![The league team builder, with 13 players waiting for a team on the left and six teams on the right, one of them opened to show its roster](/images/projects/sportsiq/league-team-builder-dark.png)

Tournaments squeeze a whole season into a weekend. Each one has its own age groups, divisions, fees, and schedule, and every director has their own idea of how a tie should be broken. They choose the rules, and the standings follow as scores come in.

![Tournament standings for two age divisions, with points, goal difference, and the tiebreak rules shown above the tables](/images/projects/sportsiq/tournament-standings-dark.png)

## Clubs and teams

Clubs run on seasons more than single days. SportsIQ keeps their teams, divisions, rosters, coaches, and games together. Coaches and managers look after their own teams, families see their schedules, and everyone can message each other without swapping phone numbers.

## Payments and the front desk

Everything above ends in a payment, and not everyone pays the same way. Some pay in full, some split it, some pay in installments, and some are sent a link to pay later. It all lands on the same set of invoices, whether it was a camp, a team fee, or an hour on Court 2.

That means the owner can see the whole business at once: what came in, what's still owed, which programs earn the most, and how people pay.

![The invoice dashboard, with revenue and outstanding totals, monthly trends, and breakdowns by category and payment type](/images/projects/sportsiq/invoice-dashboard-dark.png)

The desk needs to know who's coming in today and who hasn't paid. Daily Open is that list, and nothing else.

![The Daily Open report for a Saturday, listing 13 bookings with their times, customers, invoice numbers, and unpaid balances](/images/projects/sportsiq/daily-open-dark.png)

The same desk sells water, hot dogs, and jerseys, so the point of sale is part of SportsIQ too. Its catalog, stock, and gift cards live alongside everything else.

![The point of sale catalog, showing ten products with pictures and prices, including a basketball, a jersey, coffee, and pizza](/images/projects/sportsiq/pos-products-dark.png)

## Staff hours

The people running the building are in SportsIQ too. Staff clock in and out for the facility they're working at, and managers see the hours by day and by person, ready to export for payroll.

![The staff hours report for two weeks, with total hours, a chart of hours per day, and a list of employees](/images/projects/sportsiq/staff-hours-dark.png)

The details matter when it's someone's pay. A shift that runs past midnight stays with the day it started, and a very long one is flagged in case somebody forgot to clock out.

## Websites

Every organization also needs a public website, so they can build that from SportsIQ too. The hard part is giving someone who runs a sports club, not a web agency, a site they can change themselves.

The first version was our own fork of Plasmic, an open-source visual editor. We ran it ourselves and made it part of SportsIQ: our branding, one sign-in, and starter templates for each organization. Staff put their pages together by dragging pieces into place. Pressing publish built the site and put it live, with the progress shown right in the editor and a retry if something failed.

Running a whole website editor is a product of its own, though. Websites have since moved to Duda, a hosted builder. SportsIQ still creates each site from a template, controls who can edit it, and opens the editor without another password. Every new tournament even gets its own website, published automatically when it's created.

## The rest of the platform

Organizations email their members, run reports, and connect their own tools through a public API. Screens in the lobby show what's on next.

Each of those could be its own product, and for many facilities it used to be. The value is in having them together: one set of customers, one schedule, and one place to see who owes what.

*The screenshots use a made-up facility and made-up people.*
