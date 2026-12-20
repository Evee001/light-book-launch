# LIGHT — Book Launch Website

Event site for the launch of **LIGHT: Finding Your Identity, Purpose & Place in God** by Deborah Oladeji (Coach Dee).
30 December 2026 · Kapital Klub, Asokoro, Abuja · Red carpet 1pm · Main event 2pm.

**Stack:** React 19 · Vite · Bootstrap 5 + React-Bootstrap · React Router (hash routes) · self-hosted Google Fonts via Fontsource.

## Run it locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit the event details
Everything lives in **`src/config.js`**. Anything starting with `TODO` shows on the site as a yellow striped
"to be confirmed" tag, so missing info is easy to spot. Fill in:

- `contact.whatsapp` — (set to 08118662569) RSVP WhatsApp number (digits only, e.g. `2348012345678`). The RSVP form opens WhatsApp with a pre-filled message.
  Or set `contact.rsvpUrl` to a Google Form / Tally / Luma link to use that instead.
- `purchase.link` — Selar purchase link (set)
- `event.end` and the programme times after 2pm

## Background music
Drop an mp3 at `public/audio/theme.mp3`. The music button appears automatically and starts when the guest opens the envelope.

## Deploy to Vercel
1. Push this folder to a GitHub repo, then "Add New → Project" on vercel.com and import it
   (framework preset: **Vite**, build `npm run build`, output `dist`). Or run `npx vercel` in this folder.
2. `vercel.json` is already included.

## Pages
- **Invite** — envelope intro, invitation card, live countdown, about, teaser video, flyer carousel
- **Programme** — order of the day, venue, add-to-calendar (Google / .ics)
- **The Book** — blurb, three movements, contents, key messages, buy
- **Author** — Coach Dee's bio
- **Details** — RSVP, map & directions, FAQ / contact, sponsorship account (also on Invite; edit `sponsorship` in config)
