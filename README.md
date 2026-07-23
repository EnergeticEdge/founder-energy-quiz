# The Founder Energy Quiz

A lead-generation diagnostic for The Energetic Edge. Single-page quiz (landing page, 16 questions, name/email capture, four result States) backed by a minimal Express server that forwards subscribers to Beehiiv.

## Project structure

- `public/index.html` — the entire frontend: landing page, quiz, capture form and result pages (inline CSS/JS, no build step).
- `server.js` — Express server that serves the static frontend and exposes `POST /api/subscribe`.
- `.env.example` — required environment variables.

## Local development

```bash
npm install
cp .env.example .env   # then fill in your Beehiiv credentials
npm start
```

Visit `http://localhost:3000`.

Requires Node 18+ (uses the built-in `fetch`).

## Environment variables

- `BEEHIIV_API_KEY` — Beehiiv API key (Bearer token).
- `BEEHIIV_PUBLICATION_ID` — the Beehiiv publication ID to subscribe people to.

If these are missing, or the request to Beehiiv fails, `/api/subscribe` logs the error server-side and returns an error status. The frontend never waits on this response, so the quiz result is never blocked.

## Beehiiv setup (done separately, not by this code)

In Beehiiv, create two custom fields: `first_name` and `quiz_state` (values: `fog`, `frantic`, `blocked`, `edge`). Build four automations triggered on `quiz_state` to send the relevant email sequence.

## Deploying on Railway

1. Push this repository to GitHub.
2. In Railway, create a new project and choose "Deploy from GitHub repo", selecting this repo.
3. Railway auto-detects Node and runs `npm install` then `npm start`.
4. In the Railway project's Variables tab, add `BEEHIIV_API_KEY` and `BEEHIIV_PUBLICATION_ID`.
5. Railway assigns a public URL automatically (or attach your own domain under Settings → Networking).
6. Every push to the connected branch redeploys automatically.

## Editing copy

Questions, answers, State copy and links all live in the `<script>` block at the bottom of `public/index.html` in the `QUESTIONS` and `STATE_CONTENT` objects, plus the `BOOKING_URL` constant near the top of the script.

## Before going live

- Add the real logo file to `public/assets/logo.png` (or `.svg`), then uncomment the `.logo-tile` markup in the header and footer (currently commented out, wordmark-only in the meantime).
- Add the four state videos into the result-page video slots (`<!-- VSL: state video embed -->` in `renderResult`) and they'll appear directly above the booking CTA.
- Add a 1200x630 `og:image` for link previews, then uncomment the `og:image` meta tag in `<head>`.
- In Beehiiv, create the `first_name` and `quiz_state` custom fields and the four state automations.
- Enable the testimonials section on the landing page once real quotes exist (currently commented out).
