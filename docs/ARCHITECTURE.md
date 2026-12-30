---
meta:
  contentType: Reference
contentPlan:
  overview: Application boundaries, routes, limits, and security controls
  goal: Explain how the portfolio application is organized
  audience: Contributors changing portfolio code or integrations
  sections: Page composition, directories, routes, request limits, and security
  openQuestions: []
---

# Understand the portfolio architecture

The website uses the Next.js App Router for a portfolio homepage, project pages, and server-side application programming interface (API) routes. This reference identifies the main ownership boundaries and request handlers.

## Page composition

The site has three page routes:

| Route              | File                                                                      | Content                                                                         |
| ------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `/`                | [`src/app/page.tsx`](../src/app/page.tsx)                                 | Homepage sections, listed below                                                 |
| `/projects`        | [`src/app/projects/page.tsx`](../src/app/projects/page.tsx)               | A card for every published project                                              |
| `/projects/[slug]` | [`src/app/projects/[slug]/page.tsx`](../src/app/projects/[slug]/page.tsx) | Overview, links, and tech stack, plus the case study for projects that have one |

Project pages are statically generated from the published entries in [`src/data/projects.ts`](../src/data/projects.ts), and unknown or unpublished slugs return 404. Optional case-study text goes in `src/data/case-studies/`.

### Homepage

[`src/app/page.tsx`](../src/app/page.tsx) composes the section components. Each section owns its animation because the page has no motion wrapper.

`Projects` and `Education` are client components that render Motion reveals and modals. The homepage passes `Projects` a list from `listProjectSummaries()`, which keeps case-study text out of the client bundle. `Experience` and `Hero` delegate interactive behavior to client islands. `Experience` wraps its cards in `ScrollReveal` and `ScrollRevealItem`. `Hero` renders `RotatingRoleTitle` and `HeroActions`. `Skills`, `About`, and `Footer` ship no client JavaScript.

The homepage renders sections in this order:

1. Hero
2. Projects
3. Experience
4. Skills (primary stack, domains, and full badge list)
5. Education
6. About

`Navigation` appears before the main content, and `Footer` appears after it. [`src/app/layout.tsx`](../src/app/layout.tsx) owns the metadata and social cards, the Be Vietnam Pro and Source Sans 3 font loaders, the skip-to-content link, the theme provider, `FloatingActions` (the AI assistant plus the mobile scroll-to-top action), Vercel Analytics, and Speed Insights around every page. Interactive overlays (project and education modals, resume gate, and the AI assistant) use [`useDialog`](../src/hooks/useDialog.ts) for Escape handling, focus trapping, and body scroll lock.

## Directories

The source tree separates routes, presentation, content, and shared application logic:

| Path               | Responsibility                                                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/`         | App Router entry points, layout, and API routes                                                                                                                                             |
| `src/components/`  | UI section and widget components                                                                                                                                                            |
| `src/data/`        | Typed content separated from presentation                                                                                                                                                   |
| `src/lib/`         | Shared utilities for AI context assembly, animation variants, Apple Music, date sorting, Gemini, rate limiting, origin and client-IP guards, resume gate events, resume tokens, and Spotify |
| `src/hooks/`       | Reusable React hooks: `useDialog` and `useScrollThreshold`                                                                                                                                  |
| `public/`          | Images, icons, and the web manifest                                                                                                                                                         |
| `src/**/*.test.ts` | Bun unit tests, colocated with the code they cover                                                                                                                                          |
| `e2e/`             | Playwright end-to-end tests                                                                                                                                                                 |
| `scripts/`         | Repository maintenance scripts, including README skill synchronization                                                                                                                      |

Typed files in `src/data/` own most visible copy. Components contain some presentation copy, so confirm which fields the component renders.

## API routes

All request handlers live under [`src/app/api/`](../src/app/api/):

| Route                              | Method | Purpose                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mcp`                              | POST   | Public read-only MCP server (Streamable HTTP, stateless) exposing profile, project, experience, and skills tools plus a `profile://full` resource; clients send MCP requests using POST; GET and DELETE return 405 for stateless session operations; rate-limited to 30 requests/min per IP and exempt from the origin allowlist because MCP clients send no `Origin` |
| `chat`                             | POST   | Validates, rate-limits, and streams Google Gemini answers as plain text                                                                                                                                                                                                                                                                                               |
| `music/now-playing`                | GET    | Returns an Apple Music recently played track or a Spotify short-term top track; no mounted component currently calls it                                                                                                                                                                                                                                               |
| `spotify/auth`, `spotify/callback` | GET    | Local Spotify OAuth setup at `127.0.0.1:3000`; returns 404 in production                                                                                                                                                                                                                                                                                              |
| `spotify/top-track`                | GET    | Returns the configured Spotify account's short-term top track                                                                                                                                                                                                                                                                                                         |
| `resume`                           | POST   | Validates a request and emails a 24-hour signed download link through Resend                                                                                                                                                                                                                                                                                          |
| `resume/download`                  | GET    | Verifies the token, logs access to Google Sheets, and downloads the PDF from Google Drive                                                                                                                                                                                                                                                                             |

For Spotify setup, register `http://127.0.0.1:3000/api/spotify/callback`, then visit `http://127.0.0.1:3000/api/spotify/auth` in development. Use `127.0.0.1`, not `localhost`, so the callback receives the OAuth state cookie. After authorization, open browser developer tools → Application/Storage → Cookies for `127.0.0.1` and copy the HttpOnly `spotify_refresh_token` cookie value to `SPOTIFY_REFRESH_TOKEN` in your untracked `.env.local`. The music routes do not use this cookie directly. Tokens are not printed to server logs.

See [`.env.example`](../.env.example) for every route's environment variables.

## AI context and request limits

[`src/lib/ai-context.ts`](../src/lib/ai-context.ts) builds the assistant's system instruction from portfolio data. Projects and experience use their published-item helpers; education reads `educationItems` directly. [`src/lib/gemini.ts`](../src/lib/gemini.ts) owns the model selection and streaming call. There is no separate knowledge store to update.

The chat request body contains a required `message` and optional `history`. Messages allow 1,000 characters; history allows 20 turns, 2,000 characters per turn, and 20,000 characters total. Each turn has a `user` or `model` role and a `text` field. The resume request body requires an email and accepts an optional name of up to 120 trimmed characters.

## Security

The application combines response headers, origin checks, rate limits, and signed tokens to protect public routes.

- [`next.config.ts`](../next.config.ts) sets `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`, `Referrer-Policy`, and `Permissions-Policy` headers on every response.
- In production, chat and resume POST handlers use [`src/lib/request-guard.ts`](../src/lib/request-guard.ts) to allow only `https://xosnos.com` and `https://www.xosnos.com`. Missing origins and preview domains return 403. Development mode skips the origin check.
- [`src/lib/rate-limit.ts`](../src/lib/rate-limit.ts) stores limits in memory per route instance, not across the deployment.
  - Chat allows 10 requests per IP per minute and 120 requests per instance.
  - Resume email allows 5 requests per IP per minute and 60 valid submissions per instance.
  - Music and Spotify top-track routes allow 20 requests per forwarded-IP value per minute.
  - Spotify authorization allows 5 requests per IP per minute.
  - Callback and resume download handlers have no rate limiter.
- Resume download links use HMAC-signed tokens that expire after 24 hours instead of a public file URL. Tokens are reusable until expiry, not single-use or IP-bound. Their payload contains the requester's email, optional name, and original IP; signing does not encrypt that data. Treat download URLs as private credentials.
- Resume downloads fetch the PDF and append a Sheets log in parallel. Failure of either operation prevents PDF delivery; a log row can exist even when the Drive fetch fails.
- Spotify OAuth setup routes return 404 in production.
- Only server code reads environment variables.
