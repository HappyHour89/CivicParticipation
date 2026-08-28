# Plain Terms

Plain Terms translates confusing official documents — immigration forms, tax
forms, court and legal notices — into plain language. It's built for people
without a lawyer or accountant on call: a small written glossary for each
category (useful even without uploading anything), plus a tool that reads an
uploaded page and explains it field by field.

Read the full mission on the [`/about`](/about) page once the app is running.

## Stack

- React + Vite
- React Router
- [Motion](https://motion.dev) for route transitions and layout animation
- [anime.js](https://animejs.com) for the highlighter-sweep annotation reveal
- Tailwind CSS v4

## Getting started

```bash
npm install
npm run dev
```

The upload/annotate flow calls the Anthropic API directly from the browser.
To enable it locally, copy `.env.example` to `.env.local` and set
`VITE_ANTHROPIC_API_KEY`. Without a key, every other page (home, about,
category hubs, glossaries) still works — only the upload flow needs it.

```bash
cp .env.example .env.local
```

Note: because this is a client-only v1 with no backend, the API key ships in
the browser bundle. That's an accepted tradeoff for this prototype — a real
production deployment should proxy the API call through a small server
instead.

## What Plain Terms doesn't do

No accounts, no saved history, no data retention — an uploaded page is used
to generate its explanation and then discarded. It also doesn't give
legal or tax advice about a specific situation; it explains what a document
says, not what to do about it.
