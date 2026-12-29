# HarvestCart

A grocery store demo with a daily rate board for vegetables and staples.
This is a full-stack portfolio project, not a real shop.

**Status:** early prototype (HTML, CSS, JavaScript and JSON)

## Features

**Working now**
- Product rate board loaded from JSON

**Planned**
- Category filters and search
- Cart that survives a page refresh
- WhatsApp checkout
- Order storage with server-side totals
- Sales dashboard and demand forecast on synthetic data

## Tech stack

| Layer | Now | Planned |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | React (Vite), Tailwind CSS |
| Backend | None | Python, FastAPI |
| Database | JSON file | SQLite, then PostgreSQL |
| Hosting | Local | Vercel, Render, Neon |

## Run locally
1. Clone the repository.
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

## Workflow
![Planned app flow and build process](docs/workflow.png)

## Roadmap
- [ ] 0. Plan: scope, wireframes, data model
- [ ] 1. UI: product list in React, first deploy
- [ ] 2. State: filters, search, cart
- [ ] 3. Database: products, orders, order items
- [ ] 4. API: endpoints, validation, deploy
- [ ] 5. Connect: frontend to API, WhatsApp checkout
- [ ] 6. Harden: dashboard protection, final checks
- [ ] 7. Data: sales dashboard and demand forecast

## Out of scope for version 1
Online payments, customer accounts and delivery tracking.

## How I work
One branch per feature, small commits, and a pull request before merging to `main`.
I use an AI mentor for planning, review and debugging.