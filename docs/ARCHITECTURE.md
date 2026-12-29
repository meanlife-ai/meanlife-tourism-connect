# Architecture

![Architecture](architecture.svg)

## The parts

| Part | Role |
|---|---|
| Research files (JSON) | One record per house, agency and tour. Each keeps its source page and the date it was read |
| SQLite database | Houses, tours, contacts, results and an audit log |
| FastAPI server | Checks inputs, compares tours with houses, prepares texts, records results |
| Web interface | Plain HTML, CSS and JavaScript, in French and English, for desktop and phone |
| Launcher | Starts the app, picks a free port and never stops another program |

## Main decisions

- **Local first.** The app listens only on the computer it runs on.
- **Reasons, not a black box.** A match shows why it scored well and which facts are missing. The exact scoring rules are private.
- **Facts and guesses stay apart.** Each value is marked as read, deduced, estimated or simulated.
- **No send button.** There is no route in the server that sends an email or a message.
- **Approval first.** Editing an approved text cancels its approval.
- **Real results start at zero.** A booking needs a proof before it counts.

## Checks

Automated tests cover the calculations, the input checks, the approval rules and data upgrades. Browser checks open the pages in both languages and at phone width, and look for errors and overflow.

## Public demo

The [live demo](https://meanlife-ai.github.io/meanlife-tourism-connect/demo/) is a static page on GitHub Pages. It uses two simple rules on invented data. It loads nothing from outside, stores nothing and sends nothing.

## Limits

One user on one computer. No user accounts and no online version. Research needs a person to refresh it. The match score has not yet been tested against real sales.
