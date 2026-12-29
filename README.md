# MEANLIFE AI Tourism Connect

**Helps small Moroccan guesthouses find travel agencies whose tours already stop in their town.**

[![Try Live Demo](docs/try-live-demo.svg)](https://meanlife-ai.github.io/meanlife-tourism-connect/demo/)

[Version française](README.fr.md) · [Architecture](docs/ARCHITECTURE.md) · [Case study](docs/CASE_STUDY.md)

> **Status: business validation.** The app works as a local prototype. There are no clients, partners, bookings or revenue yet. Outreach is planned from 4 January 2027. A pilot starts only after a written agreement.

![Openings page with fictional data](screenshots/04-openings.webp)

*Real app screen. Every house, agency, town and figure is fictional.*

## The problem

Many small riads and guesthouses depend on booking platforms and word of mouth. Foreign agencies publish tours with stops, hotels and dates, but few owners have time to study them. Many houses also have simple gaps: a website that is hard to book from, an incomplete Google listing, or nothing ready for groups.

The open question is whether owners will pay to have this fixed.

## Features

| Feature | What it does |
|---|---|
| Tour library | Keeps stops, named hotels, group sizes, dates and the source page |
| Matching | Compares each stop with a house, and shows the reasons and missing facts |
| Openings | Finds stops with no named hotel, or tours that need the same hotel on the same night |
| Letters and action plan | Prepares drafts for a person to check |
| Results tracking | Counts real contacts, replies and bookings, starting at zero |
| Two languages | French and English, on desktop and phone |

The app has no function that sends a message. A person approves each text and makes each contact.

## Try the demo

**[Open the live demo](https://meanlife-ai.github.io/meanlife-tourism-connect/demo/)**. It runs in your browser with invented data only, stores nothing and sends nothing.

To run it on your own computer:

```
python -m http.server 8000
```

Run this in the repository folder, then open `http://localhost:8000/demo/`. If port 8000 is busy, use another number.

## Architecture

![Architecture](docs/architecture.svg)

Python, FastAPI, SQLite and plain JavaScript, on one computer. See [Architecture](docs/ARCHITECTURE.md) for the design decisions and limits.

## Business model being tested

1. **Free pilot.** Thirty days from the written agreement, a fixed number of hours, and one precise problem found on the house’s own website.
2. **The owner’s figure first.** The owner says what solving the problem is worth before any price is discussed.
3. **Monthly service.** Three levels, from the basics (listing, posts, direct offer) to several markets and group requests.
4. **No commission** on bookings, and no guaranteed result.

This is a hypothesis. It continues only if owners can put a figure on their problem and at least one agrees to pay. Prices are not public.

## Four labels keep the facts honest

| Label | Needs |
|---|---|
| **Verified** | A source and the date it was read |
| **Hypothesis** | What would confirm it |
| **Simulation** | Its assumptions |
| **Actual result** | A proof, such as a signed document or a booking record |

Estimates and actual results are never added together.

## Screenshots

| Market | Establishments |
|---|---|
| ![Market page](screenshots/01-market.webp) | ![Establishments page](screenshots/02-establishments.webp) |

| Agency tours | Phone |
|---|---|
| ![Agency tours page](screenshots/03-agency-tours.webp) | <img src="screenshots/05-mobile.webp" alt="Openings page on a phone" width="260"> |

## What stays private

The application code, scoring rules, research data, contacts and commercial terms are not in this repository.

## Tests

The private app passed 86 automated tests on 29 December 2026. This repository has its own checks for the demo data, links, contacts and keys:

```
python -m unittest discover tests
```

## Next steps

- [x] Research from public sources
- [x] Working prototype
- [x] Offer and pilot limits defined
- [ ] Pilot agreement checked by a lawyer
- [ ] Invoicing and tax status checked by an accountant
- [ ] First calls to guesthouses, planned from 4 January 2027
- [ ] First 30-day pilot, after a written agreement
- [ ] Decision: continue, change or stop

## Author

Rida Azzakhmam, [MEANLIFE AI](https://meanlife-ai.github.io/). Built with Claude Code as AI coding assistant. All rights reserved: see [LICENSE.md](LICENSE.md).
